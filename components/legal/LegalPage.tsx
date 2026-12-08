import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { legalDocuments, legalPagesPublished, legalPagesVisible, type LegalDocumentKey } from "@/lib/legal";
import { legalStructuredData } from "@/lib/legal-seo";
import { company, contactPath, siteUrl } from "@/lib/site";
import LegalContents from "./LegalContents";
import styles from "./LegalPage.module.css";

export type LegalSection = { id: string; title: string; body: ReactNode };

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

function DocumentDate({ date }: { date?: string }) {
  return date
    ? <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
    : <span>Pending approval</span>;
}

function LegalContactPanel() {
  return (
    <address className={styles.contact}>
      <strong>{company.name}</strong>
      <span>{company.locality}, {company.country}</span>
      <a href={`mailto:${company.email}`}>{company.email}</a>
      <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
      <a href={`${siteUrl}/`}>{`${siteUrl}/`}</a>
      <Link href={contactPath}>Contact Us <ArrowRight size={15} aria-hidden="true" /></Link>
    </address>
  );
}

export default function LegalPage({ documentKey, sections }: {
  documentKey: LegalDocumentKey;
  sections: readonly LegalSection[];
}) {
  if (!legalPagesVisible) notFound();

  const document = legalDocuments[documentKey];
  const related = legalDocuments[documentKey === "privacy" ? "terms" : "privacy"];
  const dates = legalPagesPublished ? document.approval : null;

  return (
    <>
      <JsonLd data={legalStructuredData(documentKey)} />
      <Navbar sticky />
      <main className={`${styles.page} mx-auto w-full max-w-6xl 2xl:max-w-7xl`}>
        <header className={styles.header}>

<p className={styles.eyebrow}>Legal Information</p>
          <h1>{document.title}</h1>
          <span className={styles.accent} aria-hidden="true" />
          <p className={styles.subtitle}>{document.subtitle}</p>
          <dl className={styles.dates}>
            <div><dt>Effective date</dt><dd><DocumentDate date={dates?.effectiveDate} /></dd></div>
            <div><dt>Last updated</dt><dd><DocumentDate date={dates?.lastUpdated} /></dd></div>
          </dl>
          {!legalPagesPublished && <p className={styles.draft}>Draft for company and legal review.</p>}
        </header>

        <div className={styles.layout}>
          <LegalContents sections={sections.map(({ id, title }) => ({ id, title }))} />
          <article aria-label={document.title} className={styles.article}>
            {sections.map(({ id, title, body }, index) => (
              <Fragment key={id}>
                {id === "contact-information" && (
                  <nav aria-label="Related legal document" className={styles.related}>
                    <p>Related Legal Document</p>
                    <Link href={related.path}>{related.title} <ArrowRight size={16} aria-hidden="true" /></Link>
                  </nav>
                )}
                <section id={id} aria-labelledby={`${id}-heading`} className={styles.section} tabIndex={-1}>
                  <h2 id={`${id}-heading`}><span>{index + 1}.</span> {title}</h2>
                  {body}
                  {id === "contact-information" && <LegalContactPanel />}
                </section>
              </Fragment>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
