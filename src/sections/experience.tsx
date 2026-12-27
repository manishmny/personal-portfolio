import { SectionHeading } from "@/components/shared/section-heading";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { Reveal } from "@/components/shared/reveal";

export function Experience() {
  return (
    <section
      className="section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <Reveal>
        <SectionHeading
          id="experience-title"
          eyebrow="02 / Professional experience"
          title="Progression through real products."
          description="Enterprise SaaS development, client applications, and ongoing production maintenance."
        />
      </Reveal>
      <Reveal>
        <ExperienceTimeline />
      </Reveal>
    </section>
  );
}
