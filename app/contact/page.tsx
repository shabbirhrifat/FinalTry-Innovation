import type { Metadata } from "next";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { company, contactPath, organizationId, siteUrl, websiteId } from "@/lib/site";

const title = "Contact FinalTry Innovations | Discuss Your Software Project";
const description = "Contact FinalTry Innovations in Cumilla, Bangladesh, to discuss your mobile app, website, e-commerce, custom software, UI/UX design, or SEO project.";
const url = `${siteUrl}${contactPath}`;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${url}#webpage`,
  url,
  name: title,
  description,
  about: { "@id": organizationId },
  isPartOf: { "@id": websiteId },
  mainEntity: {
    "@type": "ContactPoint",
    "@id": `${url}#contact-point`,
    contactType: "project inquiries",
    email: company.email,
    telephone: company.phone,
  },
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: company.name, type: "website" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Navbar />
      <main className="flex flex-col pb-12 lg:pb-16">
        <ContactUs />
      </main>
      <Footer />
    </>
  );
}
