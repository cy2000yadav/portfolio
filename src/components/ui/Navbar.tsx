"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NAV, PROFILE } from "@/lib/data";
import { EASE_OUT } from "@/lib/motion";

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const initials = PROFILE.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex items-center gap-1 rounded-full px-2 py-2 transition-all duration-500 ${
          scrolled ? "glass holo-border" : "bg-transparent"
        }`}
      >
        <button
          onClick={() => go("hero")}
          className="mr-1 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-purple text-xs font-bold text-black"
          aria-label="Home"
        >
          {initials}
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => go(n.id)}
                className="relative rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={active === n.id ? "text-foreground" : ""}>
                  {n.label}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => go("contact")}
          className="ml-1 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-black transition-transform hover:scale-105"
        >
          Let&apos;s talk
        </button>
      </nav>
    </motion.header>
  );
}
