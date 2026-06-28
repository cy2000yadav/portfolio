"use client";

import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import { EXPERIENCE } from "@/lib/data";
import Reveal, { SectionHeading } from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-5xl px-6 py-28">
      <SectionHeading
        eyebrow="// 003 — Trajectory"
        title="Experience Timeline"
        subtitle="A path through spatial intelligence into AI-driven business analytics."
      />

      <div className="relative">
        {/* center / left spine */}
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan/0 via-electric/60 to-purple/0 md:left-1/2" />

        <div className="flex flex-col gap-14">
          {EXPERIENCE.map((exp, i) => (
            <div
              key={exp.company}
              className={`relative md:flex ${
                i % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              {/* node */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "backOut" }}
                className="absolute left-4 top-2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-cyan glow-cyan md:left-1/2"
              />

              <Reveal
                delay={0.05}
                className={`ml-12 md:ml-0 md:w-[46%] ${
                  i % 2 === 0 ? "" : "md:ml-auto"
                }`}
              >
                <div className="glass holo-border group rounded-2xl p-6 transition-transform duration-500 hover:-translate-y-1">
                  <span className="font-mono text-[11px] tracking-widest text-cyan">
                    {exp.period}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold">{exp.role}</h3>
                  <div className="mt-1 flex items-center gap-3 text-sm text-muted">
                    <span className="text-foreground">{exp.company}</span>
                    <span className="flex items-center gap-1">
                      <FiMapPin className="text-xs" /> {exp.location}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {exp.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-2 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-purple" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
