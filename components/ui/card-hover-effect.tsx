"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useId, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ServiceIcon, type ServiceIconName } from "./service-icon";

type Service = {
  title: string;
  description: string;
  icon: ServiceIconName;
  href: string;
};

export const HoverEffect = ({
  items,
  className,
}: {
  items: readonly Service[];
  className?: string;
}) => {
  const groupId = useId();
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  return (
    <LayoutGroup id={groupId}>
      <div
        className={cn(
          "grid grid-cols-1 items-stretch justify-items-center gap-7 px-4 md:grid-cols-2 lg:grid-cols-3",
          className
        )}
        onMouseLeave={() => setHoveredTitle(null)}
      >
        {items.map((item) => (
          <div
            key={item.title}
            className="relative w-full max-w-[300px]"
            onMouseEnter={() => setHoveredTitle(item.title)}
          >
            <AnimatePresence>
              {hoveredTitle === item.title && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-3xl bg-primary/[0.15] motion-reduce:hidden"
                  layoutId="service-hover-background"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    layout: { duration: 0.3, ease: "easeOut" },
                    opacity: { duration: 0.18 },
                  }}
                />
              )}
            </AnimatePresence>
            <Card {...item} />
          </div>
        ))}
      </div>
    </LayoutGroup>
  );
};

const Card = ({ title, description, icon, href }: Service) => (
  <Link href={href} className="group relative block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:focus-visible:outline-primary h-full w-full rounded-2xl border bg-gray-50/80 p-5 dark:border-white/[0.2] dark:bg-gray-800 hover:border-primary/60 hover:shadow-[0_8px_24px_hsl(var(--primary)/0.14)] motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1">
    <div className="grid h-20 w-20 place-items-center rounded-2xl bg-primary/[0.08]">
      <ServiceIcon name={icon} />
    </div>
    <h3 className="mt-6 font-bold tracking-wide text-gray-700 dark:text-zinc-100">
      {title}
    </h3>
    <p className="mt-1 text-pretty text-sm leading-relaxed tracking-wide text-gray-600 dark:text-zinc-300">
      {description}
    </p>
  </Link>
);
