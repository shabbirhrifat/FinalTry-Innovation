import { teamMembers } from "@/lib/team";
import SectionHeader from "./SectionHeader";
import TeamEntrance from "./TeamEntrance";
import TeamMemberCard from "./TeamMemberCard";
import styles from "./TeamSection.module.css";

const headingId = "team-heading";

export default function TeamSection() {
  return (
    <section
      id="ourTeam"
      aria-labelledby={headingId}
      className="mx-auto max-w-6xl scroll-mt-6 px-4 2xl:max-w-7xl"
    >
      <TeamEntrance>
        <div data-team-reveal="heading" className={styles.heading}>
          <SectionHeader
            eyebrow="MEET OUR PEOPLE"
            id={headingId}
            title="Our Leadership Team"
            highlight="Leadership Team"
            description="A team united by complementary expertise, shared responsibility, and a commitment to building meaningful digital products and practical technology solutions."
          />
        </div>
        <ul className={styles.grid} role="list" data-team-reveal="group">
          {teamMembers.map((member) => (
            <li key={member.name} data-team-reveal="card">
              <TeamMemberCard member={member} />
            </li>
          ))}
        </ul>
      </TeamEntrance>
    </section>
  );
}
