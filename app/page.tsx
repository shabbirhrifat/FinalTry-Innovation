import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import AboutBrief from "@/components/AboutBrief";
import OurProject from "../components/OurProject";
import OurService from "@/components/OurService";
import IndustriesWeServe from "@/components/IndustriesWeServe";
import OurTechStacks from "@/components/OurTechStacks";
import WhyChooseUs from "@/components/WhyChooseUs";
import ClientTestimonials from "@/components/ClientTestimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import HomeSectionReveals from "@/components/HomeSectionReveals";
import OurProcess from "@/components/OurProcess";
import JsonLd from "@/components/JsonLd";
import { homeStructuredData } from "@/lib/site-seo";
import { company, homeDescription, homeTitle, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: siteUrl },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: siteUrl,
    siteName: company.name,
    type: "website",
  },
  twitter: { card: "summary", title: homeTitle, description: homeDescription },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeStructuredData} />
      <Navbar />
      <HomeSectionReveals />
      <main id="home-content" className="flex flex-col gap-y-12 pb-12 lg:gap-y-16 lg:pb-16 [&>section]:w-full">
        <Banner />
        <AboutBrief />
        <OurService />
        <IndustriesWeServe />
        <OurProject preview />
        <OurTechStacks />
        <OurProcess />
        <WhyChooseUs />
        <ClientTestimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
