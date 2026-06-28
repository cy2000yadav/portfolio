"use client";

import dynamic from "next/dynamic";
import { SectionHeading } from "@/components/ui/Reveal";

const SkillSpheres = dynamic(() => import("@/components/three/SkillSpheres"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[560px] items-center justify-center text-sm text-muted">
      Loading skill matrix…
    </div>
  ),
});

const LEGEND = [
  { label: "Data & BI", color: "#2de2ff" },
  { label: "AI & ML", color: "#9b5cff" },
  { label: "Cloud & Dev", color: "#2f6bff" },
  { label: "Languages", color: "#5ef0c8" },
];

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="// 002 — Capability"
        title="Skill Constellation"
        subtitle="An interactive cloud of the tools I build with. Hover a node to expand it and inspect proficiency."
      />

      <div className="mb-6 flex flex-wrap items-center justify-center gap-5">
        {LEGEND.map((l) => (
          <span key={l.label} className="flex items-center gap-2 text-xs text-muted">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: l.color, boxShadow: `0 0 10px ${l.color}` }}
            />
            {l.label}
          </span>
        ))}
      </div>

      <SkillSpheres />
    </section>
  );
}
