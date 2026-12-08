export type DevelopmentStageId = "planning" | "analysis" | "design" | "development" | "testing" | "deployment";

interface DevelopmentStep {
  id: DevelopmentStageId;
  title: string;
  description: string;
  workflow: {
    title?: string;
    description: string;
    activities: readonly string[];
  };
}

export const sdlcSteps: readonly DevelopmentStep[] = [
  {
    id: "planning",
    title: "Planning",
    description: "Define the project scope, business goals, and delivery milestones.",
    workflow: {
      description: "Define the project scope, business objectives, delivery milestones, and expected outcomes.",
      activities: ["Project Discovery", "Business Goals", "Project Roadmap", "Delivery Planning"],
    },
  },
  {
    id: "analysis",
    title: "Analysis",
    description: "Review user needs, business workflows, and technical requirements.",
    workflow: {
      description: "Understand user needs, business workflows, functional requirements, and technical feasibility.",
      activities: ["Requirements Analysis", "User Research", "Business Workflow", "Technical Feasibility"],
    },
  },
  {
    id: "design",
    title: "Design",
    description: "Design the interface and plan the architecture before development.",
    workflow: {
      title: "UI/UX Design",
      description: "Create intuitive user experiences, responsive interface designs, interactive prototypes, and suitable software architecture.",
      activities: ["Wireframing", "UI/UX Design", "Prototyping", "System Architecture"],
    },
  },
  {
    id: "development",
    title: "Implementation",
    description: "Build the application and integrate its features, APIs, and data.",
    workflow: {
      title: "Development",
      description: "Build the application, implement core features, integrate APIs and databases, and connect frontend and backend services.",
      activities: ["Frontend Development", "Backend Development", "API Integration", "Database Integration"],
    },
  },
  {
    id: "testing",
    title: "Testing",
    description: "Test key workflows, check performance, and fix issues before release.",
    workflow: {
      title: "Testing & QA",
      description: "Validate functionality, usability, performance, security, and software quality before the final release.",
      activities: ["Functional Testing", "Responsive Testing", "Performance Testing", "Bug Fixing"],
    },
  },
  {
    id: "deployment",
    title: "Deployment",
    description: "Prepare the production environment and deploy the application.",
    workflow: {
      description: "Prepare the production environment, deploy the completed software, verify the launch, and ensure a smooth project handover.",
      activities: ["Production Configuration", "Application Deployment", "Launch Verification", "Project Handover"],
    },
  },
];
