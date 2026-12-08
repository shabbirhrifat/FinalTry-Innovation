import {
  BookOpenCheck,
  BriefcaseBusiness,
  GraduationCap,
  SquareArrowOutUpRight,
} from "lucide-react";
import { portfolio } from "@/lib/portfolio";
import WebProjectShowcase from "./WebProjectShowcase";

const features = [
  {
    title: "Latest Job Circulars",
    description:
      "Find government, bank, NGO, private and defence job circulars in Bangladesh.",
    icon: <BriefcaseBusiness />,
  },
  {
    title: "Exam Results",
    description:
      "Find SSC, HSC, Dakhil, Alim, BTEB and diploma results and result guides.",
    icon: <GraduationCap />,
  },
  {
    title: "Career Tips and Job Preparation",
    description:
      "Read guides on CVs, interviews, job applications and exam preparation.",
    icon: <BookOpenCheck />,
  },
  {
    title: "Explore Live Website",
    description: "Browse job circulars, exam results and career guides.",
    icon: <SquareArrowOutUpRight />,
    link: portfolio.jobResult.website,
    openInNewTab: true,
  },
];

export default function JobResultBD({ homepagePreview = false }: { homepagePreview?: boolean } = {}) {
  return (
    <WebProjectShowcase
      homepagePreview={homepagePreview}
      id={portfolio.jobResult.id}
      title="Job Result BD (Job & Career Portal)"
      description="A Digital Platform for Job Circulars, Exam Results and Career Guidance in Bangladesh."
      features={features}
      imageClassName="bg-[url('/assets/project/job-result-bd/website-preview.png')]"
      imageAlt="JobResultBD homepage showing Bangladesh job circulars, exam results and career guides"
    />
  );
}
