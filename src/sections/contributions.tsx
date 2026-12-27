import {
  Braces,
  Database,
  GitPullRequest,
  LockKeyhole,
  Radio,
  Server,
  ArrowUpRight,
} from "lucide-react";
import { contributions } from "@/content/contributions";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Stagger, StaggerItem } from "@/components/shared/stagger";
import { Card } from "@/components/ui/card";

const icons = [Braces, Server, Database, LockKeyhole, Radio, GitPullRequest];
export function Contributions() {
  return (
    <section
      className="section contributions-section"
      id="contributions"
      aria-labelledby="contributions-title"
    >
      <Reveal>
        <SectionHeading
          id="contributions-title"
          eyebrow="03 / Engineering contributions"
          title="Across the stack. Grounded in the work."
          description="Practical contributions from real projects, from the interface to the systems behind it."
        />
      </Reveal>
      <Stagger className="contribution-grid">
        {contributions.map((item, index) => {
          const Icon = icons[index];
          return (
            <StaggerItem key={item.id}>
              <Card asChild>
                <article className="contribution">
                  <div className="contribution-top">
                    <Icon size={23} aria-hidden="true" />
                    <span className="mono">0{index + 1}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul className="body-list">
                    {item.evidence.map((evidence) => (
                      <li key={evidence}>{evidence}</li>
                    ))}
                  </ul>
                  <a className="contribution-context" href="#projects">
                    {item.projects.join(" / ")}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </article>
              </Card>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
