"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Footer.module.css";

export default function FooterEntrance({ children }: { children: ReactNode }) {
  const columns = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = columns.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.setAttribute("data-footer-revealed", "");
      observer.disconnect();
    }, { threshold: 0.12 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={columns} className={styles.columns} data-footer-columns>{children}</div>;
}
