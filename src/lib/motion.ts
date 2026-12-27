import type { Variants } from "motion/react";

export const fadeUp: Variants = {
  hidden: { opacity: 1, y: 28, scale: 0.992 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
  },
};
