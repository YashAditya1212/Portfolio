# Yash Aditya Mishra — Portfolio

A full-stack developer / DevOps engineer portfolio built with Next.js, Tailwind CSS, GSAP (ScrollTrigger), Lenis smooth scroll, and Framer Motion.

## Deploying to Vercel

1. Push this project to a GitHub repo (or use the Vercel CLI directly — `npx vercel` from this folder works without GitHub too).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, and click Deploy — no configuration needed, Vercel detects Next.js automatically.
3. Done. Vercel gives you a `*.vercel.app` URL immediately; attach a custom domain later from the project's Domains tab if you want one.

### Before you deploy — outstanding TODOs

- **`src/components/Contact.tsx`**: replace the placeholder email (`hello@yashaditya.dev`) and LinkedIn URL (`https://linkedin.com`) with your real ones — search for both strings, each appears twice.
- **`public/assets/contact-bg.mp4`**: confirm you have rights to this footage before it goes live on a public URL (own footage or a licensed royalty-free source). Local/private use is one thing; a public deployment is public redistribution.
- **Contact form email**: needs two environment variables set on Vercel (Project Settings → Environment Variables) before the "Let's Connect" form will actually send anything:
  - `RESEND_API_KEY` — sign up free at [resend.com](https://resend.com), create an API key
  - `CONTACT_TO_EMAIL` — the email address you want form submissions delivered to
  - Without these set, the form UI still works but submissions will fail with a friendly error message telling the visitor to email you directly instead.
  - Note: Resend's free tier sends from `onboarding@resend.dev` by default (see `src/app/api/contact/route.ts`) unless you verify your own domain with them — fine to start, upgrade later if you want it to send from your own domain.
- **GitHub contribution count**: needs one more environment variable — `GITHUB_TOKEN`, a GitHub personal access token (Settings → Developer settings → Personal access tokens → Fine-grained tokens, no special scopes needed since it only reads your own public contribution count). Without this token, the contributions stat card shows "—" (star count, repo count, and followers still work fine without it — those use GitHub's public REST API, no token needed).
- **Achievements section**: currently links out to your Credly profile generically. Whenever you have a specific list of badges you want named individually, tell me and I'll turn it into a proper grid instead of a single link-out card.
- **Placeholder project images**: `GitOps CI/CD Pipeline`, `MedTube`, and `Flaired` currently use original placeholder diagrams I drew (`public/assets/project-gitops.svg`, `project-medtube.svg`, `project-flaired.svg`) since there are no real screenshots yet — swap these for real screenshots whenever you have them, same pattern as the other projects.
- **Cholleo font licensing**: the font file was sourced from a font-aggregator site (`font.download`) with unclear commercial licensing. Worth a quick search for "Cholleo font license" to confirm you're clear to use it, especially once this is publicly deployed.

## New in this update

- **Font**: replaced Fraunces + Space Grotesk with Cholleo (`src/app/fonts/Cholleo-9YJ1B.woff`, loaded via `next/font/local` in `layout.tsx`) across all headings, body text, and UI elements. JetBrains Mono kept for small monospace labels (tags, nav badges) for legibility at small sizes.
- **Light/dark theme toggle** (`ThemeToggle.tsx`, in the nav): switches between the dark theme (charcoal bg, cream text, rust accent — the default) and a light theme (cream bg, rust text) matching the reference site's two modes. Implemented via CSS custom properties in `globals.css` swapped by an `html.light` class, so every existing Tailwind color class (`bg-ink`, `text-ivory`, etc.) is theme-aware automatically — no component files needed touching for this. Persists via `localStorage` and applies before first paint to avoid a flash of the wrong theme.
- **"Let's Talk" marquee now opens the contact form**: `ContactFormSection` was refactored into a controlled component (`open` / `onOpenChange` props) so both the marquee bar and the dedicated "Let's Connect" button in `Contact.tsx` trigger the same modal instead of the marquee doing nothing on click.

## New in this update

- **Contact form** (`ContactFormSection.tsx`): clicking "Let's Connect" opens a modal with a Name/Email/Message form, a floating phone-mockup mirroring the same fields, and a gradient background (swap the gradient `div` for a real photo whenever you have one — see the comment in the component).
- **GitHub stats** (`GithubActivity.tsx` + `api/github-stats/route.ts`): real numbers — contributions in the past year, total stars, public repos, followers — not the graph image. Fetched fresh on every page load (`force-dynamic`), not baked in at build time.
- **Achievements section** (`Achievements.tsx`): links out to your Credly profile.
- **Intro preloader** (`Preloader.tsx`): your name flashes in with the rotating starburst, collapses down to the "YM." mark matching the nav logo, then fades to reveal the site. ~3.5s total, runs once per page load.
- **Projects redesign** (`Projects.tsx`): switched from the pinned single-card-cycle mechanic to a normal scrolling list where each card expands and reveals its full description on hover. The current in-progress project (`GitOps CI/CD Pipeline`) is pinned first with a pulsing "Currently building" badge and its description always expanded, even without hovering.
- **Nav bug fix**: the menu's "current section" cut-mark was hardcoded to always show on "Intro". It now uses a real scroll-spy (`src/hooks/useActiveSection.ts`, `IntersectionObserver`-based) that tracks whichever section is actually in view.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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

## Editing content

- **Projects:** edit `src/data/projects.ts` — title, description, tags, image path, and repo link.
- **Project images:** drop new images into `public/assets/` and update the `image` path in `projects.ts`.
- **Skills:** edit the `SKILLS` array at the top of `src/components/Skills.tsx`.
- **Colors:** edit `tailwind.config.ts` under `theme.extend.colors`.
- **Hero copy / roles:** edit `src/components/Hero.tsx`.

## Notes on the "Selected Projects" pin mechanic

This is the most complex piece — a `ScrollTrigger` with `pin: true` on the section wrapper, holding the section on screen for `projects.length * 100vh` of scroll distance while each project card animates from `yPercent: 100` (below) through `0` (centered, covering the background text) to `yPercent: -100` (above) as the user scrolls. See `src/components/Projects.tsx` for the full implementation.

If you add or remove projects in `data/projects.ts`, this section automatically adjusts its scroll length to match.
