"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  FiLinkedin,
  FiGithub,
  FiMail,
  FiFileText,
  FiGlobe,
  FiSend,
  FiCheckCircle,
} from "react-icons/fi";
import { SOCIALS } from "@/lib/data";
import Reveal, { SectionHeading } from "@/components/ui/Reveal";

const LINKS = [
  { icon: FiLinkedin, label: "LinkedIn", href: SOCIALS.linkedin },
  { icon: FiGithub, label: "GitHub", href: SOCIALS.github },
  { icon: FiMail, label: "Email", href: `mailto:${SOCIALS.email}` },
  { icon: FiFileText, label: "Resume", href: SOCIALS.resume },
  { icon: FiGlobe, label: "Portfolio", href: SOCIALS.portfolio },
];

function Field({
  label,
  type = "text",
  textarea,
  ...rest
}: {
  label: string;
  type?: string;
  textarea?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="group relative block">
      <span className="mb-2 block text-xs font-mono tracking-widest text-muted">
        {label}
      </span>
      <div className="relative rounded-xl">
        {textarea ? (
          <textarea
            rows={4}
            required
            className="peer w-full resize-none rounded-xl bg-white/[0.03] px-4 py-3 text-sm outline-none transition focus:bg-white/[0.05]"
            {...rest}
          />
        ) : (
          <input
            type={type}
            required
            className="peer w-full rounded-xl bg-white/[0.03] px-4 py-3 text-sm outline-none transition focus:bg-white/[0.05]"
            {...rest}
          />
        )}
        <span className="pointer-events-none absolute inset-0 rounded-xl border border-white/10 transition peer-focus:border-cyan/70 peer-focus:shadow-[0_0_24px_-4px_var(--cyan)]" />
      </div>
    </label>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name");
    const msg = data.get("message");
    // Placeholder behaviour: open the user's mail client.
    window.location.href = `mailto:${SOCIALS.email}?subject=${encodeURIComponent(
      `Portfolio enquiry from ${name}`
    )}&body=${encodeURIComponent(String(msg ?? ""))}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-6 py-28">
      <SectionHeading
        eyebrow="// 008 — Connect"
        title="Let's Build Something"
        subtitle="Open to BI, AI engineering and data analytics opportunities. Drop a message."
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <Reveal>
          <form
            onSubmit={onSubmit}
            className="relative overflow-hidden rounded-3xl glass holo-border p-7"
          >
            <div className="flex flex-col gap-5">
              <Field label="YOUR NAME" name="name" placeholder="Jane Doe" />
              <Field
                label="EMAIL"
                name="email"
                type="email"
                placeholder="jane@company.com"
              />
              <Field
                label="MESSAGE"
                name="message"
                textarea
                placeholder="Tell me about your project…"
              />
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan to-electric px-7 py-3 text-sm font-medium text-black transition-transform duration-300 glow-cyan hover:scale-105 hover:from-white hover:to-cyan"
                >
                  <FiSend /> Send Message
                </button>
                {sent && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-1.5 text-sm text-cyan"
                  >
                    <FiCheckCircle /> Opening mail…
                  </motion.span>
                )}
              </div>
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="glass holo-border rounded-3xl p-7">
              <h3 className="text-sm font-mono tracking-widest text-cyan">
                DIRECT CHANNELS
              </h3>
              <div className="mt-5 flex flex-col gap-2">
                {LINKS.map((l) => {
                  const external = l.href.startsWith("http");
                  return (
                    <a
                      key={l.label}
                      href={l.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-xl px-4 py-3 transition hover:bg-white/5"
                    >
                      <span className="flex items-center gap-3 text-sm">
                        <l.icon className="text-lg text-purple transition group-hover:text-cyan" />
                        {l.label}
                      </span>
                      <span className="text-muted transition group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="glass holo-border rounded-3xl p-7">
              <div className="flex items-center gap-2 text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
                </span>
                Currently available · Mumbai, India
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
