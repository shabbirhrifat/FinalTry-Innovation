import { ArrowDown, ArrowRight, CodeXml, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { contactPath } from "@/lib/site";
import styles from "./ProjectsHero.module.css";

function PortfolioIllustration() {
  return (
    <svg className={styles.diagram} viewBox="0 0 520 342" aria-hidden="true" focusable="false">
      <rect className={styles.guide} x="22" y="20" width="476" height="301" rx="32" />
      <g className={styles.connectors}>
        <path d="M419 83v20h-39M106 284v19h58" pathLength="1" />
        <circle cx="419" cy="94" r="3" />
        <circle cx="129" cy="303" r="3" />
      </g>
      <g className={styles.laptop} data-portfolio-stage="laptop">
        <rect className={styles.surface} x="43" y="53" width="321" height="199" rx="14" />
        <rect className={styles.screen} x="54" y="65" width="299" height="174" rx="7" />
        <path className={styles.surface} d="M43 252h321l26 18c0 7-6 11-13 11H30c-8 0-13-4-13-11z" />
        <path className={styles.line} d="M17 270h373M179 259h48" />
      </g>
      <g className={styles.navigation} data-portfolio-stage="navigation">
        <path className={styles.line} d="M55 90h298" />
        <circle className={styles.gold} cx="69" cy="77" r="2.7" />
        <circle className={styles.accentFill} cx="79" cy="77" r="2.7" />
        <circle className={styles.accentFill} cx="89" cy="77" r="2.7" />
        <rect className={styles.control} x="118" y="72" width="140" height="10" rx="5" />
        <rect className={styles.accentFill} x="69" y="102" width="18" height="12" rx="3" />
        <path className={styles.line} d="M98 108h35m126 0h18m8 0h18m8 0h25" />
      </g>
      <g className={styles.website} data-portfolio-stage="website">
        <rect className={styles.tint} x="69" y="125" width="160" height="55" rx="8" />
        <path className={styles.line} d="M82 139h98m-98 10h78" />
        <rect className={styles.accentFill} x="82" y="160" width="52" height="8" rx="4" />
        <rect className={styles.control} x="241" y="125" width="95" height="55" rx="8" />
        <path className={styles.line} d="m255 167 18-13 13 5 22-19 14 7" />
        <circle className={styles.gold} cx="308" cy="140" r="3.5" />
      </g>
      <g className={styles.tiles} data-portfolio-stage="tiles">
        <rect className={styles.control} x="69" y="191" width="80" height="34" rx="6" />
        <rect className={styles.control} x="162" y="191" width="81" height="34" rx="6" />
        <rect className={styles.control} x="256" y="191" width="80" height="34" rx="6" />
        <path className={styles.line} d="M81 203h35m-35 9h52m41-9h35m-35 9h51m43-9h35m-35 9h51" />
      </g>
      <g className={styles.phone} data-portfolio-stage="phone">
        <rect className={styles.surface} x="354" y="114" width="105" height="176" rx="17" />
        <rect className={styles.screen} x="362" y="124" width="89" height="156" rx="12" />
        <path className={styles.line} d="M395 132h24" />
        <rect className={styles.tint} x="372" y="145" width="69" height="42" rx="8" />
        <path className={styles.line} d="M382 157h42m-42 10h31" />
        <rect className={styles.control} x="372" y="197" width="69" height="27" rx="6" />
        <rect className={styles.control} x="372" y="233" width="69" height="27" rx="6" />
        <path className={styles.line} d="M382 210h34m-34 36h34m-18 23h17" />
        <circle className={styles.gold} cx="430" cy="210" r="3" />
        <circle className={styles.accentFill} cx="430" cy="246" r="3" />
      </g>
      <g className={styles.software} data-portfolio-stage="software">
        <rect className={styles.surface} x="164" y="286" width="49" height="34" rx="9" />
        <CodeXml x="178" y="293" size={21} strokeWidth={1.7} />
      </g>
      <g className={styles.commerce} data-portfolio-stage="commerce">
        <rect className={styles.surface} x="399" y="38" width="45" height="45" rx="11" />
        <ShoppingBag x="411" y="49" size={21} strokeWidth={1.7} />
        <circle className={styles.gold} cx="443" cy="39" r="4.5" />
      </g>
    </svg>
  );
}

const action = "min-h-11 h-auto max-w-full gap-2 whitespace-normal text-center font-semibold";

export default function ProjectsHero() {
  return (
    <section className={styles.hero} aria-labelledby="projects-heading">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>OUR PORTFOLIO</p>
          <h1 id="projects-heading">Our Software &amp; <span>Web Projects</span></h1>
          <div className={styles.accent} aria-hidden="true" />
          <p className={styles.statement}>From Ideas to Real Digital Solutions.</p>
          <p className={styles.description}>
            Explore the websites, e-commerce platforms, Flutter mobile applications, and custom software products built by FinalTry Innovations in Bangladesh. Discover our work across different industries and business needs.
          </p>
          <div className={styles.actions}>
            <Link href="#ourProjects" className={buttonVariants({ className: `${action} text-slate-950` })}>
              Explore Our Projects <ArrowDown size={16} className="shrink-0" aria-hidden="true" />
            </Link>
            <Link href={contactPath} className={buttonVariants({ variant: "outline", className: `${action} border-primary/60` })}>
              Discuss Your Project <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={styles.artwork}><PortfolioIllustration /></div>
      </div>
    </section>
  );
}
