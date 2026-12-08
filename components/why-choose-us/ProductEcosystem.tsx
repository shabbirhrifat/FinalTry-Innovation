import type { CSSProperties } from "react";
import styles from "./WhyChooseUs.module.css";

const ecosystem = [
  { label: "IDEA", x: 128, y: 9, width: 64, icon: "M9 1v10M4 6h10m-8-3 6 6m0-6L6 9" },
  { label: "DESIGN", x: 5, y: 96, width: 81, icon: "m9 1 5 5-5 5-5-5zM9 5v2" },
  { label: "BUILD", x: 234, y: 96, width: 81, icon: "m7 2-4 4 4 4m4-8 4 4-4 4" },
  { label: "GROWTH", x: 119, y: 183, width: 82, icon: "m3 10 5-5 3 3 4-6m-4 0h4v4" },
] as const;

export default function ProductEcosystem() {
  return (
    <svg viewBox="0 0 320 222" aria-hidden="true" focusable="false" className={styles.diagram}>
      <defs>
        <radialGradient id="why-ecosystem-glow">
          <stop className={styles.glow} />
          <stop offset="1" className={styles.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="why-ecosystem-cube" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop className={styles.cubeBright} />
          <stop offset="1" className={styles.cubeDim} />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="110" rx="133" ry="98" fill="url(#why-ecosystem-glow)" />
      <g className={styles.orbits}>
        <circle cx="160" cy="111" r="59" className={styles.orbit} />
        <circle cx="160" cy="111" r="66" className={styles.orbitGuide} />
      </g>

      <g className={styles.connections}>
        <path d="M160 82V39" pathLength="1" />
        <path d="M129 111H86" pathLength="1" />
        <path d="M191 111h43" pathLength="1" />
        <path d="M160 143v40" pathLength="1" />
      </g>

      <g className={styles.cube}>
        <path d="m160 79 29 16v32l-29 17-29-17V95z" className={styles.cubeBase} />
        <path d="m160 79 29 16-29 16-29-16z" fill="url(#why-ecosystem-cube)" />
        <path d="m160 111 29-16v32l-29 17z" className={styles.cubeFace} />
        <path d="m160 79 29 16v32l-29 17-29-17V95zM131 95l29 16 29-16m-29 16v33" className={styles.cubeOutline} />
        <path d="m151 94 9-5 9 5-9 5zM138 105l12 7m-12-1 8 5m25 7 11-6" className={styles.cubeDetail} />
      </g>

      {ecosystem.map(({ label, x, y, width, icon }, index) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <g className={styles.ecosystemNode} style={{ "--node-delay": `${840 + index * 180}ms` } as CSSProperties}>
            <rect width={width} height="30" rx="9" className={styles.nodeSurface} />
            <g transform="translate(8 9)">
              <path d={icon} className={styles.nodeGlyph} />
            </g>
            <text x={27} y="19" className={styles.nodeLabel}>{label}</text>
          </g>
        </g>
      ))}

      <g className={styles.points}>
        <circle cx="160" cy="52" r="2.6" />
        <circle cx="101" cy="111" r="2.6" />
        <circle cx="219" cy="111" r="2.6" />
        <circle cx="160" cy="170" r="2.6" />
        <circle cx="113" cy="64" r="2" />
        <circle cx="207" cy="158" r="2" />
      </g>
    </svg>
  );
}
