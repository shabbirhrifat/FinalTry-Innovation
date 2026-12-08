"use client";

import { useEffect } from "react";

export default function HomeSectionReveals() {
  useEffect(() => {
    const main = document.getElementById("home-content");
    if (!main || typeof IntersectionObserver === "undefined") return;

    const selector = "[data-section-header]";
    const revealed = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;

        const header = target.matches(selector) ? target : target.querySelector(selector);
        if (!header?.hasAttribute("data-reveal-direction") || revealed.has(header)) continue;

        revealed.add(header);
        header.setAttribute("data-section-revealed", "");
        if (target !== header) target.setAttribute("data-section-revealed", "");
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });

    const sync = () => {
      observer.disconnect();
      let index = 0;
      for (const header of main.querySelectorAll<HTMLElement>(selector)) {
        if (!header.getClientRects().length || getComputedStyle(header).visibility !== "visible") {
          delete header.dataset.revealDirection;
          continue;
        }

        const direction = index++ % 2 === 0 ? "left" : "right";
        const preference = header.dataset.animation;
        if (preference === "off" || revealed.has(header)) continue;
        header.dataset.revealDirection = preference === "auto" ? direction : preference;
        observer.observe(header.closest("[data-section-reveal-group]") ?? header);
      }
    };

    const changes = new MutationObserver((records) => {
      if (records.some(({ type, target, addedNodes, removedNodes }) => type === "attributes"
        ? target instanceof Element && (target.matches(selector) || target.querySelector(selector))
        : [...addedNodes, ...removedNodes].some((node) => node instanceof Element && (node.matches(selector) || node.querySelector(selector))))) {
        sync();
      }
    });

    sync();
    changes.observe(main, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden", "style"] });
    window.addEventListener("resize", sync, { passive: true });

    return () => {
      observer.disconnect();
      changes.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  return null;
}
