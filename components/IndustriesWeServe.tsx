import {
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  GraduationCap,
  HardHat,
  HeartPulse,
  ShoppingBag,
  Smartphone,
  Store,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import IndustryCard, { type IndustryCardProps } from "./industries/IndustryCard";
import IndustryGridReveal from "./industries/IndustryGridReveal";

const industries = [
  { id: "healthcare", title: "Healthcare", icon: HeartPulse, description: "Digital healthcare apps and planning for hospital administration workflows." },
  { id: "education", title: "Education", icon: GraduationCap, description: "School administration workflows and digital learning tools." },
  { id: "ecommerce", title: "E-commerce", icon: ShoppingBag, description: "Online stores, order management, and digital shopping experiences." },
  { id: "construction", title: "Construction & Contractors", icon: HardHat, description: "Project tracking, workforce attendance, and job management." },
  { id: "retail", title: "Retail & POS", icon: Store, description: "Inventory and retail management tools, with point-of-sale workflow planning." },
  { id: "recruitment", title: "Recruitment & HR", icon: BriefcaseBusiness, description: "Job portals, recruitment platforms, and workforce tools." },
  { id: "real-estate", title: "Real Estate", icon: Building2, description: "Property listings and real estate management platforms." },
  { id: "business", title: "Business Management", icon: ChartNoAxesCombined, description: "Custom business software, workflow automation, and ERP requirements planning." },
  { id: "products", title: "Digital Products", icon: Smartphone, description: "Mobile apps and digital products built around user needs and future improvements." },
] as const satisfies readonly (IndustryCardProps & { id: string })[];

export default function IndustriesWeServe() {
  return (
    <section id="industriesWeServe" aria-labelledby="industriesWeServe-heading" className="overflow-x-clip">
      <div className="mx-auto max-w-6xl px-4 2xl:max-w-7xl">
        <SectionHeader
          id="industriesWeServe-heading"
          eyebrow="WHO WE SERVE"
          title="Industries We Serve"
          highlight="Industries"
          description="Industry-specific software solutions designed to simplify operations, improve efficiency, and support business growth."
          className="mb-8"
        />
        <IndustryGridReveal>
          {industries.map(({ id, ...industry }) => <IndustryCard key={id} {...industry} />)}
        </IndustryGridReveal>
      </div>
    </section>
  );
}
