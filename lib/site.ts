export const siteUrl = "https://finaltryinnovations.com";
export const homeTitle = "FinalTry Innovations | Software Development Company in BD";
export const homeDescription =
  "FinalTry Innovations is a software development company in Bangladesh offering mobile app development, web development, e-commerce, and custom software solutions.";
export const projectsPath = "/projects";
export const teamPath = "/team";
export const contactPath = "/contact";
export const company = {
  name: "FinalTry Innovations",
  founded: "2025",
  whatsapp: "https://wa.me/8801632029032",
  phone: "+8801632029032",
  phoneDisplay: "+880 1632-029032",
  email: "finaltryinnovations@gmail.com",
  locality: "Cumilla",
  country: "Bangladesh",
  description: "A product and service-based software development company in Cumilla, Bangladesh, building digital products and custom software.",
  socials: {
    Facebook: "https://www.facebook.com/finaltryinnovations",
    Instagram: "https://www.instagram.com/finaltryinnovations/",
    GitHub: "https://github.com/finaltry-innovations",
    LinkedIn: "https://www.linkedin.com/company/finaltry-innovations",
  },
} as const;

export const homeSections = {
  services: "/#services",
  technology: "/#techStack",
  process: "/#workProcess",
} as const;

export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;

export const isPreviewDeployment =
  process.env.NODE_ENV === "development" ||
  process.env.VERCEL_ENV === "preview" ||
  process.env.VERCEL_ENV === "development";
