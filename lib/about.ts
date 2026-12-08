import { company, projectsPath } from "@/lib/site";
import { portfolio } from "./portfolio";

type Chapter = {
  label: string;
  title: string;
  paragraphs: readonly string[];
} & (
  | { artwork: "roots" | "founding" | "growth" }
  | { image: { src: string; alt: string; kind: "phone" | "website" }; href?: string }
);

export const journey: readonly Chapter[] = [
  {
    label: "Returning to our roots",
    title: "A New Beginning",
    paragraphs: [
      "The journey of FinalTry Innovations began with a simple belief: meaningful innovation does not have to start in a major city.",
      "After working in the software industry and experiencing professional and financial challenges, our founder returned to his village in Cumilla. With a background in Computer Science and Engineering, he wanted to use technology to solve practical problems and create something meaningful for people.",
    ],
    artwork: "roots",
  },
  {
    label: "Our first digital product",
    title: `${portfolio.zacai.name} (যাচাই)`,
    paragraphs: [
      "The first step toward independent product development was Zacai (যাচাই), a general knowledge mobile application previously published on Google Play.",
      "Building and releasing Zacai gave us experience with a product for real users and helped shape our plans for a technology company.",
    ],
    image: { src: "/assets/project/zacai/screen-center.png", alt: "Zacai general knowledge mobile app preview", kind: "phone" },
  },
  {
    label: "Building together",
    title: `Building ${portfolio.jobResult.name}`,
    paragraphs: [
      "Our founder and Rifat began working together on Job Result BD, a digital platform created to make employment and education-related information more accessible in Bangladesh.",
      "Their collaboration brought together product planning, mobile application development, and full-stack software development, strengthening their shared ambition to build practical digital solutions.",
    ],
    image: { ...portfolio.jobResult.preview, kind: "website" },
    href: `${projectsPath}#${portfolio.jobResult.id}`,
  },
  {
    label: `Established in ${company.founded}`,
    title: "The Birth of FinalTry Innovations",
    paragraphs: [
      `A shared ambition, lessons from repeated setbacks, and the determination to try again led to the establishment of FinalTry Innovations in ${company.founded}.`,
      `Founded in ${company.locality}, ${company.country}, the company set out to develop useful digital products of its own while delivering reliable software solutions to clients.`,
    ],
    artwork: "founding",
  },
  {
    label: "Our ongoing journey",
    title: "Innovation with Purpose",
    paragraphs: [
      "Today, FinalTry Innovations continues working toward becoming a sustainable, product-driven technology company.",
      "We develop our own digital products and help businesses and organizations turn their requirements into practical software solutions. Our work remains rooted in learning, collaboration, resilience, and creating meaningful technology for Bangladesh.",
    ],
    artwork: "growth",
  },
];

type Point = { title: string; description: string };

export const values = [
  { title: "Resilience", description: "We learn from challenges and continue moving forward with determination.", icon: "resilience" },
  { title: "Purposeful Innovation", description: "We create technology that addresses meaningful real-world problems.", icon: "product" },
  { title: "User-Centered Thinking", description: "We prioritize usability, accessibility, and the needs of the people using our products.", icon: "people" },
  { title: "Integrity & Transparency", description: "We believe in honest communication, responsible commitments, and professional relationships.", icon: "integrity" },
  { title: "Continuous Learning", description: "We value learning, improvement, and adaptation as technology and business needs evolve.", icon: "education" },
] as const;

export const priorities: readonly Point[] = [
  { title: "Digital Product Innovation", description: "Develop our own digital products that solve real-life problems and make everyday technology more useful and accessible." },
  { title: "Education Digitalization", description: "Work toward making school management and education technology accessible across Bangladesh, with the long-term ambition of helping digitalize schools nationwide." },
  { title: "Healthcare Technology", description: "Develop practical healthcare technology solutions that aim to improve hospital management, patient-related workflows, and healthcare operations." },
  { title: "Business Digitalization", description: "Help businesses and organizations improve operational efficiency through practical software solutions and digital transformation." },
  { title: "Innovation Beyond Major Cities", description: "Demonstrate that meaningful technology, entrepreneurship, and innovation can grow from villages and small towns as well as major cities." },
];
