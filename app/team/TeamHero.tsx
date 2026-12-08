import { CodeXml, Target, TrendingUp } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import styles from "./team-hero.module.css";

const expertise = [
  { label: "Product & Strategy", icon: Target, x: 90 },
  { label: "Technology & Engineering", icon: CodeXml, x: 270 },
  { label: "Operations & Growth", icon: TrendingUp, x: 450 },
];

export default function TeamHero() {
  return (
    <section className={styles.hero} aria-labelledby="team-hero-heading">
      <SectionHeader
        id="team-hero-heading"
        headingLevel="h1"
        eyebrow="THE PEOPLE BEHIND THE INNOVATION"
        title="Meet the Team Behind FinalTry Innovations"
        highlight="FinalTry Innovations"
        description="Different Expertise. One Vision."
        animationEnabled={false}
        className={styles.heading}
      />
      <p className={styles.intro}>
        Meet the leadership team behind FinalTry Innovations, combining product strategy,
        mobile application development, full-stack software engineering, digital marketing,
        and business operations to create meaningful digital solutions.
      </p>

      <div className={styles.diagram}>
        <svg viewBox="0 0 540 108" aria-hidden="true" focusable="false" className={styles.art}>
          <path d="M130 54h100m80 0h100" pathLength="1" className={styles.connections} />
          <g className={styles.junctions}>
            <circle cx="180" cy="54" r="4" />
            <circle cx="360" cy="54" r="4" />
          </g>
          {expertise.map(({ label, icon: Icon, x }) => (
            <g key={label} className={styles.node}>
              <circle className={styles.ring} cx={x} cy="54" r="40" />
              <circle className={styles.core} cx={x} cy="54" r="33" />
              <Icon x={x - 16} y={38} size={32} strokeWidth={1.6} />
            </g>
          ))}
        </svg>
        <ul className={styles.labels} aria-label="Team expertise" role="list">
          {expertise.map(({ label }) => <li key={label}>{label}</li>)}
        </ul>
      </div>
    </section>
  );
}
