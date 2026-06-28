"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Loader from "@/components/ui/Loader";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/ui/Navbar";

import Hero from "@/components/sections/Hero";
import Profile from "@/components/sections/Profile";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import FeaturedProject from "@/components/sections/FeaturedProject";
import Certifications from "@/components/sections/Certifications";
import Community from "@/components/sections/Community";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

// Heavy WebGL background is client-only and lazy-loaded.
const Background3D = dynamic(() => import("@/components/three/Background3D"), {
  ssr: false,
});

export default function Experience3DShell() {
  const [ready, setReady] = useState(false);

  return (
    <SmoothScroll>
      <Loader onDone={() => setReady(true)} />
      <Cursor />

      {/* Fixed aurora + galaxy backdrop */}
      <div className="aurora" />
      <Background3D />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Profile />
        <About />
        <Skills />
        <Experience />
        <FeaturedProject />
        <Certifications />
        <Community />
        <Education />
        <Contact />
        <Footer />
      </main>

      {/* subtle vignette */}
      <div className="pointer-events-none fixed inset-0 z-[2] bg-[radial-gradient(120%_120%_at_50%_0%,transparent_55%,rgba(3,4,10,0.7)_100%)]" />

      {!ready && null}
    </SmoothScroll>
  );
}
