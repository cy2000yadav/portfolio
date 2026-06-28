"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { FiUsers, FiYoutube, FiStar } from "react-icons/fi";
import { COMMUNITY } from "@/lib/data";
import Reveal, { SectionHeading } from "@/components/ui/Reveal";

function Counter({ to, suffix }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1800;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

const ICONS = [FiUsers, FiYoutube];

export default function Community() {
  return (
    <section id="community" className="relative mx-auto max-w-5xl px-6 py-28">
      <SectionHeading eyebrow="// 006 — Impact" title="Community & Reach" />

      <Reveal>
        <div className="relative overflow-hidden rounded-3xl glass holo-border p-10 text-center">
          <div className="aurora opacity-30" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs text-cyan">
              <FiStar /> {COMMUNITY.role} · {COMMUNITY.org}
            </div>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {COMMUNITY.stats.map((s, i) => {
                const Icon = ICONS[i] ?? FiUsers;
                return (
                  <div key={s.label} className="flex flex-col items-center">
                    <Icon className="mb-3 text-2xl text-purple" />
                    <div className="text-5xl font-semibold text-gradient sm:text-6xl">
                      <Counter to={s.value} suffix={s.suffix} />
                    </div>
                    <div className="mt-2 text-sm text-muted">{s.label}</div>
                  </div>
                );
              })}
            </div>

            <p className="mx-auto mt-10 max-w-lg text-balance text-muted">
              Building one of the fastest-growing data & tech communities — mentoring
              learners and sharing knowledge that compounds across thousands.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
