import Image from "next/image";
import Link from "next/link";
import { approvedTestimonials, type Testimonial } from "@/lib/testimonials";
import SectionHeader from "./SectionHeader";
import TestimonialGrid from "./testimonials/TestimonialGrid";
import styles from "./testimonials/ClientTestimonials.module.css";

const previewNote = "clientTestimonials-note";

function ClientIdentity({ testimonial, demo }: { testimonial: Testimonial; demo: boolean }) {
  const { avatar, logo, initials, clientName, designation, companyName, projectCategory, projectHref } = testimonial;
  const image = avatar ?? logo;
  const demoLogo = demo && !avatar && !!logo;

  return (
    <figcaption className={styles.identity}>
      <span className={styles.avatar} data-logo={!avatar && logo ? "" : undefined}>
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="48px"
            unoptimized={demoLogo}
            draggable={false}
            className={avatar ? styles.portrait : styles.logo}
          />
        ) : <span aria-hidden="true">{initials}</span>}
      </span>
      <div className={styles.attribution}>
        {clientName && <p className={styles.clientName}>{clientName}</p>}
        {designation && <p className={styles.category}>{designation}</p>}
        <p className={styles.company}>
          {projectHref ? <Link href={projectHref}>{companyName}</Link> : companyName}
        </p>
        <p className={styles.category}>{projectCategory}</p>
      </div>
    </figcaption>
  );
}

function TestimonialCard({ testimonial, demo }: { testimonial: Testimonial; demo: boolean }) {
  return (
    <figure className={styles.card}>
      <div className={styles.cardTop}>
        <svg className={styles.quoteMark} viewBox="0 0 56 56" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M22 13C12 15 6 22 6 32a9 9 0 1 0 18-1c0-5-3-8-7-8 1-3 3-5 7-7zm25 0C37 15 31 22 31 32a9 9 0 1 0 18-1c0-5-3-8-7-8 1-3 3-5 7-7z" />
        </svg>
        {demo && <span className={styles.demoLabel}>Demo feedback</span>}
      </div>
      <blockquote className={styles.quote} aria-describedby={demo ? previewNote : undefined}>
        <p>{testimonial.testimonial}</p>
      </blockquote>
      <ClientIdentity testimonial={testimonial} demo={demo} />
    </figure>
  );
}

export default async function ClientTestimonials() {
  let testimonials: readonly Testimonial[] = approvedTestimonials.filter(
    ({ approvalStatus, published }) => approvalStatus === "approved" && published,
  );
  const demo = testimonials.length === 0;

  if (demo) {
    if (process.env.NODE_ENV !== "development") return null;
    testimonials = (await import("@/lib/testimonials.demo")).demoTestimonials;
  }

  return (
    <section
      id="clientTestimonials"
      aria-labelledby="clientTestimonials-heading"
      data-section-reveal-group
      className={`${styles.section} mx-auto max-w-6xl overflow-x-clip px-4 2xl:max-w-7xl`}
    >
      <SectionHeader
        id="clientTestimonials-heading"
        eyebrow={demo ? "DESIGN PREVIEW" : "CLIENT EXPERIENCES"}
        title={demo ? "Client Testimonial Preview" : "What Our Clients Say"}
        highlight={demo ? "Testimonial Preview" : "Our Clients"}
        description={demo
          ? "Illustrative examples of how client feedback will appear after approval."
          : "Hear from the businesses we work with and discover their experiences with our software development solutions."}
        className="mb-8"
      />
      <TestimonialGrid>
        {testimonials.map((testimonial) => <TestimonialCard key={testimonial.id} testimonial={testimonial} demo={demo} />)}
      </TestimonialGrid>
      {demo && (
        <p id={previewNote} className={styles.disclosure}>
          Illustrative examples written by FinalTry Innovations. These are not genuine client testimonials.
        </p>
      )}
    </section>
  );
}
