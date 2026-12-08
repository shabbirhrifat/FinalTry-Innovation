"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader, Send } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Controller, useForm, useWatch, type UseFormSetValue } from "react-hook-form";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { legalDocuments, legalPagesVisible } from "@/lib/legal";
import { company } from "@/lib/site";
import { ContactFormValidation, inquiryLimits, inquiryServiceOptions, type Inquiry, type InquiryInput } from "@/lib/validation";
import styles from "./ContactForm.module.css";

// Retained for the existing CustomFormField component.
export enum FormFieldType {
  INPUT = "input",
  TEXTAREA = "text_area",
  PHONE_INPUT = "phone_input",
  SELECT = "select",
}

const defaults = { name: "", email: "", phone: "", service: "", message: "" };
const fieldNames = ["name", "email", "phone", "service", "message"] as const;
type FieldName = (typeof fieldNames)[number];
type ResponseBody = { accepted?: boolean; code?: string; fields?: Partial<Record<FieldName, string[]>> };

const failureMessage = "Something went wrong while sending your inquiry. Please try again or contact us directly.";

function ServicePrefill({ isReady, setValue, onPrefill }: {
  isReady: boolean;
  setValue: UseFormSetValue<InquiryInput>;
  onPrefill: (slug: string) => void;
}) {
  const requested = useSearchParams().getAll("service");
  const slug = requested.length === 1 ? requested[0] : null;

  useEffect(() => {
    if (!isReady) return;
    const approved = inquiryServiceOptions.find((option) => option.slug === slug)?.slug ?? "";
    onPrefill(approved);
    if (approved) setValue("service", approved);
  }, [slug, isReady, setValue, onPrefill]);

  return null;
}

function InquiryField({ id, label, required = false, error, wide = false, children }: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? styles.wide : styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      <div>
        {children}
        {error && <p id={`${id}-error`} className={styles.fieldError}>{error}</p>}
      </div>
    </div>
  );
}

