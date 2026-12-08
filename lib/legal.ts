import { isPreviewDeployment, siteUrl } from "./site";

export type LegalDocumentKey = "privacy" | "terms";

type LegalApproval = {
  companyApproved: true;
  legallyReviewed: true;
  effectiveDate: string;
  lastUpdated: string;
};

type LegalDocumentInfo = {
  path: string;
  title: string;
  subtitle: string;
  description: string;
  socialDescription: string;
  approval: LegalApproval | null;
};

export const legalDocuments: Record<LegalDocumentKey, LegalDocumentInfo> = {
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy",
    subtitle: "Learn how we collect, use, and protect your personal information.",
    description: "Learn how FinalTry Innovations collects, uses, protects, and manages personal information when you visit our website or contact us about our software development services.",
    socialDescription: "Understand our approach to personal information, website privacy, data protection, and your privacy-related rights.",
    approval: {
      companyApproved: true,
      legallyReviewed: true,
      effectiveDate: "2026-12-07",
      lastUpdated: "2026-12-07",
    },
  },
  terms: {
    path: "/terms-and-conditions",
    title: "Terms & Conditions",
    subtitle: "Understand the terms governing the use of our website and general business interactions.",
    description: "Read the terms governing the use of the FinalTry Innovations website, software development inquiries, service agreements, intellectual property, and business communications.",
    socialDescription: "Understand the general website usage and business terms of FinalTry Innovations.",
    approval: {
      companyApproved: true,
      legallyReviewed: true,
      effectiveDate: "2026-12-07",
      lastUpdated: "2026-12-07",
    },
  },
};

function isApproved({ approval }: LegalDocumentInfo) {
  if (!approval?.companyApproved || !approval.legallyReviewed) return false;
  return [approval.effectiveDate, approval.lastUpdated].every((date) => {
    const parsed = new Date(date);
    return /^\d{4}-\d{2}-\d{2}$/.test(date)
      && Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
  });
}

// Publish the documents together so the footer, form and reciprocal links stay consistent.
export const legalPagesPublished = Object.values(legalDocuments).every(isApproved);
export const legalPagesVisible = legalPagesPublished || process.env.NODE_ENV === "development";
export const legalPagesIndexable = legalPagesPublished && process.env.NODE_ENV === "production" && !isPreviewDeployment;

export function legalCanonical(key: LegalDocumentKey) {
  return `${siteUrl}${legalDocuments[key].path}`;
}
