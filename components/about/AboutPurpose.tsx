import { ArrowRight, GraduationCap, Layers, Lightbulb, Network, RefreshCw, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import TeamEntrance from "@/components/TeamEntrance";
import { values } from "@/lib/about";
import { servicesPath } from "@/lib/services";
import { projectsPath } from "@/lib/site";
import styles from "./AboutPurpose.module.css";

const valueIcons = {
  resilience: RefreshCw,
  product: Lightbulb,
  people: Users,
  integrity: ShieldCheck,
  education: GraduationCap,
};

const purpose = [
  {
    title: "Our Mission",
    statement: "To solve real-world problems through practical, accessible, and user-centered technology.",
    description: "We create useful digital products and tailored software solutions that address genuine challenges faced by people, businesses, and organizations.",
    drawing: <><circle cx="21" cy="27" r="15" /><circle cx="21" cy="27" r="9" /><circle cx="21" cy="27" r="3" /><path d="m21 27 17-17m-7 2 7-2 2-7m-2 7 7-2" /></>,
  },
  {
    title: "Our Vision",
    statement: "To contribute to a smarter Bangladesh through meaningful innovation.",
    description: "We aspire to build a sustainable, product-driven technology company that creates accessible digital solutions and demonstrates that innovation can thrive beyond major cities.",
    drawing: <><path d="M3 25c9-14 21-18 31-11 4 3 8 7 11 11-8 12-19 16-29 11-6-3-10-7-13-11Z" /><circle cx="24" cy="25" r="7" /><path d="M24 4v5m-12-2 3 4m21-4-3 4" /></>,
  },
];

const models = [
  {
    title: "In-house Digital Products",
    description: "We develop our own digital products to address everyday challenges and create sustainable technology solutions. Building and operating our own products helps us understand user needs, product planning, usability, and long-term improvement.",
    href: projectsPath,
    label: "Explore Our Projects",
    Icon: Layers,
  },
  {
    title: "Client Technology Services",
    description: "We help businesses and organizations transform their ideas and requirements into practical software solutions through custom software development, modern web platforms, mobile applications, and other agreed digital services.",
    href: servicesPath,
    label: "Explore Our Services",
    Icon: Network,
  },
];

export function MissionVisionValues({ container }: { container: string }) {
  return (
    <section className={container} aria-labelledby="mission-heading">
      <TeamEntrance>
        <div className={styles.header} data-team-reveal>
          <SectionHeader
            id="mission-heading"
            eyebrow="WHAT DRIVES US"
            title="Our Mission, Vision & Values"
            highlight="Mission, Vision & Values"
            description="Our purpose and principles guide how we build digital products, work with clients, and contribute to meaningful technological progress."
          />
        </div>
        <div className={styles.cards}>
          {purpose.map(({ title, statement, description, drawing }) => (
            <article key={title} className={styles.card} data-team-reveal>
              <span className={styles.badge} aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{drawing}</svg>
              </span>
              <h3>{title}</h3>
              <p className={styles.statement}>{statement}</p>
              <p className={styles.copy}>{description}</p>
            </article>
          ))}
        </div>
        <h3 id="values-heading" className={styles.valuesHeading}>Core Values</h3>
        <ul aria-labelledby="values-heading" role="list" className={styles.values}>
          {values.map(({ title, description, icon }) => {
            const Icon = valueIcons[icon];
            return (
              <li key={title} data-team-reveal>
                <Icon size={22} aria-hidden="true" />
                <h4>{title}</h4>
                <p className={styles.copy}>{description}</p>
              </li>
            );
          })}
        </ul>
      </TeamEntrance>
    </section>
  );
}

export function BusinessModel({ container }: { container: string }) {
  return (
    <section className={container} aria-labelledby="business-heading">
      <TeamEntrance>
        <div className={styles.header} data-direction="right" data-team-reveal>
          <SectionHeader
            id="business-heading"
            eyebrow="HOW WE CREATE VALUE"
            title="Building Products. Delivering Solutions."
            highlight="Delivering Solutions."
            description="Our business combines independent digital product development with tailored technology services for businesses and organizations."
          />
        </div>
        <div className={styles.cards}>
          {models.map(({ title, description, href, label, Icon }) => (
            <article key={title} className={styles.card} data-team-reveal>
              <span className={styles.badge} aria-hidden="true"><Icon size={26} /></span>
              <h3>{title}</h3>
              <p className={styles.copy}>{description}</p>
              <Link href={href} className={styles.link}>
                {label} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </TeamEntrance>
    </section>
  );
}
