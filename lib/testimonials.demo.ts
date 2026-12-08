import { portfolio, type PortfolioProjectId } from "@/lib/portfolio";
import { projectsPath } from "@/lib/site";
import type { Testimonial } from "./testimonials";

const projectSamples = [
  {
    project: "river",
    projectCategory: "Fashion & E-commerce",
    initials: "R",
    testimonial: "The fashion collections are easy to browse, and the checkout steps are clear.",
    logo: "river_clothing.jpg",
  },
  {
    project: "khunchi",
    projectCategory: "Clothing & E-commerce",
    initials: "K",
    testimonial: "The product galleries and size guides make it easier to choose traditional clothing online.",
    logo: "khunchi.jpg",
  },
  {
    project: "follixa",
    projectCategory: "Product Landing Page",
    initials: "F",
    testimonial: "The product packages are easy to compare, and the order form is straightforward.",
    logo: "follixa.jpeg",
  },
] as const satisfies readonly (Pick<Testimonial, "projectCategory" | "initials" | "testimonial"> & {
  project: PortfolioProjectId;
  logo: string;
})[];

export const demoTestimonials: readonly Testimonial[] = [
  ...projectSamples.map(({ project, logo, ...sample }) => {
    const { id, name } = portfolio[project];
    return { ...sample, id, companyName: name, projectHref: `${projectsPath}#${id}`, logo: { src: `/assets/logo/${logo}`, alt: "" } };
  }),
  {
    id: "islamic-marriage-usa",
    companyName: "Islamic Marriage USA",
    projectCategory: "Matrimonial Platform",
    initials: "IM",
    testimonial: "The platform provides a clean, intuitive, and well-organized experience, making it easy to explore profiles and navigate its matrimonial features.",
    logo: { src: "/assets/logo/islamic_marriage_usa.jpg", alt: "" },
  },
];
