import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { company } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public", "assets", "brand", "finaltryinnovations.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", background: "#050b16", color: "#f5f8fb", width: "100%", height: "100%", padding: 72 }}>
      <img src={logoSrc} alt="" width={84} height={84} />
      <div style={{ display: "flex", color: "#41b4a3", marginTop: 35, fontSize: 22, letterSpacing: 3 }}>OUR STORY. OUR PURPOSE. OUR FUTURE.</div>
      <div style={{ display: "flex", fontSize: 66, fontWeight: 700, marginTop: 14 }}>{`About ${company.name}`}</div>
      <div style={{ display: "flex", fontSize: 36, marginTop: 12 }}>Technology That Solves Real Problems.</div>
      <div style={{ display: "flex", width: 78, height: 4, background: "#eab308", marginTop: 28 }} />
      <div style={{ display: "flex", color: "#b7c8d7", fontSize: 24, marginTop: 20 }}>{company.locality}, {company.country} · Established {company.founded}</div>
    </div>,
    { width: 1200, height: 630 }
  );
}
