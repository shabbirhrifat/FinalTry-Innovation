import { services, serviceHref, servicesPath } from "./services";
import { teamMembers } from "./team";
import { company, organizationId, siteUrl, websiteId } from "./site";

export const aboutTitle = "About FinalTry Innovations | Software Company in Bangladesh";
export const aboutDescription = "Learn about FinalTry Innovations, a software development company in Cumilla, Bangladesh, building digital products and custom software since 2025.";
export const aboutUrl = `${siteUrl}/about`;

export const servicesTitle = "Software Development Services in Bangladesh | FinalTry Innovations";
export const servicesDescription = "Explore FinalTry Innovations' software development services in Bangladesh, including custom software, web development, Flutter mobile apps, e-commerce, UI/UX design, and SEO.";
export const servicesUrl = `${siteUrl}${servicesPath}`;

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: company.name,
      url: siteUrl,
      logo: `${siteUrl}/assets/brand/companyLogo.svg`,
      description: company.description,
      foundingDate: company.founded,
      foundingLocation: {
        "@type": "Place",
        name: `${company.locality}, ${company.country}`,
      },
      founder: {
        "@type": "Person",
        name: teamMembers[0].name,
        jobTitle: teamMembers[0].designation,
      },
      sameAs: Object.values(company.socials),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: company.name,
      url: siteUrl,
      publisher: { "@id": organizationId },
    },
  ],
};

const serviceEntities = services.map(({ slug, title, description }) => {
  const url = `${siteUrl}${serviceHref(slug)}`;
  return {
    "@type": "Service",
    "@id": url,
    url,
    name: title,
    serviceType: title,
    description,
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: company.country },
  };
});

export const servicesStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${servicesUrl}#webpage`,
      url: servicesUrl,
      name: servicesTitle,
      description: servicesDescription,
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: serviceEntities.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": service["@id"] },
        })),
      },
    },
    ...serviceEntities,
  ],
};

export const aboutStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${aboutUrl}#webpage`,
      url: aboutUrl,
      name: aboutTitle,
      description: aboutDescription,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": organizationId },
    },
  ],
};
