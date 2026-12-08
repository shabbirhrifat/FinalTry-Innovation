import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import TeamEntrance from "@/components/TeamEntrance";
import { buttonVariants } from "@/components/ui/button";
import { serviceDetails, type ServiceDefinition } from "@/lib/service-details";
import { serviceEnquiryHref } from "@/lib/services";
import { technologies } from "@/lib/technology";
import ServiceInfographic from "./ServiceInfographic";
import styles from "./ServiceCatalog.module.css";

function ExpandedServiceCard({ service, index }: { service: ServiceDefinition; index: number }) {
  const { slug, title, icon, eyebrow, catalog } = service;

  return (
    <article id={slug} aria-labelledby={`${slug}-heading`} className={styles.card} data-team-reveal>
      <p className={styles.number}>Service {String(index + 1).padStart(2, "0")}</p>
      <ServiceInfographic name={icon} />
      <header>
        <h3 id={`${slug}-heading`}>{title}</h3>
        <p className={styles.eyebrow}>{eyebrow}</p>
      </header>
      <p className={styles.copy}>{catalog.description}</p>
      <div className={styles.capabilities}>
        <p className={styles.groupLabel}>What We Offer</p>
        <ul role="list">
          {catalog.capabilities.map((capability) => (
            <li key={capability}>
              <Check size={15} aria-hidden="true" />
              <span>{capability}</span>
            </li>
          ))}
        </ul>
        {catalog.note && <p className={styles.note}>{catalog.note}</p>}
      </div>
      <p className={styles.benefit}><strong>Business benefit.</strong> {catalog.benefit}</p>
      {catalog.tools.length > 0 && (
        <ul className={styles.tools} aria-label="Relevant technologies" role="list">
          {catalog.tools.map((id) => <li key={id}>{technologies[id].name}</li>)}
        </ul>
      )}
      <div className={styles.action}>
        <Link href={serviceEnquiryHref(slug)} className={buttonVariants({ variant: "outline", className: "group h-auto min-h-11 max-w-full gap-2 whitespace-normal border-primary/60 py-2 text-center font-semibold text-teal-800 dark:text-primary" })}>
          {catalog.cta} <ArrowRight size={16} className="shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

const serviceRows = Array.from({ length: Math.ceil(serviceDetails.length / 2) }, (_, index) => serviceDetails.slice(index * 2, index * 2 + 2));

export default function ServiceCatalog() {
  return (
    <section id="service-index" aria-labelledby="service-catalog-heading" className={styles.catalog}>
      <TeamEntrance>
        <div className={styles.heading} data-team-reveal>
          <SectionHeader
            id="service-catalog-heading"
            title="Our Expertise"
            highlight="Expertise"
            eyebrow="WHAT WE DO"
            description="Six focused services. One technology partner. We provide practical digital solutions tailored to the needs of your business."
          />
        </div>
        <div className={styles.grid}>
          {serviceRows.map((row, rowIndex) => (
            <div className={styles.row} key={row[0].slug} data-team-reveal>
              {row.map((service, index) => <ExpandedServiceCard key={service.slug} service={service} index={rowIndex * 2 + index} />)}
            </div>
          ))}
        </div>
      </TeamEntrance>
    </section>
  );
}
