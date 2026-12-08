type SocialPlatform = "Facebook" | "LinkedIn" | "GitHub" | "Portfolio";

export type TeamMember = {
  name: string;
  designation: string;
  professionalTitle: string;
  bio: string;
  expertise: readonly string[];
  portrait: {
    src: string;
    alt: string;
    position: string;
  };
  socials?: readonly { platform: SocialPlatform; href: string }[];
};

export const teamMembers: readonly TeamMember[] = [
  {
    name: "MD. SAYMON",
    designation: "Founder & CEO",
    professionalTitle: "Mobile Application Developer",
    bio: "Leads product innovation, business strategy, project planning, and mobile application development at FinalTry Innovations, transforming ideas into practical digital products.",
    expertise: [
      "Flutter Development",
      "Product Strategy",
      "Project Planning",
      "Business Innovation",
    ],
    portrait: {
      src: "/assets/images/team/FinalTry_Team_Portrait_01.png",
      alt: "MD. SAYMON, Founder and CEO of FinalTry Innovations.",
      position: "50% 35%",
    },
  },
  {
    name: "SHABBIR HOSSEN RIFAT",
    designation: "Co-Founder & CTO",
    professionalTitle: "Full-Stack Software Developer",
    bio: "Leads technical architecture, frontend and backend development, and the engineering of scalable web applications and business software solutions at FinalTry Innovations.",
    expertise: [
      "Full-Stack Development",
      "Web Applications",
      "Backend Engineering",
      "Software Architecture",
    ],
    portrait: {
      src: "/assets/images/team/FinalTry_Team_Portrait_02.png",
      alt: "SHABBIR HOSSEN RIFAT, Co-Founder and CTO of FinalTry Innovations.",
      position: "50% 30%",
    },
  },
  {
    name: "MD. AL AMIN",
    designation: "Head of Operations",
    professionalTitle: "Digital Marketing & Operations Specialist",
    bio: "Oversees business operations, digital marketing, content management, and digital platform growth at FinalTry Innovations, connecting technology with business objectives through effective execution and audience engagement.",
    expertise: [
      "Business Operations",
      "Digital Marketing",
      "Content Management",
      "Growth Strategy",
    ],
    portrait: {
      src: "/assets/images/team/FinalTry_Team_Portrait_03.png",
      alt: "MD. AL AMIN, Head of Operations at FinalTry Innovations.",
      position: "50% 38%",
    },
  },
];
