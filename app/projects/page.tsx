import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import OurProject from "@/components/OurProject";
import { company, projectsPath, siteUrl } from "@/lib/site";
import DeferredProjectPreviews from "./DeferredProjectPreviews";
import ProjectsHero from "./ProjectsHero";
import styles from "./ProjectsShowcase.module.css";

const title = "Software & Web Projects | FinalTry Innovations";
const description = "Explore software projects by FinalTry Innovations in Bangladesh, including websites, e-commerce platforms, Flutter mobile apps, and custom business software.";
const url = `${siteUrl}${projectsPath}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: company.name,
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col pb-12 lg:pb-16 [&>section]:w-full">
        <ProjectsHero />
        <OurProject className={styles.listing} />
        <DeferredProjectPreviews />
      </main>
      <Footer />
    </>
  );
}
