"use client";

import { FiLinkedin, FiGithub, FiMail, FiYoutube } from "react-icons/fi";
import { PROFILE, SOCIALS } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { icon: FiLinkedin, href: SOCIALS.linkedin },
    { icon: FiGithub, href: SOCIALS.github },
    { icon: FiYoutube, href: SOCIALS.youtube },
    { icon: FiMail, href: `mailto:${SOCIALS.email}` },
  ];

  return (
    <footer className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-10">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <div className="text-lg font-semibold text-gradient">{PROFILE.name}</div>
          <p className="mt-1 text-xs text-muted">
            BI Analyst · AI Engineer · Data Professional
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socials.map((s, i) => {
            const external = s.href.startsWith("http");
            return (
              <a
                key={i}
                href={s.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="flex h-10 w-10 items-center justify-center rounded-full glass transition hover:border-cyan/60 hover:text-cyan"
                aria-label="social link"
              >
                <s.icon />
              </a>
            );
          })}
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-muted">
        © {year} {PROFILE.name}. Crafted with Next.js, Three.js & a lot of caffeine.
      </p>
    </footer>
  );
}
