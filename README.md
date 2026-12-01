# Personal Portfolio

Personal portfolio site for Tung Nguyen, Business Intelligence & Data Engineer.
Bilingual (English and Vietnamese) with Light and Dark themes, switchable from the header.

## Stack

| | |
| --- | --- |
| React 19 | UI |
| Vite 6 | Dev server and build |
| TypeScript 5.8 | Type checking (`tsc --noEmit`, no emit — Vite compiles) |
| Tailwind CSS v4 | Styling, via `@tailwindcss/vite` |
| Motion 12 | Entrance and hover animations |
| lucide-react + unplugin-icons | Icons, all self-hosted at build time |

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Opens at <http://localhost:3000>.

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server on port 3000 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Type-check with `tsc --noEmit` |
| `npm run clean` | Remove `dist/` |

## Content in two languages

Anything a reader sees is a `Text` (see `src/i18n.tsx`): either a plain string,
when both languages say the same thing — names, brands, product names, figures —
or an `{ en, vi }` pair when it has to be translated.

```ts
subtitle: "VPBank",
title: { en: "Data Engineer", vi: "Kỹ sư Dữ liệu" },
```

TypeScript rejects a pair that is missing a language, so a new entry cannot ship
half-translated. Section names live in the `UI` dictionary in `src/i18n.tsx`,
which both the nav and the headings read from.

The Vietnamese side is written as Vietnamese, not mapped word for word off the
English — vocabulary the field actually uses in English (pipeline, dashboard,
schema) stays in English.

The LinkedIn recommendation is quoted verbatim in English and translated for the
Vietnamese view, which labels itself as a translation.

## Structure

```
index.html               Inline theme bootstrap, runs before first paint
src/
  main.tsx               React entry point
  index.css              Tailwind import and base styles
  constants.tsx          All page content: profile, skills, experience,
                         education, projects, recommendations
  i18n.tsx               Language context, interface strings and the `Text`
                         type that page content is written in
  techIcons.tsx          One technology-mark map shared by Skills and Projects
  projectCovers.tsx      The drawn SVG band at the top of each project card
  App.tsx                Page layout and section order
  components/
    Header.tsx           Fixed nav with active-section highlighting
    Hero.tsx             Full-viewport intro with CTA and social links
    About.tsx            Two-column bio and core capability pillars
    Experience.tsx       Tabbed Experience & Education switcher
    TimelineSection.tsx  Shared timeline card list (TimelineList)
    Projects.tsx         Filterable project grid and category chips
    Skills.tsx           Skill categories and hyperlinked tech pills
    Recommendations.tsx  Quoted LinkedIn recommendations
    Certifications.tsx   Two-column verified credentials grid
    Connect.tsx          Contact cards, email copy, and message form
    SectionHeading.tsx   Centered section heading with optional subtitle
    Footer.tsx           Three-column links, resources, and socials
    ThemeToggle.tsx      Dark/light switch
    LanguageToggle.tsx   English/Vietnamese switch
    BackToTop.tsx        Safe-area scroll-to-top button
public/
  icons/                 Self-hosted company and school logos
  projects/              Project cover images
  robots.txt             Crawler directives
  sitemap.xml            Site index for search engines
```
