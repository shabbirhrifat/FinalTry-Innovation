import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { contactPath } from "@/lib/site";
import { cn } from "@/lib/utils";
import SectionHeader from "./SectionHeader";
import { buttonVariants } from "./ui/button";
import styles from "./FinalCTA.module.css";

export default function FinalCTA() {
  return (
    <section
      id="finalCTA"
      aria-labelledby="finalCTA-heading"
      className="mx-auto max-w-6xl px-4 2xl:max-w-7xl"
    >
      <div className={cn(styles.banner, "relative isolate overflow-hidden rounded-2xl border border-primary/25 bg-secondary text-center")}>
        <span aria-hidden="true" className={cn(styles.corner, "pointer-events-none absolute bottom-0 right-0 bg-yellow-500/75")} />
        <div className={cn(styles.content, "relative mx-auto")}>
          <SectionHeader
            id="finalCTA-heading"
            eyebrow="LET'S WORK TOGETHER"
            title="Let's Build Your Next Digital Solution"
            highlight="Next Digital Solution"
            description="From mobile apps and websites to custom business software, we turn your ideas into practical digital solutions."
            animationDirection="up"
            variant="cta"
          />
          <div className="mt-6">
            <Link
              href={contactPath}
              className={buttonVariants({
                size: "lg",
                className: "group h-auto min-h-12 max-w-full gap-2 whitespace-normal px-3 text-center font-semibold text-slate-950 sm:px-6",
              })}
            >
              Discuss Your Project
              <ArrowRight
                size={17}
                className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
