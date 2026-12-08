import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/lib/services";
import { company } from "@/lib/site";

export const dynamic = "force-static";

const teal = "#41b4a3";
const gold = "#eab308";

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public", "assets", "brand", "finaltryinnovations.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 64, background: "#050b16", color: "#f5f8fb" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <img src={logoSrc} alt="" width={66} height={66} />
        <div style={{ display: "flex", fontWeight: 700, fontSize: 30 }}>{company.name}</div>
      </div>
      <div style={{ display: "flex", marginTop: 32, color: teal, fontSize: 20, letterSpacing: 4 }}>OUR EXPERTISE</div>
      <div style={{ display: "flex", marginTop: 9, fontSize: 62, fontWeight: 700 }}>Software Development &amp;</div>
      <div style={{ display: "flex", fontSize: 62, fontWeight: 700, color: teal }}>Digital Services</div>
      <div style={{ display: "flex", gap: 12, marginTop: 30 }}>
        {services.map(({ slug, icon }) => (
          <div key={slug} style={{ display: "flex", justifyContent: "center", alignItems: "center", width: 76, height: 76, borderRadius: 12, border: "1px solid #24554f", background: "#0b1b24" }}>
            <ServiceIcon name={icon} size={54} color={teal} accentColor={gold} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", marginTop: 28, color: "#b7c8d7", fontSize: 21 }}>{company.locality}, {company.country}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
