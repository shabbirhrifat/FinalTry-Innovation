import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "./ui/button";
import SectionHeader from "./SectionHeader";
import { HoverEffect } from "./ui/card-hover-effect";

import { serviceHref, services, servicesPath } from "@/lib/services";

const OurService = () => {
  return (
    <section id="services" aria-labelledby="services-heading" className="max-w-6xl 2xl:max-w-7xl mx-auto">
      <SectionHeader
        id="services-heading"
        eyebrow="WHAT WE DO"
        title="Our Software Development Services"
        highlight="Software Development"
        description="Custom technology solutions to build, manage, and grow your business."
        className="mb-8"
      />
      <HoverEffect items={services.map(({ slug, icon, title, description }) => ({ href: serviceHref(slug), icon, title, description }))} />
      <div className="mt-8 flex justify-center px-4">
        <Link href={servicesPath} className={buttonVariants({ variant: "outline", className: "min-h-11 border-primary/60 font-semibold text-teal-800 dark:text-primary" })}>
          Explore All Services <ArrowRight className="ml-2 size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default OurService;
