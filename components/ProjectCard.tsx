import { cn } from "@/lib/utils";

const ProjectCard = ({
  title,
  description,
  icon,
  index,
  link,
  openInNewTab,
  compactOnMobile,
  headingLevel: Heading = "h4",
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
  link?: string;
  openInNewTab?: boolean;
  compactOnMobile?: boolean;
  headingLevel?: "h3" | "h4";
}) => {
  const Card = link ? "a" : "div";
  const mobilePadding = compactOnMobile && "max-lg:px-4";

  return (
    <Card
      href={link}
      target={link && openInNewTab ? "_blank" : undefined}
      rel={link && openInNewTab ? "noopener noreferrer" : undefined}
      className={cn(
        "flex flex-col lg:border-r  py-10 relative group/feature dark:border-neutral-800",
        link && "cursor-pointer",
        compactOnMobile && "max-lg:py-4",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div aria-hidden="true" className={cn("mb-4 relative z-10 px-10 text-neutral-600 dark:text-neutral-400", mobilePadding)}>
        {icon}
      </div>
      <Heading className={cn("text-lg font-bold mb-2 relative z-10 px-10", mobilePadding)}>
        <span aria-hidden="true" className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </Heading>
      <p className={cn("text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10", mobilePadding)}>
        {description}
      </p>
    </Card>
  );
};
export default ProjectCard;
