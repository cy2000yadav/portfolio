"use client";

import { useRef, MouseEvent } from "react";
import { FiAward } from "react-icons/fi";
import { CERTS } from "@/lib/data";
import Reveal, { SectionHeading } from "@/components/ui/Reveal";

function CertCard({
  name,
  issuer,
  tag,
}: {
  name: string;
  issuer: string;
  tag?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${(-py * 10).toFixed(
      2
    )}deg) rotateY(${(px * 12).toFixed(2)}deg) translateZ(6px)`;
    el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform =
        "perspective(700px) rotateX(0) rotateY(0) translateZ(0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative h-full overflow-hidden rounded-2xl glass holo-border p-6 transition-transform duration-200 will-change-transform"
    >
      {/* holographic sheen following cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(45,226,255,0.18), transparent 60%)",
        }}
      />
      <div className="flex items-start justify-between">
        <FiAward className="text-2xl text-cyan" />
        {tag && (
          <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-purple">
            {tag}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-lg font-semibold leading-snug">{name}</h3>
      <p className="mt-1 text-sm text-muted">{issuer}</p>
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certs" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="// 005 — Validation"
        title="Certifications & Badges"
        subtitle="Collectible proof-of-skill across Microsoft, Google Cloud and AWS."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.07}>
            <CertCard {...c} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
