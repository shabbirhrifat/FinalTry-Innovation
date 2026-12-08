import Container from "./Container";
import SectionHeader from "./SectionHeader";
import DevelopmentWorkflow from "./process/DevelopmentWorkflow";

export default function OurProcess() {
  return (
    <section
      id="workProcess"
      aria-labelledby="process-heading"
      className="overflow-x-clip bg-gray-100 dark:bg-[#020817]"
    >
      <Container className="mx-auto px-4">
        <SectionHeader
          id="process-heading"
          eyebrow="HOW WE WORK"
          title="Our Development Process"
          highlight="Development Process"
          description="From the first idea to the final launch, our structured software development process helps us build reliable, scalable, and user-focused digital solutions."
          className="mb-8"
        />
        <DevelopmentWorkflow />
      </Container>
    </section>
  );
}
