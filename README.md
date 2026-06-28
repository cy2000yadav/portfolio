# CHAITANYA YADAV — Cinematic 3D Portfolio

An award-style, immersive portfolio built like a futuristic operating system.
Galaxy particle fields, holographic UI, an interactive 3D skill constellation,
a cinematic boot loader, magnetic cursor, and buttery smooth scrolling.

> Built for **Chaitanya Yadav** — Business Intelligence Analyst · AI Engineer · Data Professional.

---

## ✨ Features

- **Cinematic boot loader** — animated "system boot" sequence with progress + boot logs.
- **WebGL galaxy background** — 6k-point spiral galaxy, starfield, floating wireframe polyhedra, mouse-parallax camera (React Three Fiber).
- **Holographic 3D profile** — rotating energy rings + particle field around a swappable photo placeholder.
- **Interactive skill constellation** — 25 distorted, glowing 3D skill nodes on a Fibonacci sphere; hover to expand, rotate, glow and inspect proficiency.
- **3D laptop project showcase** — cursor-tilt parallax laptop with an animated live-dashboard mock.
- **Holographic cards** — animated conic-gradient borders, cursor-tracking sheen, 3D tilt.
- **Animated counters**, **timeline**, **glassmorphism contact form** with glowing focus borders.
- **Premium custom cursor** — lagging glow ring that expands over interactive elements.
- **Lenis smooth scroll** + GSAP ScrollTrigger sync, Framer Motion reveals everywhere.
- **Fully responsive**, SEO metadata + Open Graph, `prefers-reduced-motion` aware, accessible.

---

## 🧱 Tech Stack

| Layer | Tech |
|---|---|
| Framework | **Next.js 16** (App Router) + **React 19** + **TypeScript** |
| Styling | **Tailwind CSS v4**, custom CSS variables & utilities |
| 3D / WebGL | **Three.js**, **@react-three/fiber**, **@react-three/drei** |
| Animation | **Framer Motion**, **GSAP** (ScrollTrigger) |
| Smooth scroll | **Lenis** |
| Icons | **react-icons** |

---

## 📁 Folder Structure

```
src/
├─ app/
│  ├─ layout.tsx          # fonts, SEO metadata, viewport, theme color
│  ├─ page.tsx            # renders the 3D experience shell
│  └─ globals.css         # theme tokens, glass / holo / aurora utilities
├─ components/
│  ├─ Experience3DShell.tsx   # composes loader, cursor, bg, nav & all sections
│  ├─ providers/
│  │  └─ SmoothScroll.tsx     # Lenis + GSAP ticker
│  ├─ three/
│  │  ├─ Background3D.tsx      # galaxy, stars, floating geo, parallax rig
│  │  ├─ ProfileHologram.tsx  # rotating rings + energy particles
│  │  └─ SkillSpheres.tsx     # interactive 3D skill constellation
│  ├─ ui/
│  │  ├─ Loader.tsx           # cinematic boot screen
│  │  ├─ Cursor.tsx           # magnetic glow cursor
│  │  ├─ Navbar.tsx           # glass nav w/ active-section pill
│  │  ├─ MagneticButton.tsx   # magnetic hover buttons
│  │  └─ Reveal.tsx           # scroll-reveal + SectionHeading
│  └─ sections/
│     ├─ Hero.tsx  Profile.tsx  About.tsx  Skills.tsx
│     ├─ Experience.tsx  FeaturedProject.tsx  Certifications.tsx
│     └─ Community.tsx  Education.tsx  Contact.tsx  Footer.tsx
└─ lib/
   ├─ data.ts            # 🔑 ALL content (single source of truth)
   └─ motion.ts          # shared typed easings & variants
```

---

## 🚀 Getting Started

Requires **Node.js 18.18+** (Node 20+ recommended).

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# open http://localhost:3000

# 3. Production build
npm run build
npm run start

# 4. Lint
npm run lint
```

---

## ✏️ Personalizing the Portfolio

Almost everything lives in **`src/lib/data.ts`** — edit one file to update content:

- `PROFILE` — name, rotating roles, summary, location
- `SOCIALS` — LinkedIn, GitHub, email, resume, portfolio, YouTube (replace the placeholders)
- `SKILLS`, `EXPERIENCE`, `PROJECT`, `CERTS`, `COMMUNITY`, `EDUCATION`, `INTERESTS`

### Replace the profile photo
In `src/components/sections/Profile.tsx`, swap the placeholder block for your image:

```tsx
import Image from "next/image";
// ...
<Image src="/profile.jpg" alt="Chaitanya Yadav" fill className="object-cover" />
```
Drop `profile.jpg` into `/public`. Also add your `resume.pdf` to `/public`.

### Theme colors
Edit the CSS variables at the top of `src/app/globals.css` (`--cyan`, `--electric`, `--purple`, `--bg`, …).

---

## ☁️ Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset is auto-detected as **Next.js** — no config needed.
4. Click **Deploy**. Your live URL is ready in ~1 minute.

Or via CLI:

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

Update `metadataBase` in `src/app/layout.tsx` to your final domain for correct SEO/OG URLs.

---

## ⚡ Performance Notes

- All WebGL canvases are **client-only & lazy-loaded** (`next/dynamic`, `ssr: false`) and capped at `dpr=[1, 1.6]`.
- Heavy sections load on demand; particles use additive blending without depth writes.
- Respects `prefers-reduced-motion` (disables smooth scroll, cursor & heavy animation).
- Static-rendered shell for fast first paint.

---

Crafted with Next.js, Three.js & a lot of caffeine. ☕
