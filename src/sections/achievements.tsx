import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { achievements } from "@/content/achievements";
import { fadeUp } from "@/lib/motion";

export function Achievements() {
  const reduced = useReducedMotion();
  return (
    <LazyMotion features={domAnimation}>
      <section
        className="achievement-grid"
        aria-label="Professional experience and project scope"
      >
        {achievements.map((item) => (
          <m.div
            key={item.label}
            className="achievement"
            variants={fadeUp}
            initial={reduced ? false : "hidden"}
            whileInView={reduced ? undefined : "show"}
            viewport={{ once: false, amount: 0.2 }}
          >
            <strong>
              {item.value}
              <span aria-hidden="true">↗</span>
            </strong>
            <h2>{item.label}</h2>
          </m.div>
        ))}
      </section>
    </LazyMotion>
  );
}
