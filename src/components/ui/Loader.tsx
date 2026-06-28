"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/lib/data";
import { EASE_IN_OUT } from "@/lib/motion";

export default function Loader({ onDone }: { onDone?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let val = 0;
    const tick = () => {
      // ease toward 100 with a little randomness for a "system boot" feel
      val += Math.max(0.6, (100 - val) * 0.06);
      if (val >= 100) {
        val = 100;
        setProgress(100);
        setTimeout(() => {
          setDone(true);
          onDone?.();
        }, 550);
        return;
      }
      setProgress(val);
      timer = window.setTimeout(tick, 60 + Math.random() * 70);
    };
    let timer = window.setTimeout(tick, 200);
    return () => clearTimeout(timer);
  }, [onDone]);

  const boot = [
    "Initializing render core",
    "Loading neural particles",
    "Calibrating holographic UI",
    "Compiling shaders",
    "Establishing data link",
  ];
  const stage = Math.min(boot.length - 1, Math.floor((progress / 100) * boot.length));

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-bg"
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.7, ease: EASE_IN_OUT }}
        >
          <div className="aurora" />
          <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-[11px] tracking-[0.5em] text-cyan/80"
            >
              SYSTEM // PORTFOLIO_OS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, letterSpacing: "0.18em" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-2xl sm:text-4xl font-semibold text-gradient"
            >
              {PROFILE.name}
            </motion.h1>

            <div className="w-[min(78vw,360px)]">
              <div className="mb-3 flex justify-between font-mono text-[10px] tracking-widest text-muted">
                <span>{boot[stage]}</span>
                <span className="text-cyan">{Math.round(progress)}%</span>
              </div>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan via-electric to-purple"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
