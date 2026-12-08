import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, CodeXml, Monitor, PenTool, Search, ShoppingCart, Smartphone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { contactPath } from "@/lib/site";
import styles from "./ServicesHero.module.css";

const nodes = [
  { label: "SOFTWARE", x: 210, y: 39, Icon: CodeXml },
  { label: "WEB", x: 340, y: 102, Icon: Monitor },
  { label: "MOBILE", x: 340, y: 220, Icon: Smartphone },
  { label: "E-COMMERCE", x: 210, y: 283, Icon: ShoppingCart },
  { label: "UI/UX", x: 80, y: 220, Icon: PenTool },
  { label: "SEO", x: 80, y: 102, Icon: Search },
];

function ServicesEcosystem() {
  return (
    <svg className={styles.ecosystem} viewBox="0 0 420 322" aria-hidden="true" focusable="false">
      <circle cx="210" cy="161" r="96" className={styles.orbit} />
      <circle cx="210" cy="161" r="112" className={styles.guide} />
      <g className={styles.lines}>
        {nodes.map(({ label, x, y }) => <path key={label} d={`M210 161 L${x} ${y}`} pathLength="1" />)}
      </g>
      <g className={styles.hub}>
        <path className={styles.hubBase} d="m210 105 49 28v56l-49 28-49-28v-56z" />
        <path className={styles.hubTint} d="m210 105 49 28-49 28-49-28z" />
        <path className={styles.hubOutline} d="m210 105 49 28v56l-49 28-49-28v-56zM161 133l49 28 49-28m-49 28v56m-13-62-13 5 13 15m26-20 13 5-13 15" />
      </g>
      {nodes.map(({ label, x, y, Icon }, index) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <g className={styles.node} style={{ "--node-delay": `${900 + index * 95}ms` } as CSSProperties}>
            <rect x="-53" y="-25" width="106" height="50" rx="11" />
            <Icon x="-10" y="-17" width="20" height="20" strokeWidth={1.65} />
            <text y="17">{label}</text>
          </g>
        </g>
      ))}
      <g className={styles.details}>
        <circle cx="145" cy="74" r="3" /><circle cx="275" cy="248" r="3" />
        <circle cx="118" cy="159" r="2" /><circle cx="302" cy="163" r="2" />
      </g>
    </svg>
  );
}

const heroButton = "h-auto min-h-11 max-w-full gap-2 whitespace-normal text-center font-semibold";

export default function ServicesHero({ container }: { container: string }) {
  return (
    <section className={styles.hero} id="services-top" aria-labelledby="services-heading">
      <div className={`${container} ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>TECHNOLOGY BUILT AROUND YOUR BUSINESS</p>
          <h1 id="services-heading">Software Development &amp; <span>Digital Services</span></h1>
          <div className={styles.description}>
            <p>FinalTry Innovations provides custom software development, responsive web development, Flutter mobile applications, e-commerce solutions, UI/UX and brand design, and SEO services tailored to your business needs.</p>
            <p>From planning and design to development and ongoing improvements, we help businesses turn their requirements into practical, reliable digital solutions.</p>
          </div>
          <div className={styles.actions}>
            <Link href="#service-index" className={buttonVariants({ className: `${heroButton} text-slate-950` })}>
              Explore Our Services <ArrowDown size={16} className="shrink-0" aria-hidden="true" />
            </Link>
            <Link href={contactPath} className={buttonVariants({ variant: "outline", className: heroButton })}>
              Discuss Your Project <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={styles.artwork}><ServicesEcosystem /></div>
      </div>
    </section>
  );
}
