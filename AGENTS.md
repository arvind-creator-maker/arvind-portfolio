# AGENTS.md — Project context for AI agents

This file gives AI agents (e.g. Cursor) clear context about the Arvind Rathor portfolio project: what it is, how it’s built, where things live, and how to change it without breaking the design or adding unnecessary complexity.

---

## Project overview

- **What it is:** A simple, static-feeling personal portfolio site for Arvind Rathor.
- **Goals:** (1) Explain who Arvind is and what he’s done, (2) Get newsletter signups.
- **Scope:** No backend, database, CMS, auth, or API routes. Content is placeholder only; the newsletter form is UI-only (no submission logic).

---

## Tech stack

| Layer        | Technology        | Purpose |
|-------------|-------------------|--------|
| Framework   | Next.js 14 (App Router) | Routing, layout, static generation, Vercel-friendly deploy |
| UI          | React 18          | Components and interactivity only where needed |
| Language    | TypeScript        | Type safety, fewer runtime errors |
| Styling     | Tailwind CSS      | Layout, spacing, colors, responsive breakpoints |
| Global CSS  | `app/globals.css` | Tailwind entry, fonts, accent color, `.font-heading` |
| Fonts       | Switzer (body), Khand (headings) | Loaded via Fontshare link in `app/layout.tsx` |
| Icons       | Lucide React      | Only Menu and X in the navbar (mobile) |

**Not used:** Database, CMS, auth, Redux/Zustand, Framer Motion or heavy animation libs, external UI kits. Prefer server components; use client components only when state or browser APIs are required.

---

## Repository structure

```
Vibe/
├── AGENTS.md           # This file — agent-facing project context
├── DOCUMENTATION.txt   # Human-facing guide (simple language)
├── README.md           # Run, build, deploy, customize
├── package.json        # Scripts and dependencies
├── tsconfig.json       # TypeScript and path alias @/*
├── next.config.mjs     # Next.js config (currently empty)
├── tailwind.config.ts  # Tailwind content paths, accent color, font names
├── postcss.config.mjs  # PostCSS → Tailwind
├── .eslintrc.json      # ESLint (next/core-web-vitals)
├── .gitignore
├── app/
│   ├── layout.tsx      # Root layout: Navbar, Footer, fonts, metadata
│   ├── globals.css     # Global styles and design tokens
│   ├── page.tsx        # Home (/)
│   ├── about/
│   │   └── page.tsx    # About (/about)
│   └── projects/
│       └── page.tsx    # Projects (/projects)
├── components/
│   ├── Navbar.tsx      # Site header, nav links, Newsletter CTA, mobile menu
│   ├── Footer.tsx      # Site footer, links, copyright
│   ├── PageContainer.tsx   # Max-width + padding wrapper
│   ├── SectionHeading.tsx  # Reusable title + optional subtitle
│   ├── NewsletterSignupForm.tsx  # Email input + Subscribe (UI only)
│   ├── ProjectCard.tsx # Single project: title, description, category, link
│   └── CTASection.tsx  # Newsletter CTA block (title + form), id="newsletter"
└── public/             # Optional; for images/favicon
```

---

## Routes and pages

| Route      | File                 | Content summary |
|-----------|----------------------|------------------|
| `/`       | `app/page.tsx`       | Hero, newsletter form, featured projects, about teaser, CTA section |
| `/about`  | `app/about/page.tsx` | Intro, bio, milestones, values, newsletter CTA |
| `/projects` | `app/projects/page.tsx` | Header, project cards list, newsletter CTA |

All pages use the same root layout (Navbar + Footer). The in-nav “Newsletter” link targets `#newsletter` (the CTA section with the form).

---

## Design rules (do not override)

- **Colors:** White background, black text/borders, one accent red `#D90429` for CTAs, hover, active nav, links. Do not introduce new accent colors or themes.
- **Fonts:** Body = Switzer; headings / nav / buttons = Khand (class `font-heading` or Tailwind `font-khand`). Fonts loaded from Fontshare in `layout.tsx`.
- **Style:** Minimal, bold, lots of white space. No heavy animations, carousels, or parallax. Subtle hover/transition only.
- **Content:** Placeholder only. Do not invent real biography, projects, or stats. Use clearly editable placeholder copy.

---

## Where to change what

| Task | Location |
|------|----------|
| Placeholder copy (hero, bios, etc.) | `app/page.tsx`, `app/about/page.tsx`, `app/projects/page.tsx` |
| Project list (home + projects page) | Same files; edit the project arrays / objects |
| Newsletter form behavior / API hookup | `components/NewsletterSignupForm.tsx` |
| Accent color | `tailwind.config.ts` (theme.extend.colors.accent), `app/globals.css` (--color-accent) |
| Global styles / fonts | `app/globals.css`, `app/layout.tsx` (font link) |
| Page metadata (SEO) | `metadata` export in each `app/**/page.tsx` |
| Nav/Footer links or structure | `components/Navbar.tsx`, `components/Footer.tsx` |
| Static assets | `public/`; reference as `/filename` in code |

---

## Commands

- **Develop:** `npm run dev` → http://localhost:3000
- **Production build:** `npm run build` → output in `.next/`
- **Run production build locally:** `npm run build` then `npm start`
- **Lint:** `npm run lint`

Deploy: Push to Git, connect repo to Vercel; no extra config. All routes are statically generated.

---

## Out of scope (do not add unless explicitly requested)

- Backend, database, CMS, authentication, API routes
- Blog, contact form with real email sending
- Admin dashboard, dark mode, theme switcher
- Carousels, sliders, parallax, heavy animation libraries
- Redux, Zustand, or other global state
- Over-abstraction or new layers that aren’t needed for this static portfolio

---

## Reference docs

- **DOCUMENTATION.txt** — Same information in simple language for humans.
- **README.md** — Quick start, build, deploy, and customization pointers.

When adding or removing features or files, update this AGENTS.md and DOCUMENTATION.txt so they stay accurate.
