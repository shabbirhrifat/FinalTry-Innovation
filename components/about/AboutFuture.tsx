import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, GraduationCap, HeartPulse, MapPin, Smartphone } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import TeamEntrance from "@/components/TeamEntrance";
import { buttonVariants } from "@/components/ui/button";
import { priorities } from "@/lib/about";
import { contactPath, teamPath } from "@/lib/site";
import styles from "./AboutFuture.module.css";

const nodes = [
  { label: "Digital Products", x: 200, y: 40, Icon: Smartphone },
  { label: "Education", x: 325, y: 128, Icon: GraduationCap },
  { label: "Healthcare", x: 281, y: 270, Icon: HeartPulse },
  { label: "Business", x: 119, y: 270, Icon: BriefcaseBusiness },
  { label: "Local Innovation", x: 75, y: 128, Icon: MapPin },
];

function VisionInfographic() {
  return (
    <svg className={styles.diagram} viewBox="0 0 400 324" aria-hidden="true" focusable="false">
      <circle cx="200" cy="159" r="102" className={styles.orbit} />
      <g className={styles.connections}>
        {nodes.map(({ label, x, y }) => <path key={label} d={`M200 159L${x} ${y}`} pathLength="1" />)}
      </g>
      <g className={styles.center}>
        <circle cx="200" cy="159" r="59" />
        <path d="m189 143 11-6 11 6-11 6zm0 0v12l11 6 11-6v-12m-11 6v12" />
        <text x="200" y="181">Smarter</text>
        <text x="200" y="198">Bangladesh</text>
      </g>
      {nodes.map(({ label, x, y, Icon }, i) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <g className={styles.node} style={{ "--node-delay": `${790 + i * 130}ms` } as CSSProperties}>
            <circle r="25" />
            <Icon x="-11" y="-11" width="22" height="22" strokeWidth={1.6} />
            <text y="43">{label}</text>
          </g>
        </g>
      ))}
      <circle cx="221" cy="104" r="2.5" className="fill-yellow-500" />
      <circle cx="178" cy="214" r="2.5" className="fill-yellow-500" />
    </svg>
  );
}

export function FutureVision({ container }: { container: string }) {
  return (
    <section className={container} aria-labelledby="future-heading">
      <TeamEntrance>
        <div className={styles.reveal} data-team-reveal>
          <SectionHeader
            id="future-heading"
            eyebrow="LOOKING AHEAD"
            title="Building a Better Tomorrow for Bangladesh"
            highlight="Bangladesh"
            description="Our long-term vision is to build a sustainable, product-driven technology company rooted in Bangladesh, developing useful digital products while helping businesses and organizations solve real-world challenges through technology."
            className={styles.heading}
          />
          <div className={styles.vision}>
            <VisionInfographic />
            <ol className={styles.goals}>
              {priorities.map(({ title, description }, i) => (
                <li key={title} style={{ "--goal-delay": `${860 + i * 130}ms` } as CSSProperties}>
                  <span aria-hidden="true" className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </TeamEntrance>
      <p className={styles.closing}>Above all, our goal is to serve the people of Bangladesh through useful, accessible, and sustainable technology.</p>
    </section>
  );
}

export function AboutClosingCTA({ container }: { container: string }) {
  return (
    <section className={container} aria-labelledby="about-cta">
      <TeamEntrance>
        <div className={styles.banner} data-team-reveal>
          <h2 id="about-cta">Let&apos;s Build Something Meaningful Together.</h2>
          <p>Whether you are planning a new digital product, need a business website, or want to improve existing software, we would love to discuss your ideas. Get to know the people behind FinalTry Innovations and explore what we can build together.</p>
          <div className={styles.actions}>
            <Link href={contactPath} className={buttonVariants({ className: "gap-2 font-semibold text-slate-950" })}>
              Discuss Your Project <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={teamPath} className={buttonVariants({ variant: "outline", className: "gap-2 font-semibold" })}>
              Meet Our Team <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </TeamEntrance>
    </section>
  );
}
