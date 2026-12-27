import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({
  children,
  className,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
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
            transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        initial={reduced ? false : "hidden"}
        whileInView={reduced ? undefined : "show"}
        viewport={{ once: false, amount: 0.15 }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
