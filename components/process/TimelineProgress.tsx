"use client";

import { useEffect, useRef } from "react";
import styles from "./DevelopmentWorkflow.module.css";

export default function TimelineProgress() {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const fill = fillRef.current;
    const timeline = track?.closest<HTMLElement>("[data-development-timeline]");
    if (!track || !fill || !timeline) return;

    const stages = Array.from(timeline.querySelectorAll<HTMLElement>("[data-timeline-stage]"));
    const nodes = Array.from(timeline.querySelectorAll<HTMLElement>("[data-timeline-node]"));
    if (nodes.length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let positions: number[] = [];
    let needsMeasure = true;
    let frame: number | undefined;
    let lastReached = -2;
    let previousProgress = -1;

    const update = () => {
      frame = undefined;
      const top = timeline.getBoundingClientRect().top;

      if (needsMeasure) {
        positions = nodes.map((node) => {
          const { top: nodeTop, height } = node.getBoundingClientRect();
          return nodeTop + height / 2 - top;
        });
      }

      const start = positions[0];
      const end = positions[positions.length - 1];
      const length = end - start;
      if (length <= 0) return;

      if (needsMeasure) {
        track.style.insetBlockStart = `${start}px`;
        track.style.blockSize = `${length}px`;
        needsMeasure = false;
      }

      if (reducedMotion.matches) return;

      const viewportHeight = window.innerHeight;
      const activation = viewportHeight * 0.6 - top;
      const progress = Math.max(0, Math.min(1, (activation - start) / length));
      if (progress !== previousProgress) {
        fill.style.transform = `scaleY(${progress})`;
        previousProgress = progress;
      }

      const next = positions.findIndex((position) => position > activation);
      const reached = next === -1 ? positions.length - 1 : next - 1;
      if (reached === lastReached) return;

      stages.forEach((stage, index) => {
        const finish = index === stages.length - 1;
        const state = index < reached || (finish && reached === index) ? "completed"
          : index === reached ? "active" : "upcoming";
        if (stage.dataset.state !== state) stage.dataset.state = state;

        if (index <= reached && !stage.hasAttribute("data-seen")) {
          stage.setAttribute("data-seen", "");
          // A jump can pass several stages in one frame. Only animate rows in view.
          const nodeTop = top + positions[index];
          if (!reducedMotion.matches && nodeTop >= 0 && nodeTop <= viewportHeight) stage.setAttribute("data-enter", "");
        }
      });
      lastReached = reached;
    };

    const requestUpdate = () => {
      frame ??= window.requestAnimationFrame(update);
    };
    const remeasure = () => {
      needsMeasure = true;
      requestUpdate();
    };

    const syncMotion = () => {
      lastReached = -2;
      previousProgress = -1;
      fill.style.removeProperty("transform");
      stages.forEach((stage) => {
        delete stage.dataset.state;
        if (reducedMotion.matches) stage.removeAttribute("data-enter");
      });
      requestUpdate();
    };

    const sizes = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(remeasure);
    sizes?.observe(timeline);
    stages.forEach((stage) => sizes?.observe(stage));
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("pageshow", remeasure);
    reducedMotion.addEventListener("change", syncMotion);
    requestUpdate();

    return () => {
      sizes?.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("pageshow", remeasure);
      reducedMotion.removeEventListener("change", syncMotion);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={trackRef} className={styles.track} aria-hidden="true"><span ref={fillRef} /></div>;
}
