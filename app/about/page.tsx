import type { Metadata } from "next";
import { BusinessModel, MissionVisionValues } from "@/components/about/AboutPurpose";
import { AboutClosingCTA, FutureVision } from "@/components/about/AboutFuture";
import AboutHero from "@/components/about/AboutHero";
import AboutTimeline from "@/components/about/AboutTimeline";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import TeamEntrance from "@/components/TeamEntrance";
import journeyStyles from "@/components/about/about.module.css";
import { company, isPreviewDeployment } from "@/lib/site";
import { aboutDescription, aboutStructuredData, aboutTitle, aboutUrl } from "@/lib/site-seo";
import { cn } from "@/lib/utils";

const shareImage = {
  url: "/about/share-image",
  width: 1200,
  height: 630,
  alt: "About FinalTry Innovations, a technology company founded in Cumilla, Bangladesh",
};

export const metadata: Metadata = {
  title: { absolute: aboutTitle },
  description: aboutDescription,
  alternates: { canonical: aboutUrl },
  robots: { index: !isPreviewDeployment, follow: !isPreviewDeployment },
  openGraph: {
    title: aboutTitle,
    description: aboutDescription,
    url: aboutUrl,
    type: "website",
    siteName: company.name,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: aboutTitle,
    description: aboutDescription,
    images: [shareImage],
  },
};

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 2xl:max-w-7xl";
const bodyText = "leading-relaxed text-gray-700 dark:text-zinc-300";
const accent = "text-teal-800 dark:text-primary";

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutStructuredData} />
      <Navbar />
      <main className="space-y-12 pb-12 lg:space-y-16 lg:pb-16">
        <AboutHero container={container} />

        <section id="ourStory" className={cn(container, "scroll-mt-6")} aria-labelledby="journey-heading">
          <div id="story-heading">
            <SectionHeader
              id="journey-heading"
              eyebrow="WHERE IT ALL BEGAN"
              title="Our Journey"
              description="From a simple idea in Cumilla to a shared vision for meaningful technology, our journey has been shaped by resilience, collaboration, and a desire to solve real problems."
              className="mb-8 sm:mb-12"
            />
          </div>
          <AboutTimeline />
        </section>

        <section className={container} aria-labelledby="name-heading">
          <TeamEntrance>
            <div className={journeyStyles.philosophy} data-team-reveal="philosophy">
              <header className="mb-7 max-w-3xl sm:mb-9">
                <p className={cn("mb-2 text-sm font-semibold tracking-widest", accent)}>MORE THAN A NAME. A BELIEF.</p>
                <h2 id="name-heading" className="text-balance text-3xl font-bold md:text-4xl">What FinalTry Really Means</h2>
              </header>
              <p className={journeyStyles.statement}>Every setback is a chance to begin again.</p>
              <div className={cn("mt-5 max-w-3xl space-y-3", bodyText)}>
                <p>FinalTry represents resilience, learning from setbacks, and the courage to keep moving forward.</p>
                <p>We believe every challenge is an opportunity to learn, improve, and build something meaningful. This belief continues to shape how we approach technology, innovation, and entrepreneurship.</p>
              </div>
            </div>
          </TeamEntrance>
        </section>

        <MissionVisionValues container={container} />
        <BusinessModel container={container} />

        <FutureVision container={container} />
        <AboutClosingCTA container={container} />
      </main>
      <Footer />
    </>
  );
}
