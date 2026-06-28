"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDownRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { PROFILE, SOCIALS } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";
import { wordReveal } from "@/lib/motion";

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const names = PROFILE.name.split(" ");

  useEffect(() => {
    const t = setInterval(
      () => setRoleIdx((i) => (i + 1) % PROFILE.roles.length),
      2600
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >

      <h1
        className="text-[14vw] leading-[0.85] font-semibold tracking-tight sm:text-[11vw] lg:text-[9rem]"
        style={{ perspective: 800 }}
      >
        {names.map((n, i) => (
          <motion.span
            key={n}
            custom={i}
            variants={wordReveal}
            initial="hidden"
            animate="show"
            className="block text-gradient"
          >
            {n}
          </motion.span>
        ))}
      </h1>

      <div className="mt-8 flex h-8 items-center justify-center overflow-hidden font-mono text-sm tracking-[0.3em] text-cyan/90 uppercase sm:text-base">
        <motion.div
          key={roleIdx}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {PROFILE.roles[roleIdx]}
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-6 max-w-xl text-balance text-muted"
      >
        Turning raw data into governed insight & AI-powered decision systems from BI dashboards to LLM analytics platforms.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15, duration: 0.7 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <MagneticButton href="#project">
          View Work <FiArrowDownRight />
        </MagneticButton>
        <MagneticButton href={SOCIALS.github} variant="ghost">
          <FiGithub /> GitHub
        </MagneticButton>
        <MagneticButton href={SOCIALS.linkedin} variant="ghost">
          <FiLinkedin /> LinkedIn
        </MagneticButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] text-muted">
          SCROLL
          <span className="h-10 w-px overflow-hidden bg-white/15">
            <motion.span
              className="block h-4 w-px bg-cyan"
              animate={{ y: [-16, 40] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
