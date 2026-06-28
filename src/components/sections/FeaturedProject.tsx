"use client";

import { useRef, MouseEvent } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiCheck } from "react-icons/fi";
import { PROJECT } from "@/lib/data";
import Reveal, { SectionHeading } from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

function DashboardMock() {
  const bars = [55, 80, 40, 95, 65, 78, 50];
  return (
    <div className="flex h-full w-full flex-col gap-2 rounded-md bg-gradient-to-br from-[#070b1c] to-[#0c1230] p-3">
      <div className="flex items-center justify-between">
        <div className="h-2 w-16 rounded-full bg-cyan/70" />
        <div className="flex gap-1">
          <div className="h-2 w-2 rounded-full bg-purple/70" />
          <div className="h-2 w-2 rounded-full bg-electric/70" />
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {/* line chart */}
        <div className="col-span-2 flex items-end gap-1 rounded bg-white/5 p-2">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-electric to-cyan"
              initial={{ height: "10%" }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.07, ease: "easeOut" }}
            />
          ))}
        </div>
        {/* donut */}
        <div className="flex items-center justify-center rounded bg-white/5 p-2">
          <div
            className="h-12 w-12 rounded-full"
            style={{
              background:
                "conic-gradient(var(--cyan) 0 45%, var(--purple) 45% 75%, var(--electric) 75% 100%)",
              mask: "radial-gradient(circle 7px at center, transparent 98%, #000 100%)",
              WebkitMask:
                "radial-gradient(circle 7px at center, transparent 98%, #000 100%)",
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["$1.2M", "98.4%", "+24%"].map((t) => (
          <div key={t} className="rounded bg-white/5 px-2 py-1.5 text-[9px] text-cyan">
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FeaturedProject() {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateX(${(-py * 12).toFixed(2)}deg) rotateY(${(px * 16).toFixed(2)}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  return (
    <section id="project" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="// 004 — Featured Build" title="Flagship Project" />

      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* 3D laptop */}
        <div
          className="flex items-center justify-center"
          style={{ perspective: 1200 }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <div
            ref={ref}
            className="relative w-full max-w-md transition-transform duration-300 ease-out will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* screen */}
            <div className="relative rounded-xl border border-white/10 bg-[#05070f] p-3 shadow-[0_30px_80px_-20px_rgba(47,107,255,0.5)]">
              <div className="aspect-video overflow-hidden rounded-lg">
                <DashboardMock />
              </div>
              <div className="absolute left-1/2 top-1.5 h-1 w-10 -translate-x-1/2 rounded-full bg-white/15" />
            </div>
            {/* base */}
            <div className="mx-auto h-2 w-[112%] -translate-x-[5%] rounded-b-xl bg-gradient-to-b from-[#1a2238] to-[#0a0e1c]" />
            <div className="mx-auto h-1 w-[60%] rounded-b-lg bg-[#0a0e1c]" />
            {/* floating chips */}
            <motion.div
              className="absolute -right-4 top-6 rounded-lg glass px-3 py-1.5 text-[10px] text-cyan"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              NL → SQL
            </motion.div>
            <motion.div
              className="absolute -left-5 bottom-10 rounded-lg glass px-3 py-1.5 text-[10px] text-purple"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              Groq LLM
            </motion.div>
          </div>
        </div>

        {/* details */}
        <div>
          <Reveal>
            <h3 className="text-3xl font-semibold">{PROJECT.title}</h3>
            <p className="mt-1 font-mono text-sm tracking-widest text-cyan">
              {PROJECT.subtitle}
            </p>
            <p className="mt-5 text-muted">{PROJECT.description}</p>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PROJECT.features.map((f, i) => (
              <Reveal key={f} delay={i * 0.05}>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <FiCheck className="shrink-0 text-cyan" /> {f}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-7 flex flex-wrap gap-2">
              {PROJECT.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full glass px-3 py-1 font-mono text-[11px] text-foreground/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
