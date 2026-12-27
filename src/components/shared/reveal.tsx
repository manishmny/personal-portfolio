import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  amount = 0.12,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={className}
        variants={{
          hidden: { opacity: 1, y, scale: 0.992 },
          show: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1], delay },
          },
        }}
        initial={reduced ? false : "hidden"}
        whileInView={reduced ? undefined : "show"}
        viewport={{ once: false, amount }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
