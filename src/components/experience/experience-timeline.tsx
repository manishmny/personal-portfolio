import { ArrowDownRight, MapPin } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { experience } from "@/content/experience";
import { getProject } from "@/content/projects";
import { fadeUp } from "@/lib/motion";

export function ExperienceTimeline() {
  const reduced = useReducedMotion();
  return (
    <LazyMotion features={domAnimation}>
      <ol className="experience-list">
        {experience.map((job, index) => (
          <m.li
            key={job.company}
            className="experience-item"
            variants={fadeUp}
            initial={reduced ? false : "hidden"}
            whileInView={reduced ? undefined : "show"}
            viewport={{ once: false, amount: 0.15 }}
          >
            <div className="experience-date">
              <span className="timeline-dot" />
              <span>
                {job.start} — {job.end}
              </span>
              <span className="experience-number">0{index + 1}</span>
            </div>
            <div className="experience-content">
              <p className="eyebrow">{job.company}</p>
              <h3>{job.role}</h3>
              <p className="experience-location">
                <MapPin size={14} aria-hidden="true" />
                {job.location}
              </p>
              <p className="experience-focus">{job.focus}</p>
              <ul className="body-list">
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {job.projects.length > 0 && (
                <div className="experience-projects">
                  {job.projects.map((slug) => (
                    <a key={slug} href="#projects">
                      {getProject(slug)?.title}
                      <ArrowDownRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </m.li>
        ))}
      </ol>
    </LazyMotion>
  );
}
