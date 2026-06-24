# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint via next lint
```

No test suite is configured.

## Environment Variables

Create a `.env.local` file at the root:

```
GITHUB_USERNAME=GuiPanne
GITHUB_TOKEN=<optional, raises GitHub API rate limit>
```

The Projects section fetches repos at build/request time from `app/page.tsx` (server component) and falls back gracefully if `GITHUB_USERNAME` is unset. There is also a `/api/github` route that exposes the same data via REST.

## Architecture

Single-page Next.js 14 app (App Router). The root page (`app/page.tsx`) is an async server component that fetches GitHub repos and passes them down to section components.

**Component layers:**

- `components/sections/` — four full-page sections: `Hero`, `Experience`, `Projects`, `Contact`. These are the top-level building blocks rendered in `app/page.tsx`.
- `components/layout/` — `Navbar` (sticky, scroll-aware).
- `components/ui/` — reusable primitives: `FadeInSection` (Framer Motion scroll-triggered fade), `TiltCard`, `MagneticLink`, `HeroCanvas` (animated canvas blob), `PaletteSwitcher`, `ScrollProgress`, `BackToTop`, `ScrollIndicator`, `SectionHeading`, `ExperienceItem`, `ProjectCard`, `ProjectsGrid`, `CopyEmailButton`.

**Data layer:**

- `data/personal.ts` — `PersonalInfo` object (name, bio, email, social URLs, CV path).
- `data/experiences.ts` — `ExperienceItem[]` array.
- GitHub repos come from the live API, not static data.
- `types/index.ts` — shared TypeScript interfaces (`PersonalInfo`, `ExperienceItem`, `GitHubRepo`).

**Styling:**

All colors are CSS custom properties defined in `app/globals.css` and mapped as Tailwind aliases in `tailwind.config.ts`. The active palette is `sienna` by default; `PaletteSwitcher` (fixed bottom-left) changes all CSS variables at runtime without a page reload. Four palettes: `sienna`, `olive`, `clay`, `dusk`. Always use `var(--bg)`, `var(--accent)`, etc. — never hardcoded hex values — so palette switching works correctly.

Fonts: `Inter` (`--font-body`) and `Space Grotesk` (`--font-heading`) loaded via `next/font/google` and exposed as CSS variables.

Animations use Framer Motion (`"use client"` components). `HeroCanvas` runs a raw `requestAnimationFrame` loop drawing morphing blobs that react to mouse position.

## Path Alias

`@/` maps to the project root (configured in `tsconfig.json`).
