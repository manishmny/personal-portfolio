import { useEffect, useRef } from "react";
import { ArrowDown, LockKeyhole, X } from "lucide-react";
import type { Project } from "@/types/project";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export function ProjectDetailsDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const triggerRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (project && document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
  }, [project]);

  return (
    <Dialog
      open={!!project}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          triggerRef.current?.focus({ preventScroll: true });
        }}
      >
        {project && (
          <>
            <div className="project-dialog-toolbar">
              <span className="eyebrow">Project details / {project.title}</span>
              <DialogClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close project details"
                >
                  <X size={22} />
                </Button>
              </DialogClose>
            </div>
            <ScrollArea className="project-dialog-scroll">
              <div className="project-dialog-content">
                <header className="project-dialog-header">
                  <p className="eyebrow">{project.category}</p>
                  <DialogTitle asChild>
                    <h2 id="project-dialog-title">
                      {project.title}
                      <span className="accent">.</span>
                    </h2>
                  </DialogTitle>
                  <p className="case-subtitle">{project.subtitle}</p>
                  <Badge className="status-pill" variant="status">
                    <span />
                    {project.status}
                  </Badge>
                  <p className="role-label">
                    {project.role} · {project.company}
                  </p>
                </header>
                <Separator />

                <section className="dialog-section">
                  <h3>Overview &amp; business context</h3>
                  <p>{project.overview}</p>
                  <p>{project.problem}</p>
                </section>

                <section className="dialog-section">
                  <h3>My contribution</h3>
                  <ul className="body-list">
                    {project.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section className="dialog-section">
                  <h3>Core features</h3>
                  <ul className="feature-grid">
                    {project.features.map((item) => (
                      <li key={item}>
                        <span className="accent" aria-hidden="true">
                          ↗
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                {project.architecture && (
                  <section className="dialog-section">
                    <h3>High-level architecture</h3>
                    <p>A simplified, public-safe view of the system.</p>
                    <ol
                      className="architecture-flow"
                      aria-label={`${project.title} architecture`}
                    >
                      {project.architecture.map((node, index, nodes) => (
                        <li key={node.label}>
                          <span className="architecture-step">
                            0{index + 1}
                          </span>
                          <div>
                            <h4>{node.label}</h4>
                            <p>{node.detail}</p>
                          </div>
                          {index < nodes.length - 1 && (
                            <ArrowDown
                              size={16}
                              className="architecture-arrow"
                              aria-hidden="true"
                            />
                          )}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {project.challenges && (
                  <section className="dialog-section">
                    <h3>Engineering decisions</h3>
                    <div className="challenge-list">
                      {project.challenges.map((challenge) => (
                        <article key={challenge.title}>
                          <h4>{challenge.title}</h4>
                          <p>{challenge.solution}</p>
                        </article>
                      ))}
                    </div>
                  </section>
                )}

                {project.metrics && (
                  <section className="dialog-section">
                    <h3>Verified project scope</h3>
                    <div className="case-metrics">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                    <p className="section-footnote">
                      These figures describe project implementation scope. They
                      are not traffic, revenue, performance benchmarks, or
                      claims of exclusive individual ownership.
                    </p>
                  </section>
                )}

                <section className="dialog-section">
                  <h3>Technical stack</h3>
                  <ul className="tag-list">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </section>

                {project.confidentialityNotice && (
                  <div className="confidentiality-note">
                    <LockKeyhole size={20} aria-hidden="true" />
                    <p>{project.confidentialityNotice}</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
