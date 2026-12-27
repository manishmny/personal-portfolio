import { useState } from "react";
import { projects } from "@/content/projects";
import type { Project } from "@/types/project";
import { ProjectCard } from "./project-card";
import { ProjectDetailsDialog } from "./project-details-dialog";
import { Stagger, StaggerItem } from "@/components/shared/stagger";

export function ProjectGrid() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <>
      <Stagger className="project-grid">
        {projects.map((project, index) => (
          <StaggerItem key={project.id}>
            <ProjectCard project={project} index={index} onView={setSelected} />
          </StaggerItem>
        ))}
      </Stagger>
      <ProjectDetailsDialog
        project={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
