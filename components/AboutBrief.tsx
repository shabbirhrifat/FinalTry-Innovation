import { ArrowRight, Code2, Layers } from "lucide-react";
import Link from "next/link";
import { company } from "@/lib/site";
import { cn } from "@/lib/utils";
import SectionHeader from "./SectionHeader";
import { buttonVariants } from "./ui/button";
import styles from "./AboutBrief.module.css";

const focusAreas = [
  { title: "Product Innovation", description: "Building our own digital products.", icon: Layers },
  { title: "Client-Focused Development", description: "Software tailored to business needs.", icon: Code2 },
] as const;

export default function AboutBrief() {
  return (
    <section
      id="aboutBrief"
      aria-labelledby="aboutBrief-heading"
      data-section-reveal-group
      className="mx-auto max-w-6xl overflow-x-clip px-4 2xl:max-w-7xl"
    >
      <div className="grid items-center gap-7 md:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] md:gap-8 lg:gap-12">
        <div className={styles.intro}>
          <SectionHeader
            id="aboutBrief-heading"
            eyebrow="WHO WE ARE"
            title="About FinalTry Innovations"
            highlight="FinalTry Innovations"
            description="We are a software development company based in Cumilla, Bangladesh, building innovative digital products and custom software solutions. From Flutter mobile applications and modern websites to e-commerce platforms and business management systems, we help businesses simplify operations and achieve sustainable growth."
            alignment="left"
            variant="split"
          />
          <Link
            href="/about"
            className={buttonVariants({
              className: "group mt-6 min-h-11 gap-2 font-semibold text-slate-950",
            })}
          >
            Discover Our Story
            <ArrowRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className={cn(styles.approach, "rounded-2xl border border-primary/20 bg-card p-5 dark:bg-secondary/55 sm:p-6 lg:p-7")}>
          <p className="text-xs font-semibold tracking-widest text-teal-800 dark:text-primary">OUR APPROACH</p>
          <h3 className="mt-2 text-2xl font-bold leading-tight lg:text-3xl">
            Built with purpose.{" "}
            <span className="block text-teal-800 dark:text-primary">Designed for growth.</span>
          </h3>
          <ul className="mt-5 space-y-2.5">
            {focusAreas.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className={cn(styles.focusArea, "flex items-center gap-3 rounded-xl border bg-card/75 p-3 motion-safe:transition-colors hover:border-primary/40")}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-teal-800 dark:text-primary" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div className="min-w-0">
                  <h4 className="font-semibold">{title}</h4>
                  <p className="mt-0.5 text-sm text-gray-700 dark:text-zinc-300">{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <dl className={cn(styles.facts, "mt-5 grid gap-3 border-t pt-4 min-[360px]:grid-cols-2")}>
            <div>
              <dt className="text-sm text-gray-700 dark:text-zinc-300">Established</dt>
              <dd className="mt-1 font-semibold">{company.founded}</dd>
            </div>
            <div className="min-[360px]:border-l min-[360px]:pl-4">
              <dt className="text-sm text-gray-700 dark:text-zinc-300">Based in</dt>
              <dd className="mt-1 font-semibold">{company.locality}, {company.country}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
