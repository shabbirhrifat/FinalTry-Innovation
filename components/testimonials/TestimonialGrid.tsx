"use client";

import {
  Children, useEffect, useRef, useState,
  type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode,
} from "react";
import styles from "./ClientTestimonials.module.css";

const slideDuration = 600;
const autoplayDelay = 3000;

type Gesture = {
  id: number;
  x: number;
  y: number;
  horizontal: boolean;
};

export default function TestimonialGrid({ children }: { children: ReactNode }) {
  const cards = Children.toArray(children);
  const count = cards.length;
  const carousel = count > 3;
  // One leading copy and three trailing copies keep the desktop window filled at either seam.
  const trackCards = carousel ? [...cards.slice(-1), ...cards, ...cards.slice(0, 3)] : cards;
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const [frame, setFrame] = useState({ first: 1, moving: false });
  const [columns, setColumns] = useState(3);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (!track.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-testimonial-revealed", "");
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });

    const initialCards = Array.from(track.current.querySelectorAll("[data-testimonial-card]"));
    const visibleOnLoad = matchMedia("(min-width: 1024px)").matches ? 3
      : matchMedia("(min-width: 640px)").matches ? 2 : 1;
    (carousel ? initialCards.slice(0, visibleOnLoad) : initialCards).forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [carousel, count]);

  useEffect(() => {
    const element = viewport.current;
    if (!carousel || !element) return;
    const desktop = matchMedia("(min-width: 1024px)");
    const tablet = matchMedia("(min-width: 640px)");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMedia = () => {
      setColumns(desktop.matches ? 3 : tablet.matches ? 2 : 1);
      setReducedMotion(motion.matches);
    };
    const syncTab = () => setTabVisible(!document.hidden);
    const observer = typeof IntersectionObserver === "undefined" ? undefined
      : new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.12 });

    syncMedia();
    syncTab();
    setHovered(matchMedia("(hover: hover)").matches && element.matches(":hover"));
    const activeElement = document.activeElement;
    setFocused(element.contains(activeElement) && !!activeElement?.matches(":focus-visible"));
    observer?.observe(element);
    for (const query of [desktop, tablet, motion]) query.addEventListener("change", syncMedia);
    document.addEventListener("visibilitychange", syncTab);
    return () => {
      observer?.disconnect();
      for (const query of [desktop, tablet, motion]) query.removeEventListener("change", syncMedia);
      document.removeEventListener("visibilitychange", syncTab);
    };
  }, [carousel]);

  useEffect(() => {
    const element = track.current;
    if (!carousel || !frame.moving || !element) return;

    const settle = () => {
      setFrame(({ first }) => ({ first: (first + count - 1) % count + 1, moving: false }));
    };
    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target === element && event.propertyName === "transform") settle();
    };
    // A resize, hidden tab, or zero-distance drag can skip the transition event.
    const fallback = window.setTimeout(settle, reducedMotion ? 0 : slideDuration + 350);
    element.addEventListener("transitionend", onTransitionEnd);
    return () => {
      window.clearTimeout(fallback);
      element.removeEventListener("transitionend", onTransitionEnd);
    };
  }, [carousel, count, frame, reducedMotion]);

  useEffect(() => {
    if (!carousel || !onScreen || !tabVisible || reducedMotion || hovered || focused || dragging) return;
    const interval = window.setInterval(() => {
      if (gesture.current || document.hidden) return;
      setFrame((current) => current.moving ? current : { first: current.first + 1, moving: true });
    }, autoplayDelay);
    return () => window.clearInterval(interval);
  }, [carousel, onScreen, tabVisible, reducedMotion, hovered, focused, dragging]);

  function move(direction: -1 | 0 | 1) {
    const next = frame.first + direction;
    setFrame(reducedMotion
      ? { first: (next + count - 1) % count + 1, moving: false }
      : { first: next, moving: true });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || frame.moving || gesture.current) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    setFocused(true);
    event.currentTarget.focus({ preventScroll: true });
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = (frame.first + direction + count - 1) % count + 1;
    setAnnouncement(`Testimonial ${next} of ${count} is first in view.`);
    move(direction);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (!event.isPrimary || event.button !== 0 || frame.moving) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, horizontal: false };
    setDragging(true);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId) return;

    const x = event.clientX - active.x;
    const y = event.clientY - active.y;
    if (!active.horizontal) {
      if (Math.max(Math.abs(x), Math.abs(y)) < 8) return;
      if (Math.abs(y) >= Math.abs(x)) {
        gesture.current = null;
        setDragging(false);
        return;
      }
      active.horizontal = true;
      suppressClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!reducedMotion) {
      const limit = event.currentTarget.clientWidth / columns * 0.8;
      track.current?.style.setProperty("--drag", `${Math.max(-limit, Math.min(limit, x))}px`);
    }
  }

  function endGesture(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId) return;

    gesture.current = null;
    setDragging(false);
    track.current?.style.removeProperty("--drag");
    if (active.horizontal) {
      const distance = event.clientX - active.x;
      const threshold = Math.min(55, event.currentTarget.clientWidth * 0.13);
      move(cancelled || Math.abs(distance) < threshold ? 0 : distance < 0 ? 1 : -1);
    }
  }

  const list = (
    <ul
      ref={track}
      className={carousel ? `${styles.grid} ${styles.track}` : styles.grid}
      role="list"
      data-columns={carousel ? undefined : Math.min(count, 3)}
      data-moving={carousel && frame.moving ? "" : undefined}
      style={carousel ? { "--first": frame.first } as CSSProperties : undefined}
    >
      {trackCards.map((card, position) => (
        <li
          key={position}
          className={styles.item}
          data-testimonial-card={!carousel || (position > 0 && position <= count) ? "" : undefined}
          data-center={carousel && (position - frame.first - 1) % count === 0 ? "" : undefined}
          inert={carousel && (position < frame.first || position >= frame.first + columns)}
        >
          {card}
        </li>
      ))}
    </ul>
  );

  if (!carousel) return list;

  return (
    <div
      ref={viewport}
      className={styles.viewport}
      role="group"
      aria-roledescription="carousel"
      aria-labelledby="clientTestimonials-heading"
      aria-describedby="testimonial-carousel-instructions"
      tabIndex={0}
      data-dragging={dragging ? "" : undefined}
      onKeyDown={onKeyDown}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setFocused(true);
      }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) endGesture(event, true);
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endGesture}
      onPointerCancel={(event) => endGesture(event, true)}
      onLostPointerCapture={(event) => {
        // Touch begins with implicit capture on the child before the viewport takes over.
        if (event.target === event.currentTarget) endGesture(event, true);
      }}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        if (!suppressClick.current || event.detail === 0) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }}
    >
      <span id="testimonial-carousel-instructions" className="sr-only">Use the left and right arrow keys to browse testimonials.</span>
      {list}
      <span className="sr-only" role="status">{announcement}</span>
    </div>
  );
}
