"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { PROFILE } from "@/lib/data";
import { EASE_OUT } from "@/lib/motion";

const ProfileHologram = dynamic(
  () => import("@/components/three/ProfileHologram"),
  { ssr: false }
);

export default function Profile() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center px-6 py-24">
      <div className="relative aspect-square w-[min(86vw,520px)]">
        {/* 3D rotating rings + energy particles */}
        <div className="absolute inset-0">
          <ProfileHologram />
        </div>

        {/* Center photo placeholder — replace with your image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2"
        >
          <div className="group relative h-full w-full overflow-hidden rounded-full glass holo-border glow-cyan float-slow">
            <Image
              src="/profile.jpeg"
              alt={PROFILE.name}
              fill
              className="object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cyan/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
        </motion.div>

        {/* orbiting tags */}
        {["BI", "AI", "SQL", "LLM"].map((t, i) => {
          const angle = (i / 4) * Math.PI * 2;
          return (
            <motion.span
              key={t}
              className="absolute left-1/2 top-1/2 rounded-full glass px-3 py-1 font-mono text-[10px] tracking-widest text-cyan"
              style={{
                x: Math.cos(angle) * 230 - 16,
                y: Math.sin(angle) * 230 - 12,
              }}
              animate={{ y: [Math.sin(angle) * 230 - 12, Math.sin(angle) * 230 - 26] }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              {t}
            </motion.span>
          );
        })}
      </div>
    </section>
  );
}
