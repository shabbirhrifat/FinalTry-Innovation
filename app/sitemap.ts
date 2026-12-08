import type { MetadataRoute } from "next";
import { contactPath, isPreviewDeployment, projectsPath, siteUrl, teamPath } from "@/lib/site";
import { legalCanonical, legalPagesIndexable } from "@/lib/legal";
import { servicesPath } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreviewDeployment) return [];

  return [
    { url: siteUrl },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}${servicesPath}` },
    { url: `${siteUrl}${projectsPath}` },
    { url: `${siteUrl}${teamPath}` },
    { url: `${siteUrl}${contactPath}` },
    ...(legalPagesIndexable ? [{ url: legalCanonical("privacy") }, { url: legalCanonical("terms") }] : []),
  ];
}
