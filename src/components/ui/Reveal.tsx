"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
};

/** Scroll-triggered reveal wrapper used across all sections. */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  once = true,
}: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Section heading with eyebrow + gradient title, reused everywhere. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-14 flex flex-col items-center text-center">
      <Reveal>
        <span className="font-mono text-[11px] tracking-[0.4em] text-cyan/80 uppercase">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p className="mt-4 max-w-xl text-balance text-muted">{subtitle}</p>
        </Reveal>
      )}
      <Reveal delay={0.2}>
        <div className="mt-7 h-px w-24 bg-gradient-to-r from-transparent via-cyan to-transparent" />
      </Reveal>
    </div>
  );
}
