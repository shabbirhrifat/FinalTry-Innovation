import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { journey } from "@/lib/about";
import JourneyProgress from "./JourneyProgress";
import styles from "./about.module.css";

function JourneyIllustration({ variant }: { variant: "roots" | "founding" | "growth" }) {
  return (
    <svg viewBox="0 0 320 176" aria-hidden="true" focusable="false" className={styles.illustration}>
      <circle cx="160" cy="88" r="65" className={styles.orbit} />
      <circle cx="160" cy="88" r="55" className={styles.guide} />
      <g className={styles.drawing}>
        {variant === "roots" && <>
          <path d="M101 123h118m-104 0 20-20 14 13 17-10 20 17" />
          <path d="M160 42a22 22 0 0 0-22 22c0 17 22 39 22 39s22-22 22-39a22 22 0 0 0-22-22Z" className={styles.tint} />
          <circle cx="160" cy="64" r="7" />
          <path d="M178 132c-5-11 15-13 15-20m-20 23h-12m46-43v14m-7-7h14" />
        </>}
        {variant === "founding" && <>
          <path d="m160 59 27 15v30l-27 15-27-15V74z" className={styles.tint} />
          <path d="m133 74 27 15 27-15m-27 15v30M117 88h-16m102 0h16m-59-44V32m0 99v13" />
          <rect x="89" y="82" width="12" height="12" rx="3" />
          <rect x="219" y="82" width="12" height="12" rx="3" />
          <circle cx="160" cy="32" r="4" /><circle cx="160" cy="144" r="4" />
        </>}
        {variant === "growth" && <>
          <path d="M106 125h108m-92 0v-21h16v21m14 0V91h16v34m14 0V77h16v48" className={styles.tint} />
          <path d="m116 87 28-17 17 1 37-27m-16 1 17-2-2 16" />
          <circle cx="116" cy="87" r="3" /><circle cx="144" cy="70" r="3" /><circle cx="161" cy="71" r="3" />
        </>}
      </g>
      <circle cx="95" cy="88" r="2" className="fill-yellow-500" />
      <circle cx="225" cy="88" r="2" className="fill-yellow-500" />
    </svg>
  );
}

export default function AboutTimeline() {
  return (
    <div className={styles.timeline} data-journey>
      <JourneyProgress />
      <ol className={styles.chapters} role="list">
        {journey.map((chapter, index) => (
          <li key={chapter.title} className={styles.chapter} data-journey-chapter>
            <span className={styles.node} data-journey-node>
              <span className="sr-only">Chapter </span>{String(index + 1).padStart(2, "0")}
            </span>
            <div className={styles.copy}>
              <p className={styles.label}>{chapter.label}</p>
              <h3>{chapter.title}</h3>
              {chapter.paragraphs.map((paragraph) => <p key={paragraph} className={styles.paragraph}>{paragraph}</p>)}
              {"image" in chapter && chapter.href && (
                <Link href={chapter.href} className={styles.projectLink}>
                  Explore Job Result BD <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
            {"image" in chapter ? (
              <div className={styles.visual} data-kind={chapter.image.kind}>
                <Image
                  src={chapter.image.src}
                  alt={chapter.image.alt}
                  fill
                  sizes={chapter.image.kind === "phone" ? "160px" : "(max-width: 639px) 85vw, 420px"}
                />
              </div>
            ) : (
              <div className={styles.visual}><JourneyIllustration variant={chapter.artwork} /></div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
