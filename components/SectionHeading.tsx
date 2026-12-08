import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import RevealText from "./RevealText";

type SectionHeadingProps = {
  backgroundText: string;
  as?: "h1" | "h2" | "h3";
  foreGroundClassName?: string;
  backGroundClassName?: string;
} & (
  | { foreGroundText: string; heading?: never }
  | { foreGroundText?: never; heading: { id: string; content: ReactNode } }
);

const SectionHeading = ({
  backgroundText,
  as,
  foreGroundText,
  foreGroundClassName,
  backGroundClassName,
  heading,
}: SectionHeadingProps) => {
  const Heading = as ?? "h2";
  const headingClassName = cn(
    "text-center dark:text-primary absolute lg:text-5xl md:text-4xl text-5xl opacity-60 dark:opacity-80",
    foreGroundClassName
  );

  return (
    <div className="relative w-full  h-[200px] flex items-center justify-center">
      <span
        aria-hidden="true"
        className={cn(
          "text-center lg:text-8xl md:text-7xl hidden md:block text-xl font-semibold opacity-10",
          backGroundClassName
        )}
      >
        {backgroundText}
      </span>
      {heading ? (
        <Heading id={heading.id} className={cn("font-semibold", headingClassName)}>
          {heading.content}
        </Heading>
      ) : (
        <RevealText as={as} className={headingClassName} inputString={foreGroundText} />
      )}
    </div>
  );
};

export default SectionHeading;
