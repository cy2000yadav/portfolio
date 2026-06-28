"use client";

import { useRef, ReactNode, MouseEvent } from "react";
import { motion } from "framer-motion";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "ghost";
  strength?: number;
  target?: string;
};

export default function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
  strength = 0.35,
  target,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0px, 0px)";
  };

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium transition-colors duration-300 will-change-transform";
  const styles =
    variant === "primary"
      ? "text-black bg-gradient-to-r from-cyan to-electric glow-cyan hover:from-white hover:to-cyan"
      : "text-foreground glass hover:border-white/30";

  const inner = (
    <motion.span
      className="relative z-10 inline-flex items-center gap-2"
      whileTap={{ scale: 0.94 }}
    >
      {children}
    </motion.span>
  );

  const common = {
    ref,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    className: `${base} ${styles} ${className}`,
    style: { transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1)" },
  };

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto");
    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <a
        {...(common as any)}
        href={href}
        target={target ?? (external ? "_blank" : undefined)}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <button {...(common as any)} onClick={onClick} type="button">
      {inner}
    </button>
  );
}
