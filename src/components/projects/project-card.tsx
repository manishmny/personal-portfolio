import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ProjectVisual } from "./project-visual";
export function ProjectCard({
  project,
  index,
  onView,
}: {
  project: Project;
  index: number;
  onView: (project: Project) => void;
}) {
  return (
    <Card asChild>
      <article
        className={`project-card ${project.slug === "nile" ? "project-flagship" : "project-supporting"}`}
      >
        <ProjectVisual slug={project.slug} />
        <div className="project-card-body">
          <div className="project-meta">
            <span className="eyebrow">
              0{index + 1} / {project.category}
            </span>
            <Badge className="status-pill" variant="status">
              <span />
              {project.slug === "nile" ? "In development" : "Production"}
            </Badge>
          </div>
          <h3>{project.title}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
          <p className="project-description">{project.shortDescription}</p>
          <p className="role-label">{project.role}</p>
          <ul
            className="tag-list"
            aria-label={`${project.title} key technologies`}
          >
            {project.technologies.slice(0, 4).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {project.metrics && (
            <dl className="project-card-metrics">
              {project.metrics
                .slice(0, project.slug === "nile" ? 3 : 2)
                .map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
            </dl>
          )}
          <button
            className="text-link case-link"
            type="button"
            aria-haspopup="dialog"
            onClick={() => onView(project)}
          >
            View {project.title} details
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
      </article>
    </Card>
  );
}
