import type { CSSProperties } from "react";
import { CodeXml, Headset, MessagesSquare, ShieldCheck, SlidersHorizontal, type LucideIcon } from "lucide-react";
import SectionHeader from "./SectionHeader";
import ProductEcosystem from "./why-choose-us/ProductEcosystem";
import styles from "./why-choose-us/WhyChooseUs.module.css";

interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  wide?: boolean;
}

const benefits: readonly Benefit[] = [
  {
    id: "customized-solutions",
    title: "Customized Solutions",
    description: "Software designed around your business workflows, customers, and specific requirements.",
    icon: SlidersHorizontal,
  },
  {
    id: "modern-technologies",
    title: "Modern Technologies",
    description: "Flutter, React, Next.js, and modern backend technologies selected to suit your project's requirements.",
    icon: CodeXml,
  },
  {
    id: "transparent-communication",
    title: "Transparent Communication",
    description: "Clear project scope, delivery milestones, regular updates, and collaborative decisions throughout development.",
    icon: MessagesSquare,
  },
  {
    id: "quality-focused-development",
    title: "Quality-Focused Development",
    description: "Attention to usability, performance, security, and software maintainability throughout the development process.",
    icon: ShieldCheck,
  },
  {
    id: "long-term-support",
    title: "Long-Term Support",
    description: "Continued technical support, maintenance, and future improvements through an agreed support plan.",
    icon: Headset,
    wide: true,
  },
];

function FeaturedBenefitCard() {
  return (
    <article className={styles.featured} aria-labelledby="product-mindset-heading">
      <p className={styles.eyebrow}>OUR CORE DIFFERENCE</p>
      <h3 id="product-mindset-heading" className={styles.featuredTitle}>
        We think like <span>product builders.</span>
      </h3>
      <p className={styles.description}>
        Building our own digital products helps us understand real business challenges, user needs, and the importance of long-term product growth.
      </p>
      <div className={styles.artwork}><ProductEcosystem /></div>
      <p className={styles.highlight}>Product-Oriented Mindset</p>
    </article>
  );
}

function BenefitCard({ benefit, index }: { benefit: Benefit; index: number }) {
  const { title, description, icon: Icon, wide } = benefit;

  return (
    <li
      className={styles.benefit}
      data-wide={wide || undefined}
      style={{ "--card-delay": `${index * 100}ms` } as CSSProperties}
    >
      <span className={styles.icon} aria-hidden="true"><Icon size={23} /></span>
      <div className={styles.benefitCopy}>
        <h3 className={styles.benefitTitle}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </li>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="whyChooseUs"
      aria-labelledby="whyChooseUs-heading"
      data-section-reveal-group
      className={`${styles.section} mx-auto max-w-6xl overflow-x-clip px-4 2xl:max-w-7xl`}
    >
      <SectionHeader
        id="whyChooseUs-heading"
        eyebrow="WHAT MAKES US DIFFERENT"
        title="Why Choose FinalTry Innovations"
        highlight="FinalTry Innovations"
        description="More than a development team. A technology partner focused on building practical, reliable, and sustainable digital solutions."
        className="mb-8"
      />
      <div className={styles.bento}>
        <FeaturedBenefitCard />
        <ul className={styles.benefits} role="list" aria-label="Business benefits">
          {benefits.map((benefit, index) => <BenefitCard key={benefit.id} benefit={benefit} index={index} />)}
        </ul>
      </div>
    </section>
  );
}
