import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Reveal } from "@/components/shared/reveal";

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <Reveal>
        <SectionHeading
          id="projects-title"
          eyebrow="01 / Featured projects"
          title="The systems behind the experience."
          description="Healthcare and people operations platforms. A closer look at what I helped build, and the engineering decisions behind it."
        />
      </Reveal>
      <Reveal>
        <ProjectGrid />
      </Reveal>
      <Reveal>
        <p className="section-footnote">
          A high-level summary of project work and contribution. Visuals are
          illustrative.
        </p>
      </Reveal>
    </section>
  );
}
