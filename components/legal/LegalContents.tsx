"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./LegalPage.module.css";

type ContentsEntry = { id: string; title: string };

export default function LegalContents({ sections }: { sections: readonly ContentsEntry[] }) {
  const [activeId, setActiveId] = useState<string>();
  const desktop = useRef<HTMLElement>(null);
  const disclosure = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter((target) => target !== null);
    let frame = 0;

    function update() {
      frame = 0;
      // Match the document's anchor offset so a selected heading becomes current.
      const threshold = window.innerHeight > 500 ? 120 : 106;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        setActiveId(targets.at(-1)?.id);
        return;
      }

      let current = targets[0]?.id;
      for (const target of targets) {
        if (target.getBoundingClientRect().top > threshold) break;
        current = target.id;
      }
      setActiveId(current);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [sections]);

  useEffect(() => {
    const nav = desktop.current;
    const link = nav?.querySelector('[aria-current="location"]');
    if (!nav || !link || !nav.clientHeight) return;
    const bounds = nav.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < bounds.top) nav.scrollTop += item.top - bounds.top - 12;
    if (item.bottom > bounds.bottom) nav.scrollTop += item.bottom - bounds.bottom + 12;
  }, [activeId]);

  function links(closeOnSelect = false) {
    return (
      <ol className={styles.contentsList}>
        {sections.map(({ id, title }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === activeId ? "location" : undefined}
              onClick={closeOnSelect ? (event) => {
                if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && disclosure.current) {
                  disclosure.current.open = false;
                }
              } : undefined}
            >
              <span>{index + 1}.</span> {title}
            </a>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <>
      <nav ref={desktop} className={styles.contentsDesktop} aria-label="On This Page">
        <p>On This Page</p>
        {links()}
      </nav>
      <details ref={disclosure} className={styles.contentsMobile}>
        <summary>On This Page <ChevronDown size={18} aria-hidden="true" /></summary>
        <nav aria-label="On This Page">{links(true)}</nav>
      </details>
    </>
  );
}
