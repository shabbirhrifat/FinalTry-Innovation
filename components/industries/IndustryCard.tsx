import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./industries.module.css";

export interface IndustryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function IndustryCard({ title, description, icon: Icon }: IndustryCardProps) {
  return (
    <li className={cn(styles.card, "group min-w-0 rounded-xl border border-border bg-card p-3.5 text-left dark:border-white/15 dark:bg-secondary/60 sm:p-5 lg:p-6")}>
      <span aria-hidden="true" className="grid size-11 place-items-center rounded-lg bg-primary/10 text-teal-800 transition-colors duration-[250ms] group-hover:bg-primary/20 dark:text-primary">
        <Icon size={24} />
      </span>
      <h3 className="mt-3 text-base font-bold leading-snug lg:text-lg">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-gray-700 dark:text-zinc-300">{description}</p>
    </li>
  );
}
