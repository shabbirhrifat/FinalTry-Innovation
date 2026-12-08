import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";

type WebProjectShowcaseProps = {
  id?: string;
  homepagePreview?: boolean;
  title: string;
  description: string;
  status?: string;
  features: Omit<ComponentProps<typeof ProjectCard>, "index">[];
} & (
  | { imageClassName: string; imageAlt?: string; deferBackground?: boolean; preview?: never }
  | { preview: ReactNode; imageClassName?: never; imageAlt?: never; deferBackground?: never }
);

export default function WebProjectShowcase({
  id,
  homepagePreview = false,
  title,
  description,
  status,
  features,
  imageClassName,
  imageAlt,
  deferBackground,
  preview,
}: WebProjectShowcaseProps) {
  const ProjectHeading = homepagePreview ? "h3" : "h2";
  const featureGrid = (
    <div data-project-features={homepagePreview ? undefined : ""} className={cn(
      "relative z-10 mt-10 grid min-w-0 grid-cols-1 md:grid-cols-2 lg:col-start-1 lg:row-start-2",
      homepagePreview && "max-lg:mt-0 min-[375px]:max-lg:grid-cols-2",
    )}>
      {features.map((feature, index) => (
        <ProjectCard key={feature.title} {...feature} index={index} compactOnMobile={homepagePreview} headingLevel={homepagePreview ? "h4" : "h3"} />
      ))}
    </div>
  );

  const projectPreview = (
    <div data-project-preview={homepagePreview ? undefined : ""} className={cn(
      "relative order-first mx-auto mb-10 aspect-square w-[90%] min-w-0 overflow-hidden md:aspect-[4/3] lg:order-none lg:col-start-2 lg:row-start-2 lg:mx-0 lg:mb-0 lg:mt-10 lg:aspect-auto lg:w-auto",
      homepagePreview && "max-lg:order-none max-lg:mb-6",
    )}>
      {preview ?? (
        <div
          role={imageAlt ? "img" : undefined}
          aria-label={imageAlt}
          data-deferred-project-background={deferBackground ? "" : undefined}
          className={cn(
            "project-image absolute inset-0 cursor-pointer rounded-xl border border-primary/50 bg-cover bg-no-repeat",
            imageClassName
          )}
        />
      )}
    </div>
  );

  return (
    <article id={id} className="flex min-w-0 flex-col lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-stretch">
      <header className="space-y-2 px-4 pb-4 text-center lg:col-start-1 lg:row-start-1 lg:px-0 lg:text-start">
        <ProjectHeading className="text-2xl font-semibold tracking-wide dark:text-primary md:text-3xl">
          {title}
        </ProjectHeading>
        <p>{description}</p>
        {status && (
          <p className="text-sm text-muted-foreground">
            {status}
          </p>
        )}
      </header>
      {projectPreview}
      {featureGrid}
    </article>
  );
}
