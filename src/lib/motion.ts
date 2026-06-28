import type { Variants } from "framer-motion";

/** Shared cubic-bezier easings typed as 4-tuples for Framer Motion. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: 40, rotateX: -40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: 0.4 + i * 0.12, duration: 0.8, ease: EASE_OUT },
  }),
};
