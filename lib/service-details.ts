import type { PortfolioProjectId } from "./portfolio";
import { services, type ServiceSlug } from "./services";
import type { TechnologyId } from "./technology";

type FeatureList = { title: string; items: readonly string[] };

type ServiceDetail = {
  catalog: {
    description: string;
    capabilities: readonly string[];
    benefit: string;
    cta: string;
    tools: readonly TechnologyId[];
    note?: string;
  };
  eyebrow: string;
  intro: readonly string[];
  solutions: FeatureList;
  scope: FeatureList;
  benefits: readonly string[];
  tech: readonly TechnologyId[];
  projects: readonly PortfolioProjectId[];
  featureProject?: PortfolioProjectId;
  cta: string;
};

export type ServiceDefinition = (typeof services)[number] & ServiceDetail;

const details: Record<ServiceSlug, ServiceDetail> = {
  "custom-software-development": {
    catalog: {
      description: "We develop custom software around your workflows, from organizing operations and records to replacing repetitive manual work with connected systems.",
      capabilities: [
        "Business management software for contractors and operational teams",
        "ERP and POS workflows, inventory, and stock management as scoped",
        "Custom admin dashboards, reporting, and analytics",
        "Workflow automation, workforce attendance, and client records",
        "API, database, and existing system integration",
      ],
      benefit: "Simplify daily operations and manage business information in one connected system.",
      cta: "Discuss Your Software Project",
      tools: ["node","express","mongodb"],
    },
    eyebrow: "Software built around your business",
    intro: [
      "Every business has unique operational challenges. We develop custom software around your workflows, requirements, and long-term objectives.",
      "We help teams replace repetitive manual tasks with organized records, practical workflows, and reporting. We can scope projects for businesses, retailers, contractors, schools, and healthcare organizations.",
    ],
    solutions: {
      title: "What we can build",
      items: [
        "Business management software",
        "Inventory and stock management",
        "Contractor management tools",
        "Workforce and attendance tracking",
        "Customer and client records",
        "Reports and analytics dashboards",
        "Custom admin panels",
        "Workflow automation",
      ],
    },
    scope: {
      title: "Projects we can scope",
      items: [
        "ERP or POS workflows and integration requirements",
        "School administration and record management",
        "Healthcare administration and operational workflows",
      ],
    },
    benefits: [
      "Reduce repetitive manual work",
      "Centralize business records",
      "See the status of work in one place",
      "Simplify reporting and record management",
      "Extend the software as workflows change",
    ],
    tech: ["nextjs", "react", "node", "express", "mongodb", "mongoose"],
    projects: ["smartContractor"],
    featureProject: "smartContractor",
    cta: "Discuss Your Software Requirements",
  },
  "web-development": {
    catalog: {
      description: "We build responsive websites and web applications around business requirements, user needs, and long-term maintainability. We combine accessible interfaces with search-friendly structure and backend services where needed.",
      capabilities: [
        "Corporate websites, landing pages, and sector-specific sites",
        "Custom web applications, portals, and digital platforms",
        "Responsive, accessible layouts and performance optimization",
        "Content management systems and admin panels",
        "Website modernization, APIs, and backend integration",
      ],
      benefit: "Create a professional online presence that works across devices and can grow with your business.",
      cta: "Discuss Your Website Project",
      tools: ["nextjs","react","typescript","tailwind"],
    },
    eyebrow: "Build a strong digital presence",
    intro: [
      "We design and develop responsive websites and web applications tailored to your business goals.",
      "From a company website to a customer portal or custom dashboard, we combine accessible interfaces, search-friendly architecture, and maintainable development so the site can grow with your business.",
    ],
    solutions: {
      title: "What we can build",
      items: [
        "Corporate and business websites",
        "Custom web applications",
        "Education and healthcare websites",
        "Recruitment and job portals",
        "Real estate platforms",
        "Customer portals",
        "Admin dashboards",
        "Campaign and landing pages",
        "Website redesigns and modernization",
      ],
    },
    scope: {
      title: "Core capabilities",
      items: [
        "Responsive layouts and accessible interactions",
        "Search-friendly site structure",
        "Frontend and backend integration",
        "API development and integration",
        "Content management",
        "Website performance optimization",
      ],
    },
    benefits: [
      "Present products and services clearly",
      "Work across phones, tablets, and desktops",
      "Give customers useful ways to discover information or complete tasks",
      "Keep content and features easier to maintain",
    ],
    tech: ["nextjs", "react", "typescript", "javascript", "node", "express", "mongodb"],
    projects: ["jobResult", "finalTry"],
    featureProject: "jobResult",
    cta: "Discuss Your Website Project",
  },
  "mobile-app-development": {
    catalog: {
      description: "We build Android and iOS apps with Flutter, combining user-centered design, maintainable architecture, and backend integration around the tasks your users need to complete.",
      capabilities: [
        "Cross-platform Flutter apps, state management, and responsive interfaces",
        "Healthcare, education, and business management apps",
        "E-commerce companion, productivity, and utility apps",
        "REST APIs, authentication, and local storage or notifications where needed",
        "Device performance checks and store submission assistance where agreed",
      ],
      benefit: "Reach Android and iOS users with a shared codebase and a maintainable foundation for updates.",
      cta: "Discuss Your Mobile App Idea",
      tools: ["flutter","dart","androidStudio"],
    },
    eyebrow: "Turn ideas into mobile experiences",
    intro: [
      "FinalTry Innovations develops cross-platform mobile applications using Flutter for Android and iOS.",
      "We translate real workflows into mobile experiences through user-centered design, maintainable application architecture, and backend integration. We plan each app around the devices, data, and tasks its users need.",
    ],
    solutions: {
      title: "What we can build",
      items: [
        "Android and iOS apps",
        "Cross-platform Flutter apps",
        "Healthcare and treatment planning apps",
        "Education and exam practice apps",
        "Business management apps",
        "E-commerce companion apps",
        "Productivity and utility apps",
        "Apps connected to existing APIs",
      ],
    },
    scope: {
      title: "Core capabilities",
      items: [
        "Responsive Flutter interfaces and application state management",
        "REST API integration and user authentication",
        "Local storage and notifications where required",
        "Performance checks on target devices",
        "Google Play and App Store submission assistance when included in scope",
      ],
    },
    benefits: [
      "Reach Android and iOS users with a shared codebase",
      "Make digital services easier to access on the go",
      "Simplify day-to-day tasks",
      "Keep a maintainable foundation for future app updates",
    ],
    tech: ["flutter", "dart"],
    projects: ["shebalipi", "smartContractor", "zacai"],
    featureProject: "shebalipi",
    cta: "Discuss Your Mobile App Idea",
  },
  "ecommerce-development": {
    catalog: {
      description: "We develop e-commerce sites and product landing pages around your catalog, shopping experience, and order workflow.",
      capabilities: [
        "Custom multi-product stores and single-product landing pages",
        "Catalogs, variants, search, filtering, and inventory",
        "Carts, wishlists, customer accounts, and checkout",
        "Cash on Delivery, order tracking, and promotional offers",
        "E-commerce admin panels and order management",
      ],
      benefit: "Make online shopping easier while keeping products and orders organized.",
      cta: "Discuss Your E-commerce Project",
      tools: ["nextjs","react","node","mongodb"],
      note: "Payment gateway and delivery integrations depend on feasibility and agreed scope.",
    },
    eyebrow: "Build your online business",
    intro: [
      "We develop custom e-commerce websites and product landing pages for businesses that need to present products, receive orders, and manage online sales.",
      "We work with your catalog, shopping journey, and order workflow. A multi-product fashion store and a single-product landing page can each use a checkout tailored to the business.",
    ],
    solutions: {
      title: "What we can build",
      items: [
        "Custom e-commerce websites",
        "Online clothing and lifestyle stores",
        "Single-product landing pages",
        "Multi-product stores",
        "Product catalog websites",
        "E-commerce admin panels",
        "Order management systems",
      ],
    },
    scope: {
      title: "Features to scope",
      items: [
        "Categories, collections, search, and filtering",
        "Product variants, pricing, and inventory",
        "Shopping carts, wishlists, and customer accounts",
        "Checkout, Cash on Delivery, and order tracking",
        "Discounts and promotional offers",
        "Feasibility review for payment or delivery integrations when required",
      ],
    },
    benefits: [
      "Run an independent online storefront",
      "Organize products and customer orders",
      "Make checkout easier to follow",
      "Reduce manual order handling",
      "Adapt as your catalog or order volume grows",
    ],
    tech: ["nextjs", "react", "node", "mongodb"],
    projects: ["river", "khunchi", "follixa"],
    featureProject: "river",
    cta: "Build Your Online Store",
  },
  "ui-ux-brand-design": {
    catalog: {
      description: "We design website and mobile interfaces, dashboards, logos, and visual identities with a focus on usability, accessibility, and consistency.",
      capabilities: [
        "Website and mobile application UI/UX design",
        "Web application, dashboard, and e-commerce interfaces",
        "User journeys, wireframes, and interactive prototypes",
        "Reusable component libraries and design systems",
        "Logo design, brand identity, and development-ready specifications",
      ],
      benefit: "Give customers an easier-to-use experience and a consistent brand across touchpoints.",
      cta: "Discuss Your Design Requirements",
      tools: ["figma"],
    },
    eyebrow: "Design with purpose",
    intro: [
      "Good digital products begin with a clear understanding of users and business objectives.",
      "We design website and mobile app interfaces, business dashboards, logos, and visual identities. Our work focuses on clarity, accessibility, and consistency across screens and customer touchpoints.",
    ],
    solutions: {
      title: "What we can design",
      items: [
        "Mobile app and website UI/UX",
        "Web application interfaces",
        "Admin dashboards",
        "E-commerce interfaces",
        "Wireframes and prototypes",
        "Reusable component libraries",
        "Digital design systems",
        "Logo design and brand identity",
      ],
    },
    scope: {
      title: "Design approach",
      items: [
        "Understand user requirements and business goals",
        "Plan information architecture, navigation, and user journeys",
        "Design responsive interfaces and visual patterns",
        "Prepare reusable components and development-ready specifications",
      ],
    },
    benefits: [
      "Create a consistent brand presence",
      "Make interfaces clearer and easier to use",
      "Simplify complex workflows",
      "Make the design-to-development handover easier",
    ],
    tech: ["figma"],
    projects: ["smartContractor", "shebalipi", "river"],
    cta: "Discuss Your Design Requirements",
  },
  "seo-digital-marketing": {
    catalog: {
      description: "We improve online visibility through technical SEO, research-driven content, and organic marketing. We focus on useful content and a site structure that people and search engines can understand.",
      capabilities: [
        "Technical SEO audits, image optimization, and mobile usability",
        "On-page SEO, metadata, and heading improvements",
        "Keyword research and SEO content writing",
        "Content planning, local SEO, and internal linking",
        "Sitemaps, canonicals, structured data, and crawlability where applicable",
      ],
      benefit: "Build a stronger foundation for organic visibility and help relevant customers find your business.",
      cta: "Improve Your Online Visibility",
      tools: [],
      note: "Google Search Console assistance can be included when agreed.",
    },
    eyebrow: "Improve your digital visibility",
    intro: [
      "We help businesses improve online visibility through technical SEO, research-driven content writing, and organic content strategies.",
      "Our work focuses on useful content and logical site structure so people and search engines can understand your products, services, and business information.",
    ],
    solutions: {
      title: "What we can provide",
      items: [
        "Technical SEO and site audits",
        "On-page SEO",
        "Keyword research",
        "SEO content writing",
        "Website content optimization",
        "Content planning and strategy",
        "Internal link optimization",
        "Local SEO and organic content strategies",
      ],
    },
    scope: {
      title: "Technical SEO capabilities",
      items: [
        "Metadata and heading hierarchy",
        "Sitemap, robots, and canonical URL configuration",
        "Structured data where appropriate",
        "Crawlability and mobile usability checks",
        "Image and performance optimization",
        "Google Search Console assistance when agreed",
      ],
    },
    benefits: [
      "Make priority pages easier to find and understand",
      "Create more relevant content for customers",
      "Improve access to local business information",
      "Build a maintainable foundation for organic visibility",
    ],
    tech: [],
    projects: ["finalTry", "jobResult"],
    cta: "Improve Your Online Visibility",
  },
};

export const serviceDetails: readonly ServiceDefinition[] = services.map(
  (service) => ({ ...service, ...details[service.slug] })
);
