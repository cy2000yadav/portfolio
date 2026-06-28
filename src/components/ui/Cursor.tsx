"use client";

import { useEffect, useRef } from "react";

/**
 * Premium custom cursor:
 *  - small solid dot that tracks instantly
 *  - large lagging ring that expands over interactive elements
 *  - glow trail
 * Disabled on touch / coarse-pointer devices.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const setHover = (active: boolean) => {
      ring.classList.toggle("cursor-ring--hover", active);
      dot.classList.toggle("cursor-dot--hover", active);
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, input, textarea, [role='button'], [data-hover]")) {
        setHover(true);
      }
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, input, textarea, [role='button'], [data-hover]")) {
        setHover(false);
      }
    };

    const onDown = () => ring.classList.add("cursor-ring--down");
    const onUp = () => ring.classList.remove("cursor-ring--down");

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <style jsx global>{`
        .cursor-dot,
        .cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 9999;
          pointer-events: none;
          border-radius: 50%;
          will-change: transform;
        }
        .cursor-dot {
          width: 7px;
          height: 7px;
          background: var(--cyan);
          box-shadow: 0 0 14px var(--cyan);
          transition: width 0.2s, height 0.2s, background 0.2s;
        }
        .cursor-ring {
          width: 38px;
          height: 38px;
          border: 1.5px solid color-mix(in oklab, var(--cyan) 70%, transparent);
          box-shadow: 0 0 28px -6px var(--electric);
          transition: width 0.25s ease, height 0.25s ease,
            border-color 0.25s ease, background 0.25s ease;
          backdrop-filter: invert(2%);
        }
        .cursor-ring--hover {
          width: 64px;
          height: 64px;
          border-color: color-mix(in oklab, var(--purple) 80%, transparent);
          background: color-mix(in oklab, var(--purple) 10%, transparent);
        }
        .cursor-dot--hover {
          width: 4px;
          height: 4px;
        }
        .cursor-ring--down {
          width: 28px;
          height: 28px;
        }
        @media (hover: none), (pointer: coarse) {
          .cursor-dot,
          .cursor-ring {
            display: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .cursor-dot,
          .cursor-ring {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
