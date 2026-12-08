import type { ServiceIconName } from "@/components/ui/service-icon";
import { contactPath } from "./site";

export const servicesPath = "/services";

export const services = [
  {
    icon: "software",
    title: "Custom Software Development",
    description:
      "We build custom software and business management solutions to automate operations and improve productivity.",
    slug: "custom-software-development",
    shortTitle: "Custom Software",
  },
  {
    icon: "web",
    title: "Web Design & Development",
    description:
      "We develop fast, responsive, and SEO-friendly websites and web applications tailored to your business goals.",
    slug: "web-development",
    shortTitle: "Web Development",
  },
  {
    icon: "mobile",
    title: "Mobile App Development",
    description:
      "We create high-performance Android and iOS applications using Flutter, delivering intuitive and seamless mobile experiences.",
    slug: "mobile-app-development",
    shortTitle: "Mobile App Development",
  },
  {
    icon: "ecommerce",
    title: "E-commerce Development",
    description:
      "We build online stores and product landing pages with product management, seamless checkout, and integrated order management.",
    slug: "ecommerce-development",
    shortTitle: "E-commerce",
  },
  {
    icon: "design",
    title: "UI/UX & Brand Design",
    description:
      "We design intuitive digital interfaces, professional logos, and cohesive brand identities that create memorable user experiences.",
    slug: "ui-ux-brand-design",
    shortTitle: "UI/UX & Branding",
  },
  {
    icon: "marketing",
    title: "SEO & Digital Marketing",
    description:
      "We help businesses improve search visibility and reach their target audiences through SEO, content writing, and organic content strategies.",
    slug: "seo-digital-marketing",
    shortTitle: "SEO & Digital Marketing",
  },
] as const satisfies readonly {
  slug: string;
  icon: ServiceIconName;
  title: string;
  shortTitle: string;
  description: string;
}[];

export type ServiceSlug = (typeof services)[number]["slug"];

export function serviceHref(slug: ServiceSlug) {
  return `${servicesPath}#${slug}`;
}

export function serviceEnquiryHref(slug: ServiceSlug) {
  return `${contactPath}?service=${slug}`;
}
