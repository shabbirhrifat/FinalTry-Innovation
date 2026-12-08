import {
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ClipboardList,
  Users,
} from "lucide-react";
import AnimatedAppPreview from "./AnimatedAppPreview";
import { portfolio } from "@/lib/portfolio";
import WebProjectShowcase from "./WebProjectShowcase";

const features = [
  {
    title: "Material Estimation & PDF Generation",
    description:
      "The Home screen previews template-based material lists and PDF creation. Templates for plumbing, electrical, and installation jobs are planned.",
    icon: <ClipboardList />,
  },
  {
    title: "Job & Client Management",
    description:
      "The Jobs screen shows job and client search, project status filters, and outstanding client balances.",
    icon: <BriefcaseBusiness />,
  },
  {
    title: "Worker Attendance & Payroll",
    description:
      "The Attendance screen shows full-day and half-day entries and daily wages. Payment history and worker ledgers are planned.",
    icon: <Users />,
  },
  {
    title: "Business & Financial Tracking",
    description:
      "The Home dashboard shows active jobs, daily attendance, client dues, worker payments owed, and monthly income.",
    icon: <ChartNoAxesCombined />,
  },
];

export default function SmartContractor() {
  return (
    <WebProjectShowcase
      id={portfolio.smartContractor.id}
      title="Smart Contractor (Contractor Management App)"
      description="A Smart Business Management App for Contractors, Workers, and Project Operations."
      status={portfolio.smartContractor.status}
      features={features}
      preview={
        <AnimatedAppPreview
          label="Smart Contractor, a Flutter app preview for contractors in Bangladesh by FinalTry Innovations"
          unoptimized
          screenshots={[
            {
              src: portfolio.smartContractor.preview.src,
              alt: "Smart Contractor dashboard showing a material list PDF shortcut, active jobs, and contractor finances",
            },
            {
              src: "/assets/project/smart-contractor/jobs.png",
              alt: "Smart Contractor job list with project status filters and outstanding client payments",
            },
            {
              src: "/assets/project/smart-contractor/attendance.png",
              alt: "Smart Contractor attendance screen with full-day and half-day entries and daily wages",
            },
          ]}
        />
      }
    />
  );
}
