import AnimatedAppPreview from "./AnimatedAppPreview";
import { portfolio } from "@/lib/portfolio";
import WebProjectShowcase from "./WebProjectShowcase";
import { BookOpenCheck, Brain, GraduationCap, ShieldCheck } from "lucide-react";

const MobileApps = ({ homepagePreview = false }: { homepagePreview?: boolean } = {}) => {
  const features = [
    {
      title: "Prepare For Public Exam Or Admission",
      description:
        "Prepare For Public Exam Like (BSC) (NTRC) (Bank Job) From Our Apps",
      icon:<BookOpenCheck />,
    },
    {
      title: "Increase Your General Knowledge",
      description:
        "By Studying From Our Apps You Can Gain General Knowledge About Various Subjects.",
      icon: <Brain />,
    },
    {
      title: "Test And Track Your General Knowledge",
      description:
        "From Our App You Can Give Quiz Test To Test Your General Knowledge About Various Subjects.",
      icon: <ShieldCheck />,
    },
    {
      title: "Practice at Your Own Pace",
      description:
        "Build a regular study routine with general knowledge topics and practice quizzes.",
      icon: <GraduationCap />,
    },
  ];
  return (
    <WebProjectShowcase
      homepagePreview={homepagePreview}
      id={portfolio.zacai.id}
      title="Zacai (General Knowledge App)"
      description="General Knowledge App For Admission Students And Teachers"
      features={features}
      preview={
        <AnimatedAppPreview
          label="Zacai general knowledge app preview"
          screenshots={[
            { src: "/assets/project/zacai/screen-center.png", alt: "Zacai app center screen" },
            { src: "/assets/project/zacai/screen-left.png", alt: "Zacai app left screen" },
            { src: "/assets/project/zacai/screen-right.png", alt: "Zacai app right screen" },
          ]}
        />
      }
    />
  );
};

export default MobileApps;
