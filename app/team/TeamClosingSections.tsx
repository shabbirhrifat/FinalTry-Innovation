import { ArrowRight, CalendarDays, CodeXml, Compass, Target, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import TeamEntrance from "@/components/TeamEntrance";
import { buttonVariants } from "@/components/ui/button";
import { company, contactPath, projectsPath } from "@/lib/site";
import { teamMembers } from "@/lib/team";
import { cn } from "@/lib/utils";
import styles from "./team-closing.module.css";

const expertise = [
  {
    title: "Product & Strategy",
    member: teamMembers[0],
    description: "Shapes product ideas, defines project roadmaps, establishes product direction, and contributes to Flutter mobile application development.",
    focus: ["Ideas and Innovation", "Product Planning", "Mobile Development", "Business Strategy"],
    icon: Target,
    node: { x: 250, y: 65, labelY: -10, label: ["Product &", "Strategy"], line: "M250 137V104" },
  },
  {
    title: "Technology & Engineering",
    member: teamMembers[1],
    description: "Transforms product requirements into practical technical solutions through software architecture, frontend development, backend engineering, and web application development.",
    focus: ["Technical Architecture", "Frontend Development", "Backend Development", "Software Engineering"],
    icon: CodeXml,
    node: { x: 94, y: 318, labelY: 375, label: ["Technology &", "Engineering"], line: "M188 251 127 294" },
  },
  {
    title: "Operations & Growth",
    member: teamMembers[2],
    description: "Supports business execution, digital marketing, content management, and the growth of digital platforms, helping connect technology with business and audience needs.",
    focus: ["Business Operations", "Digital Marketing", "Content Management", "Platform Growth"],
    icon: TrendingUp,
    node: { x: 406, y: 318, labelY: 375, label: ["Operations &", "Growth"], line: "M312 251 373 294" },
  },
];

const identity = [
  { value: String(teamMembers.length).padStart(2, "0"), label: "Leadership Roles", icon: Users },
  { value: company.founded, label: "Established", icon: CalendarDays },
  { value: "01", label: "Shared Vision", icon: Compass },
];

function CollaborationDiagram() {
  return (
    <svg className={styles.diagram} viewBox="0 -28 500 426" aria-hidden="true" focusable="false">
      <path className={styles.guide} d="M250 65 406 318H94Z" />
      <g className={styles.hub}>
        <circle className={styles.hubOrbit} cx="250" cy="212" r="75" />
        <circle className={styles.hubSurface} cx="250" cy="212" r="65" />
        <path className={styles.gold} d="M250 168l5 5-5 5-5-5Z" />
        <text className={styles.hubLabel} x="250" y="211">
          <tspan x="250">ONE TEAM.</tspan>
          <tspan x="250" dy="22">ONE VISION.</tspan>
        </text>
        <path className={styles.gold} d="M232 251h36" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </g>
      {expertise.map(({ title, icon: Icon, node: { x, y, labelY, label, line } }) => (
        <g className={styles.branch} key={title}>
          <path className={styles.connector} d={line} pathLength="1" />
          <g className={styles.node}>
            <circle className={styles.nodeSurface} cx={x} cy={y} r="39" />
            <Icon x={x - 15} y={y - 15} size={30} strokeWidth={1.65} />
            <circle className={styles.gold} cx={x + 27} cy={y - 27} r="3.5" />
            <text className={styles.nodeLabel} x={x} y={labelY}>
              <tspan x={x}>{label[0]}</tspan>
              <tspan x={x} dy="17">{label[1]}</tspan>
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

function TeamCollaboration() {
  return (
    <section className={styles.collaboration} aria-labelledby="team-collaboration-heading" data-team-reveal>
      <SectionHeader
        className={styles.sectionHeader}
        eyebrow="COMPLEMENTARY EXPERTISE"
        id="team-collaboration-heading"
        title="How We Work Together"
        highlight="Work Together"
        description="Different responsibilities. A shared commitment. Our team combines product thinking, software engineering, and business operations to turn ideas into useful digital solutions."
      />
      <div className={styles.editorial}>
        <CollaborationDiagram />
        <div className={styles.expertise}>
          {expertise.map(({ title, member, description, focus }) => (
            <article className={styles.area} key={title}>
              <h3>{title}</h3>
              <p className={styles.byline}>
                <strong>{member.name}</strong> <span>{member.designation}</span>
              </p>
              <p>{description}</p>
              <ul className={styles.focus} role="list" aria-label="Focus areas">
                {focus.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
      <div className={styles.statement}>
        <p className={styles.statementTitle}>One Team. One Shared Purpose.</p>
        <p>Together, we combine product thinking, technical expertise, and business execution to build useful and sustainable digital solutions.</p>
      </div>
    </section>
  );
}

function TeamIdentity() {
  return (
    <section className={styles.identity} aria-labelledby="team-identity-heading" data-team-reveal>
      <h2 id="team-identity-heading" className="sr-only">Team Identity</h2>
      <dl>
        {identity.map(({ value, label, icon: Icon }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><Icon size={18} aria-hidden="true" /> {value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function TeamCTA() {
  const button = "group h-auto min-h-11 max-w-full gap-2 whitespace-normal py-2 font-semibold";
  const arrow = "shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5";

  return (
    <section className={styles.cta} aria-labelledby="team-cta-heading" data-team-reveal>
      <SectionHeader
        className={styles.ctaHeader}
        eyebrow="LET'S COLLABORATE"
        id="team-cta-heading"
        title="Great Ideas Begin with Great Collaboration."
        highlight="Great Collaboration."
        description="Have an idea or a business challenge? Let's work together to create the right digital solution."
        variant="cta"
      />
      <div className={styles.actions}>
        <Link href={contactPath} className={buttonVariants({ className: cn(button, "text-slate-950") })}>
          Work With Our Team <ArrowRight className={arrow} size={16} aria-hidden="true" />
        </Link>
        <Link href={projectsPath} className={buttonVariants({ variant: "outline", className: cn(button, "border-primary/60 text-teal-800 dark:text-primary") })}>
          Explore Our Projects <ArrowRight className={arrow} size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function TeamClosingSections() {
  return (
    <div className={styles.closing}>
      <TeamEntrance>
        <TeamCollaboration />
        <TeamIdentity />
        <TeamCTA />
      </TeamEntrance>
    </div>
  );
}
