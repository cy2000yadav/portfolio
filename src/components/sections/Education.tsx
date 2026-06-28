"use client";

import { motion } from "framer-motion";
import { FiBookOpen, FiUsers, FiShare2, FiTrendingUp } from "react-icons/fi";
import { EDUCATION, INTERESTS } from "@/lib/data";
import Reveal, { SectionHeading } from "@/components/ui/Reveal";

const INTEREST_ICONS: Record<string, typeof FiUsers> = {
  Mentoring: FiUsers,
  Networking: FiShare2,
  "Stock Market Analysis": FiTrendingUp,
};

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-5xl px-6 py-28">
      <SectionHeading eyebrow="// 007 — Foundations" title="Education & Interests" />

      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        {/* education timeline */}
        <div className="relative pl-8">
          <div className="absolute left-1.5 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-cyan via-purple to-transparent" />
          <div className="flex flex-col gap-10">
            {EDUCATION.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.1}>
                <div className="relative">
                  <span className="absolute -left-[1.65rem] top-1.5 h-3 w-3 rounded-full bg-cyan glow-cyan" />
                  <div className="flex items-center gap-3">
                    <FiBookOpen className="text-cyan" />
                    <span className="font-mono text-[11px] tracking-widest text-purple">
                      {e.year}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">
                    {e.degree}
                  </h3>
                  <p className="text-sm text-muted">
                    {e.school} · {e.place}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* interests */}
        <Reveal delay={0.1}>
          <div className="glass holo-border h-full rounded-2xl p-6">
            <h3 className="mb-5 text-sm font-mono tracking-widest text-cyan">
              INTERESTS
            </h3>
            <div className="flex flex-col gap-4">
              {INTERESTS.map((it, i) => {
                const Icon = INTEREST_ICONS[it] ?? FiUsers;
                return (
                  <motion.div
                    key={it}
                    className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3"
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Icon className="text-purple" />
                    <span className="text-sm">{it}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
