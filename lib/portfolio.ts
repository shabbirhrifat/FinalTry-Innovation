export type PortfolioProject = {
  id: string;
  name: string;
  status: string;
  summary: string;
  website?: string;
  internalHref?: string;
  preview?: { src: string; alt: string; type: "phone" | "website" };
};

export const portfolio = {
  jobResult: {
    id: "job-result-bd",
    name: "Job Result BD",
    status: "Live website",
    summary: "Job circulars, exam results, and career guidance in Bangladesh.",
    website: "https://jobresultbd.com/",
    preview: { src: "/assets/project/job-result-bd/website-preview.png", alt: "Job Result BD homepage featuring job circulars and exam results", type: "website" },
  },
  islamicMarriageUsa: {
    id: "islamic-marriage-usa",
    name: "Islamic Marriage USA",
    status: "Live website",
    summary: "A Muslim matrimonial platform for browsing biodata profiles and finding potential matches.",
    website: "https://islamicmarriageusa.com/",
    preview: {
      src: "/assets/project/islamic-marriage-usa/website-preview.png",
      alt: "Islamic Marriage USA homepage with a biodata profile search form",
      type: "website",
    },
  },
  smartContractor: {
    id: "smart-contractor",
    name: "Smart Contractor",
    status: "Under development",
    summary: "A contractor app with previews of jobs, attendance, wages, and client balances.",
    preview: { src: "/assets/project/smart-contractor/home.png", alt: "Smart Contractor dashboard with material list tools, jobs, and finances", type: "phone" },
  },
  shebalipi: {
    id: "shebalipi",
    name: "Shebalipi",
    status: "Project preview",
    summary: "A healthcare app for organizing prescriptions, estimating expenses, and planning treatment.",
    preview: { src: "/assets/project/shebalipi/prescription-scan.png", alt: "Shebalipi showing prescription scanning options and photo guidance", type: "phone" },
  },
  zacai: {
    id: "zacai",
    name: "Zacai",
    status: "Previously published",
    summary: "A mobile app for general knowledge and exam practice.",
  },
  river: {
    id: "river-clothing-bd",
    name: "River Clothing BD",
    status: "Multi-product store",
    summary: "Fashion collections, a shopping cart, checkout, and order tracking.",
    website: "https://riverclothingbd.com/",
    preview: { src: "/assets/project/river-clothing-bd/website-preview.webp", alt: "River Clothing BD fashion storefront and product collections", type: "website" },
  },
  khunchi: {
    id: "khunchi",
    name: "Khunchi",
    status: "Multi-product store",
    summary: "A storefront for traditional Bangladeshi fashion, with galleries and size guides.",
    website: "https://khunchi.com/",
    preview: { src: "/assets/project/khunchi/website-preview.webp", alt: "Khunchi storefront with traditional Bangladeshi fashion collections", type: "website" },
  },
  follixa: {
    id: "follixa-bd",
    name: "Follixa BD",
    status: "Single-product landing page",
    summary: "A hair care product landing page with package options and direct ordering.",
    website: "https://follixabd.com/",
    preview: { src: "/assets/project/follixa-bd/website-preview.webp", alt: "Follixa BD landing page showing its hair care product", type: "website" },
  },
  finalTry: {
    id: "finaltry",
    internalHref: "/",
    name: "FinalTry Innovations Website",
    status: "Company website",
    summary: "A Next.js website with accessible navigation, canonical URLs, structured data, and a sitemap.",
  },
} as const satisfies Record<string, PortfolioProject>;

export type PortfolioProjectId = keyof typeof portfolio;
