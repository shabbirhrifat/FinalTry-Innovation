import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import ServiceCatalog from "@/components/services/ServiceCatalog";
import ServicesHero from "@/components/services/ServicesHero";
import TeamEntrance from "@/components/TeamEntrance";
import { buttonVariants } from "@/components/ui/button";
import { servicesPath } from "@/lib/services";
import { contactPath, company, isPreviewDeployment, projectsPath } from "@/lib/site";
import { servicesDescription, servicesStructuredData, servicesTitle, servicesUrl } from "@/lib/site-seo";
import { cn } from "@/lib/utils";
import styles from "./services-cta.module.css";

const shareImage = {
  url: `${servicesPath}/share-image`,
  width: 1200,
  height: 630,
  alt: "FinalTry Innovations software development and digital services with six teal and gold icons",
};

export const metadata: Metadata = {
  title: { absolute: servicesTitle },
  description: servicesDescription,
  alternates: { canonical: servicesUrl },
  robots: { index: !isPreviewDeployment, follow: !isPreviewDeployment },
  openGraph: {
    title: servicesTitle,
    description: servicesDescription,
    url: servicesUrl,
    type: "website",
    siteName: company.name,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: servicesTitle,
    description: servicesDescription,
    images: [shareImage],
  },
};

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 2xl:max-w-7xl";
function ServicesCTA() {
  const action = "group h-auto min-h-11 max-w-full gap-2 whitespace-normal py-2 font-semibold";
  const arrow = "shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5";

  return (
    <TeamEntrance>
      <section aria-labelledby="service-enquiry-heading" className={styles.panel} data-team-reveal>
        <p className="text-xs font-bold tracking-widest text-teal-800 dark:text-primary">LET&apos;S WORK TOGETHER</p>
        <h2 id="service-enquiry-heading" className="mt-2 text-balance text-2xl font-bold sm:text-3xl">
          Let&apos;s Build the Right Solution for You.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-pretty leading-relaxed text-gray-700 dark:text-zinc-300">
          Tell us about your business requirements, and let&apos;s explore how technology can help you achieve your goals.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href={contactPath} className={buttonVariants({ className: cn(action, "text-slate-950") })}>
            Discuss Your Project <ArrowRight size={16} className={arrow} aria-hidden="true" />
          </Link>
          <Link href={projectsPath} className={buttonVariants({ variant: "outline", className: cn(action, "border-primary/60 text-teal-800 dark:text-primary") })}>
            Explore Our Work <ArrowRight size={16} className={arrow} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </TeamEntrance>
  );
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesStructuredData} />
      <Navbar sticky />
      <main>
        <ServicesHero container={container} />
        <div className={cn(container, "pb-12 pt-6 sm:pt-8 lg:pb-16")}>
          <ServiceCatalog />
          <div className="mt-8 sm:mt-10"><ServicesCTA /></div>
        </div>
      </main>
      <Footer />
    </>
  );
}
