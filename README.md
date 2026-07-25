# Yash Aditya Mishra — Portfolio

A full-stack developer / DevOps engineer portfolio built with Next.js, Tailwind CSS, GSAP (ScrollTrigger), Lenis smooth scroll, and Framer Motion.


## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — design tokens (colors, fonts) in `tailwind.config.ts`
- **GSAP + ScrollTrigger** — scroll-driven animations, including the pinned "Selected Projects" scroll mechanic
- **Lenis** — smooth inertia scrolling, synced to GSAP's ScrollTrigger in `src/components/SmoothScroll.tsx`
- **Framer Motion** — menu overlay, hero entrance, hover states
- Fonts self-hosted via `@fontsource` (Fraunces, JetBrains Mono, Inter) — no external network calls at build time

## Project structure

```
src/
  app/
    layout.tsx      — fonts, metadata, root HTML
    page.tsx         — assembles all sections
    globals.css      — design tokens (colors, fonts)
  components/
    SmoothScroll.tsx — Lenis + GSAP sync (critical — do not remove)
    PipelineMark.tsx — signature rotating icon
    Nav.tsx
    MenuOverlay.tsx  — full-screen menu with staggered reveal + hover underline
    Hero.tsx
    Intro.tsx        — scroll-triggered line reveal
    Projects.tsx     — pinned "Selected Projects" scroll section
    Skills.tsx
    Contact.tsx      — marquee-to-button hover + footer
  data/
    projects.ts      — edit this to add/change projects
tailwind.config.ts    — colors: ink, panel, cyan, cyanBright, ivory, etc.
```

