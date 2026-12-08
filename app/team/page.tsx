import type { Metadata } from "next";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import TeamSection from "@/components/TeamSection";
import { company, organizationId, siteUrl, teamPath, websiteId } from "@/lib/site";
import { teamMembers } from "@/lib/team";
import TeamClosingSections from "./TeamClosingSections";
import TeamHero from "./TeamHero";

const title = "Meet Our Leadership Team | FinalTry Innovations";
const description = "Meet the leadership team at FinalTry Innovations, combining Flutter mobile app development, full-stack software engineering, product strategy, digital marketing, and business operations in Bangladesh.";
const url = `${siteUrl}${teamPath}`;

const leaders = teamMembers.map(({ name, designation, bio, portrait }) => ({
  "@type": "Person",
  "@id": `${url}#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
  name,
  jobTitle: designation,
  description: bio,
  image: new URL(portrait.src, siteUrl).href,
  worksFor: { "@id": organizationId },
}));

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: leaders.map((leader, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": leader["@id"] },
        })),
      },
    },
    ...leaders,
  ],
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: company.name, type: "website" },
};

export default function TeamPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Navbar />
      <main className="flex flex-col pb-12 lg:pb-16 [&>section]:w-full">
        <TeamHero />
        <TeamSection />
        <TeamClosingSections />
      </main>
      <Footer />
    </>
  );
}
