import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { company } from "@/lib/site";
import styles from "./AboutHero.module.css";

const identity = [
  ["Established", company.founded],
  ["Our Roots", `${company.locality}, ${company.country}`],
  ["Company Type", "Product & Service-Based Technology Company"],
];

const nodes = [
  { label: "IDEAS", x: 130, y: 14, width: 100 },
  { label: "PEOPLE", x: 8, y: 111, width: 91 },
  { label: "TECHNOLOGY", x: 256, y: 111, width: 105 },
  { label: "IMPACT", x: 130, y: 207, width: 100 },
];

function CompanyIdentity() {
  return (
    <svg aria-hidden="true" focusable="false" className={styles.diagram} viewBox="0 0 370 252">
      <defs>
        <radialGradient id="about-identity-glow">
          <stop stopColor="currentColor" stopOpacity=".18" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="180" cy="126" rx="154" ry="119" fill="url(#about-identity-glow)" />
      <g className={styles.orbit}>
        <circle cx="180" cy="126" r="70" />
        <circle cx="180" cy="126" r="79" strokeDasharray="2 7" opacity=".5" />
      </g>
      <g className={styles.lines}>
        <path pathLength="1" d="M180 89V44M145 126H99M215 126h41M180 162v45" />
      </g>
      <g className={styles.cube}>
        <path d="m180 87 35 20v38l-35 20-35-20v-38z" className={styles.cubeBase} />
        <path d="m180 87 35 20-35 20-35-20z" fill="currentColor" opacity=".30" />
        <path d="m180 127 35-20v38l-35 20z" fill="currentColor" opacity=".14" />
        <path d="m180 87 35 20v38l-35 20-35-20v-38zM145 107l35 20 35-20m-35 20v38m-8-58 8-5 8 5-8 5z" />
      </g>
      {nodes.map(({ label, x, y, width }, i) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <g className={styles.node} style={{ "--delay": `${650 + 120 * i}ms` } as CSSProperties}>
            <rect width={width} height="30" rx="9" />
            <text x={width / 2} y="19">{label}</text>
          </g>
        </g>
      ))}
      <g className={styles.points}>
        <circle cx="180" cy="56" r="3" /><circle cx="110" cy="126" r="3" />
        <circle cx="250" cy="126" r="3" /><circle cx="180" cy="196" r="3" />
        <circle cx="124" cy="70" r="2" className="fill-yellow-500" />
        <circle cx="236" cy="182" r="2" className="fill-yellow-500" />
      </g>
    </svg>
  );
}

export default function AboutHero({ container }: { container: string }) {
  return (
    <section className={styles.hero} aria-labelledby="about-heading">
      <div className={`${container} ${styles.inner}`}>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>OUR STORY. OUR PURPOSE. OUR FUTURE.</p>
            <h1 id="about-heading">About <span>{company.name}</span></h1>
            <p className={styles.tagline}>Technology That Solves Real Problems.</p>
            <div className={styles.intro}>
              <p>{company.name} is a product and service-based software development company founded in {company.founded} in {company.locality}, {company.country}. We build our own digital products and provide tailored mobile applications, web platforms, e-commerce solutions, and custom business software for clients.</p>
              <p>Rooted in the belief that meaningful innovation can begin anywhere, we combine practical problem-solving, modern technology, and user-centered thinking to create useful digital solutions.</p>
            </div>
            <Link href="#ourStory" className={styles.link}>
              Discover Our Story <ArrowDown size={16} aria-hidden="true" />
            </Link>
          </div>
          <CompanyIdentity />
        </div>
        <dl className={styles.facts}>
          {identity.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
