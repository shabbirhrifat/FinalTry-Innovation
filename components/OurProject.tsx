import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { ArrowRight } from "lucide-react";
import { projectsPath } from "@/lib/site";
import { buttonVariants } from "./ui/button";
import Container from "./Container";
import FollixaBD from "./FollixaBD";
import JobResultBD from "./JobResultBD";
import Khunchi from "./Khunchi";
import MobileApps from "./MobileApps";
import RiverClothingBD from "./RiverClothingBD";
import Shebalipi from "./Shebalipi";
import SmartContractor from "./SmartContractor";
import WebProjects from "./WebProjects";

const OurProject = ({ preview = false, className }: { preview?: boolean; className?: string }) => {
  return (
    <Container id="ourProjects" className={className}>
      {preview && (
        <SectionHeader
          id="projects-heading"
          eyebrow="SELECTED WORK"
          title="Our Software & Web Projects"
          highlight="Software & Web Projects"
          description="Explore websites, e-commerce stores, and Flutter mobile apps from FinalTry Innovations, including job portals, general knowledge apps, and tools for contractors."
          className="mb-8"
        />
      )}
      <div className="grid gap-y-10 lg:gap-y-16" data-project-showcase-grid={preview ? undefined : ""}>
        <JobResultBD homepagePreview={preview} />
        <RiverClothingBD homepagePreview={preview} />
        {!preview && (
          <>
            <FollixaBD />
            <Khunchi />
            <WebProjects />
          </>
        )}
        {preview ? <MobileApps homepagePreview /> : <Shebalipi />}
        {!preview && (
          <>
            <SmartContractor />
            <MobileApps />
          </>
        )}
      </div>
      {preview && (
        <div className="mt-8 flex justify-center px-4">
          <Link
            href={projectsPath}
            className={buttonVariants({ variant: "outline", className: "min-h-11 gap-2 border-primary/60 font-semibold text-teal-800 dark:text-primary" })}
          >
            See All Projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </Container>
  );
};

export default OurProject;
