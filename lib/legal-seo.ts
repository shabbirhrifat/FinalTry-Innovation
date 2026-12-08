import type { Metadata } from "next";
import { legalCanonical, legalDocuments, legalPagesIndexable, type LegalDocumentKey } from "./legal";
import { company, organizationId, websiteId } from "./site";

export function legalMetadata(key: LegalDocumentKey): Metadata {
  const page = legalDocuments[key];
  const title = `${page.title} | ${company.name}`;
  const url = legalCanonical(key);

  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title, description: page.socialDescription, url, siteName: company.name, type: "website" },
    robots: { index: legalPagesIndexable, follow: legalPagesIndexable },
  };
}

export function legalStructuredData(key: LegalDocumentKey) {
  const page = legalDocuments[key];
  const url = legalCanonical(key);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": websiteId },
        publisher: { "@id": organizationId },
      },
    ],
  };
}