export default function ContactForm() {
  const idPrefix = useId();
  const inFlight = useRef(false);
  const retry = useRef<{ payload: string; key: string } | null>(null);
  const preselected = useRef("");
  const successRef = useRef<HTMLElement>(null);
  const restartFocus = useRef(false);
  const [isSending, setIsSending] = useState(false);
  const [notice, setNotice] = useState<{ kind: "success" | "error"; text?: string } | null>(null);
  const form = useForm<InquiryInput, unknown, Inquiry>({
    resolver: zodResolver(ContactFormValidation),
    defaultValues: defaults,
  });
  const { register, control, setValue, setError, setFocus, reset, formState: { errors, isReady } } = form;
  const storePrefill = useCallback((slug: string) => { preselected.current = slug; }, []);
  const selectedService = useWatch({ control, name: "service" });
  const serviceTitle = inquiryServiceOptions.find(({ slug }) => slug === selectedService)?.title;
  useEffect(() => {
    if (notice?.kind === "success") successRef.current?.focus();
    else if (restartFocus.current) {
      restartFocus.current = false;
      setFocus("name");
    }
  }, [notice, setFocus]);

  const fieldProps = (name: FieldName) => {
    const id = `${idPrefix}-${name}`;
    return { id, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${id}-error` : undefined };
  };

  const onSubmit = async (values: Inquiry) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setIsSending(true);
    setNotice(null);

    try {
      const payload = JSON.stringify(values);
      if (!retry.current || retry.current.payload !== payload) {
        retry.current = { payload, key: crypto.randomUUID() };
      }
      const response = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": retry.current.key },
        body: payload,
        signal: AbortSignal.timeout(20000),
      });
      const result: ResponseBody | null = await response.json().catch(() => null);

      if (response.ok && result?.accepted === true) {
        reset({ ...defaults, service: preselected.current });
        retry.current = null;
        setNotice({ kind: "success" });
        return;
      }

      if (response.status === 400 && result?.fields) {
        for (const name of fieldNames) {
          const message = result.fields[name]?.[0];
          if (typeof message === "string") setError(name, { type: "server", message });
        }
        setNotice({ kind: "error", text: "Please review the highlighted fields and try again." });
      } else {
        const text = response.status === 429
          ? "Too many attempts. Please wait a few minutes before retrying, or contact us directly."
          : response.status === 503
            ? "The form is temporarily unavailable. Please try again later or contact us directly."
            : failureMessage;
        setNotice({ kind: "error", text });
      }
    } catch (error) {
      setNotice({
        kind: "error",
        text: error instanceof Error && error.name === "TimeoutError"
          ? "We couldn’t confirm receipt in time. Please try again or contact us directly."
          : failureMessage,
      });
    } finally {
      inFlight.current = false;
      setIsSending(false);
    }
  };

  if (notice?.kind === "success") {
    return (
      <section className={styles.success} role="status" tabIndex={-1} ref={successRef}>
        <CheckCircle2 size={30} aria-hidden="true" />
        <h3>Thank You for Reaching Out!</h3>
        <p>Your project inquiry has been received successfully. Our team will get in touch with you.</p>
        <Button
          type="button"
          variant="outline"
          onClick={() => { restartFocus.current = true; setNotice(null); }}
        >
          Send Another Inquiry
        </Button>
      </section>
    );
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit, () => setNotice(null))} className={styles.form}>
      <InquiryField id={fieldProps("name").id} label="Full Name" error={errors.name?.message} required>
        <Input {...register("name")} {...fieldProps("name")} autoComplete="name" placeholder="Your full name" maxLength={inquiryLimits.name} required />
      </InquiryField>
      <InquiryField id={fieldProps("email").id} label="Email Address" error={errors.email?.message} required>
        <Input {...register("email")} {...fieldProps("email")} type="email" autoComplete="email" placeholder="you@example.com" maxLength={inquiryLimits.email} required />
      </InquiryField>
      <InquiryField id={fieldProps("phone").id} label="Phone / WhatsApp Number (Optional)" error={errors.phone?.message}>
        <Controller
          control={control}
          name="phone"
          render={({ field }) => (
            <PhoneInput
              {...fieldProps("phone")}
              ref={field.ref}
              name={field.name}
              value={field.value || undefined}
              onChange={(value) => field.onChange(value ?? "")}
              onBlur={field.onBlur}
              autoComplete="tel"
              defaultCountry="BD"
              international
              withCountryCallingCode
              maxLength={inquiryLimits.phone}
              className={styles.phone}
              countrySelectProps={{ "aria-label": "Phone country or calling code" }}
            />
          )}
        />
      </InquiryField>
      <InquiryField id={fieldProps("service").id} label="Select a Service" error={errors.service?.message} required>
        <Controller
          control={control}
          name="service"
          render={({ field }) => (
            <Select
              name={field.name}
              value={selectedService}
              onValueChange={(value) => { if (value) field.onChange(value); }}
              required
            >
              <SelectTrigger {...fieldProps("service")} ref={field.ref} onBlur={field.onBlur} className={styles.serviceValue}>
                <SelectValue placeholder="Choose a service">{serviceTitle}</SelectValue>
              </SelectTrigger>
              <SelectContent className={styles.serviceMenu} collisionPadding={12}>
                {inquiryServiceOptions.map(({ slug, title }) => (
                  <SelectItem key={slug} value={slug}>{title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </InquiryField>
      <InquiryField id={fieldProps("message").id} label="Project Details" error={errors.message?.message} required wide>
        <Textarea
          {...register("message")}
          {...fieldProps("message")}
          placeholder="Tell us about your project idea, goals, requirements, and preferred timeline..."
          maxLength={inquiryLimits.message}
          required
        />
      </InquiryField>
      <p className={`${styles.privacy} ${styles.wide}`}>
        We use the information you provide to respond to your inquiry.
        {legalPagesVisible && (
          <> Please read our <Link href={legalDocuments.privacy.path}>Privacy Policy</Link> to learn how we handle your personal information.</>
        )}
      </p>
      {notice?.kind === "error" && (
        <div className={`${styles.error} ${styles.wide}`} role="alert">
          <h3>Unable to Send Your Inquiry</h3>
          <p>{notice.text}</p>
          <a href={`mailto:${company.email}`}>Email our team</a>
        </div>
      )}
      <div className={styles.wide}>
        <Button type="submit" className={styles.submit} disabled={isSending}>
          {isSending ? <Loader size={17} className="motion-safe:animate-spin" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
          {isSending ? "Sending Your Inquiry..." : "Send Project Inquiry"}
        </Button>
        <span className="sr-only" role="status">{isSending ? "Sending your inquiry." : ""}</span>
      </div>
      <Suspense>
        <ServicePrefill setValue={setValue} isReady={isReady} onPrefill={storePrefill} />
      </Suspense>
    </form>
  );
}
