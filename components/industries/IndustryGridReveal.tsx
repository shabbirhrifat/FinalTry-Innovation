"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./industries.module.css";

export default function IndustryGridReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid || typeof IntersectionObserver === "undefined") return;

    const rows = new Map<Element, HTMLElement[]>();
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;

        for (const card of rows.get(target) ?? []) {
          card.dataset.industryRevealed = "";
        }

        observer.unobserve(target);
        rows.delete(target);
      }
    }, { threshold: 0.12 });

    const sync = () => {
      observer.disconnect();
      rows.clear();

      // The grid is the offset parent, so row offsets are independent of reveal transforms.
      const byTop = new Map<number, HTMLElement[]>();
      for (const card of grid.children) {
        if (!(card instanceof HTMLElement)) continue;
        const row = byTop.get(card.offsetTop);
        if (row) row.push(card);
        else byTop.set(card.offsetTop, [card]);
      }

      [...byTop.values()].forEach((row, rowIndex) => {
        const fromLeft = rowIndex % 2 === 0;
        const pending = row.filter((card) => !card.hasAttribute("data-industry-revealed"));
        for (const [index, card] of pending.entries()) {
          card.style.setProperty("--industry-direction", fromLeft ? "-1" : "1");
          card.style.setProperty("--industry-delay", `${(fromLeft ? index : pending.length - index - 1) * 90}ms`);
        }
        if (pending.length === 0) return;
        rows.set(pending[0], pending);
        observer.observe(pending[0]);
      });
    };

    sync();
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(sync);
    resize?.observe(grid);
    if (!resize) window.addEventListener("resize", sync, { passive: true });

    return () => {
      resize?.disconnect();
      observer.disconnect();
      if (!resize) window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <ul ref={ref} className={cn(styles.grid, "relative grid gap-3 min-[375px]:grid-cols-2 lg:grid-cols-3 lg:gap-5")}>
      {children}
    </ul>
  );
}
