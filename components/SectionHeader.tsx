import { cn } from "@/lib/utils";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  animationDirection?: "auto" | "left" | "right" | "up";
  animationEnabled?: boolean;
  alignment?: "center" | "left";
  headingLevel?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  variant?: "default" | "cta" | "split";
}

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  animationDirection = "auto",
  animationEnabled = true,
  alignment = "center",
  headingLevel: Heading = "h2",
  id,
  className,
  variant = "default",
}: SectionHeaderProps) {
  const index = highlight ? title.indexOf(highlight) : -1;

  return (
    <header
      data-section-header
      data-animation={animationEnabled ? animationDirection : "off"}
      data-variant={variant}
      className={cn(styles.header, alignment === "left" ? "items-start text-left" : "items-center text-center", className)}
    >
      <p className={cn(styles.eyebrow, "text-teal-800 dark:text-primary")}>{eyebrow}</p>
      <Heading id={id} className={styles.title}>
        {highlight && index >= 0 ? (
          <>
            {title.slice(0, index)}
            <span className="text-teal-800 dark:text-primary">{highlight}</span>
            {title.slice(index + highlight.length)}
          </>
        ) : title}
      </Heading>
      <span className={styles.accent} aria-hidden="true" />
      <p className={cn(styles.description, "text-gray-700 dark:text-zinc-300")}>{description}</p>
    </header>
  );
}
