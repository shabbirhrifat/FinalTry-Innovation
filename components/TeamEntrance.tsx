"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function TeamEntrance({ children }: { children: ReactNode }) {
  const region = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!region.current || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-team-entered", "");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });

    region.current.querySelectorAll("[data-team-reveal]").forEach(
      (element) => observer.observe(element)
    );

    return () => observer.disconnect();
  }, []);

  return <div ref={region}>{children}</div>;
}
