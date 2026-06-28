"use client";

import { motion } from "framer-motion";
import { FiBarChart2, FiCpu, FiDatabase, FiTrendingUp } from "react-icons/fi";
import { PROFILE } from "@/lib/data";
import Reveal, { SectionHeading } from "@/components/ui/Reveal";

const HIGHLIGHTS = [
  { icon: FiBarChart2, k: "2.6+", v: "Years in BI & Analytics" },
  { icon: FiDatabase, k: "11+", v: "Dashboards shipped" },
  { icon: FiCpu, k: "AI", v: "LLM & RAG systems" },
  { icon: FiTrendingUp, k: "Gov + Ent", v: "Client solutions" },
];

export default function About() {
  // split summary into words for a staggered reveal
  const words = PROFILE.summary.split(" ");

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="// 001 — Identity" title="About the Analyst" />

      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <p className="text-balance text-xl leading-relaxed sm:text-2xl">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0.12 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: 0.4, delay: i * 0.012 }}
              className={
                /Power BI|SQL|Python|Tableau|AI|LLM|analytics|dashboards/i.test(w)
                  ? "text-gradient font-medium"
                  : ""
              }
            >
              {w}{" "}
            </motion.span>
          ))}
        </p>

        <div className="grid grid-cols-2 gap-4">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.v} delay={i * 0.08}>
              <div className="glass holo-border float-slow flex h-full flex-col gap-3 rounded-2xl p-5">
                <h.icon className="text-2xl text-cyan" />
                <div className="text-2xl font-semibold">{h.k}</div>
                <div className="text-xs text-muted">{h.v}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
