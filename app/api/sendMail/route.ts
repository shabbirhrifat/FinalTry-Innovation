import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { company, siteUrl } from "@/lib/site";
import { ContactFormValidation, inquiryServiceOptions, type Inquiry } from "@/lib/validation";

const maxBytes = 32 * 1024;
const rateWindow = 15 * 60 * 1000;
const replayWindow = 10 * 60 * 1000;
const attemptsBySender = new Map<string, number>();
const submissions = new Map<string, { fingerprint: string; result: Promise<boolean>; expiresAt: number }>();
let windowEndsAt = 0;
let attempts = 0;

function reply(status: number, code: string, headers?: HeadersInit) {
  return NextResponse.json({ accepted: false, code }, { status, headers });
}

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

async function readInquiry(request: NextRequest) {
  if (Number(request.headers.get("content-length")) > maxBytes) return { tooLarge: true } as const;
  const reader = request.body?.getReader();
  if (!reader) return { body: null } as const;

  const buffer = new Uint8Array(maxBytes);
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > maxBytes) {
        void reader.cancel().catch(() => {});
        return { tooLarge: true } as const;
      }
      buffer.set(value, length);
      length += value.byteLength;
    }
    const body: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, length)));
    return { body };
  } catch {
    return { body: null } as const;
  } finally {
    reader.releaseLock();
  }
}

function reserveAttempt(sender: string, now: number) {
  if (now >= windowEndsAt) {
    windowEndsAt = now + rateWindow;
    attempts = 0;
    attemptsBySender.clear();
  }

  const count = attemptsBySender.get(sender) ?? 0;
  if (attempts >= 40 || count >= 4) return false;

  attempts++;
  attemptsBySender.set(sender, count + 1);
  return true;
}

async function sendInquiry(data: Inquiry, user: string, pass: string) {
  const service = inquiryServiceOptions.find(({ slug }) => slug === data.service)?.title;
  if (!service) return false;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });

  try {
    const result = await transporter.sendMail({
      from: { name: company.name, address: user },
      to: company.email,
      replyTo: { name: "", address: data.email },
      subject: `New project inquiry: ${service}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone / WhatsApp: ${data.phone || "Not provided"}`,
        `Service: ${service}`,
        "",
        "Project details",
        data.message,
      ].join("\n"),
    });

    return result.accepted.some((recipient) => {
      const address = typeof recipient === "string" ? recipient : recipient.address;
      return address.toLowerCase() === company.email.toLowerCase();
    });
  } catch {
    // SMTP exceptions may contain contact data, envelopes, or connection details.
    return false;
  } finally {
    transporter.close();
  }
}

function allowsOrigin(request: NextRequest) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin || origin === siteUrl || origin === request.nextUrl.origin) return true;
  try {
    const url = new URL(origin);
    // A reverse proxy or custom server can give Next an internal URL.
    return (url.protocol === "https:" || url.protocol === "http:") &&
      url.origin === origin && url.host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!allowsOrigin(request)) return reply(403, "origin");

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply(415, "content_type");
  }

  const payload = await readInquiry(request);
  if ("tooLarge" in payload) return reply(413, "size");

  const result = ContactFormValidation.safeParse(payload.body);
  if (!result.success) {
    return NextResponse.json({
      accepted: false,
      code: "validation",
      fields: z.flattenError(result.error).fieldErrors,
    }, { status: 400 });
  }

  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASSWORD;
  if (!user || !z.email().safeParse(user).success || !pass?.trim()) return reply(503, "unavailable");

  const key = request.headers.get("idempotency-key");
  if (key !== null && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(key)) {
    return reply(400, "request_key");
  }

  const now = Date.now();
  for (const [id, entry] of submissions) {
    if (now >= entry.expiresAt) submissions.delete(id);
  }

  const data = result.data;
  const fingerprint = digest(JSON.stringify(data));
  // Previously deployed clients send the five fields without an idempotency header.
  const requestId = key ? digest(key) : fingerprint;
  let submission = submissions.get(requestId);
  if (submission && submission.fingerprint !== fingerprint) return reply(409, "request_key");

  if (!submission) {
    if (!reserveAttempt(digest(data.email.toLowerCase()), now)) {
      return reply(429, "rate_limit", { "Retry-After": String(Math.ceil((windowEndsAt - now) / 1000)) });
    }
    submission = {
      fingerprint,
      result: sendInquiry(data, user, pass),
      expiresAt: now + replayWindow,
    };
    submissions.set(requestId, submission);
  }

  if (!await submission.result) {
    if (submissions.get(requestId) === submission) submissions.delete(requestId);
    return reply(502, "delivery");
  }

  return NextResponse.json({ accepted: true, message: "Inquiry accepted" });
}
