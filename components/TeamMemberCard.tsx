import { BriefcaseBusiness, Code, Globe, MessageCircle } from "lucide-react";
import Image from "next/image";
import type { TeamMember } from "@/lib/team";
import styles from "./TeamSection.module.css";

const socialIcons = {
  Facebook: MessageCircle,
  GitHub: Code,
  LinkedIn: BriefcaseBusiness,
  Portfolio: Globe,
};

const portraitSizes = [
  "(min-width: 1536px) 366px",
  "(min-width: 1152px) 324px",
  "(min-width: 1024px) calc((100vw - 182px) / 3)",
  "(min-width: 768px) calc((100vw - 124px) / 2)",
  "(min-width: 525px) 152px",
  "(min-width: 380px) 29vw",
  "calc(100vw - 66px)",
].join(", ");

export default function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <article className={styles.card}>
      <div className={styles.portrait}>
        <Image
          src={member.portrait.src}
          alt={member.portrait.alt}
          fill
          loading="lazy"
          sizes={portraitSizes}
          style={{ objectPosition: member.portrait.position }}
        />
      </div>
      <header className={styles.identity}>
        <h3 className={styles.name}>{member.name}</h3>
        <p className={styles.designation}>{member.designation}</p>
        <p className={styles.profession}>{member.professionalTitle}</p>
      </header>
      <p className={styles.bio}>{member.bio}</p>
      <footer className={styles.details}>
        <ul aria-label="Core expertise" role="list" className={styles.expertise}>
          {member.expertise.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
        {member.socials && member.socials.length > 0 && (
          <ul aria-label="Social profiles" role="list" className={styles.socials}>
            {member.socials.map(({ platform, href }) => {
              const Icon = socialIcons[platform];

              return (
                <li key={platform}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on ${platform} (opens in a new tab)`}
                    className={styles.socialLink}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </footer>
    </article>
  );
}
