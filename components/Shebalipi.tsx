import { Calculator, FileText, HeartPulse, Smartphone } from "lucide-react";
import AnimatedAppPreview from "./AnimatedAppPreview";
import { portfolio } from "@/lib/portfolio";
import WebProjectShowcase from "./WebProjectShowcase";

const features = [
  {
    title: "Smart Prescription Management",
    description:
      "Simplify prescription management by organizing prescribed medicines, diagnostic tests, and essential treatment information.",
    icon: <FileText />,
  },
  {
    title: "Medical Cost Estimation",
    description:
      "Estimate medicine and diagnostic test expenses to help users understand and plan their healthcare costs.",
    icon: <Calculator />,
  },
  {
    title: "Treatment Planning & Healthcare Tools",
    description:
      "Access helpful healthcare tools, medicine information, and treatment routines for better day-to-day healthcare management.",
    icon: <HeartPulse />,
  },
  {
    title: "Explore Shebalipi App",
    description:
      "Discover a user-friendly digital healthcare application designed to simplify everyday healthcare management.",
    icon: <Smartphone />,
  },
];

export default function Shebalipi({ homepagePreview = false }: { homepagePreview?: boolean } = {}) {
  return (
    <WebProjectShowcase
      homepagePreview={homepagePreview}
      id={portfolio.shebalipi.id}
      title="Shebalipi (Digital Healthcare App)"
      description="A Smart Healthcare App for Prescription Management, Medical Expenses and Treatment Planning."
      features={features}
      preview={
        <AnimatedAppPreview
          label="Shebalipi Flutter healthcare app preview by FinalTry Innovations"
          unoptimized
          screenshots={[
            {
              src: portfolio.shebalipi.preview.src,
              alt: "Shebalipi prescription scanner with camera and gallery options and photo guidance",
            },
            {
              src: "/assets/project/shebalipi/today.png",
              alt: "Shebalipi daily treatment dashboard showing medication reminders and dose progress",
            },
            {
              src: "/assets/project/shebalipi/settings.png",
              alt: "Shebalipi settings with language, dark mode, reminders, and medicine information",
            },
          ]}
        />
      }
    />
  );
}
