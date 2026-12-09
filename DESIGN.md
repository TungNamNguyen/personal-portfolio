---
version: "DESIGN.md Pro"
name: Perplexity Portfolio Theme (WCAG-Verified Light & Dark)
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Perplexity. Keep the analyzedBy and license lines when copying or sharing this file.
description: "Perplexity-inspired editorial design language adapted for a bilingual (EN/VI) Business Intelligence & Data Engineer portfolio — near-white canvas (#fbfbfb), deep teal-navy ink (#0b2833), translucent ink hairlines, graphite primary actions (#252525), rationed Perplexity teal accents (#016a71), and two-voice Newsreader + Inter + JetBrains Mono typography."
dial: "ENERGY 1 / RHYTHM 2 / MOTION 1"
---

## Design Read

Personal portfolio for technical recruiters and hiring managers (BI & Data Engineering), using Perplexity's editorial teal-navy and bookish-serif design language, dial **ENERGY 1 / RHYTHM 2 / MOTION 1**.

## Semantic Tokens (Light & Dark — WCAG AA Verified)

| Token | Light | Dark | Role |
|---|---|---|---|
| `--color-canvas` | `#fbfbfb` | `#15171b` | Page canvas and primary sections |
| `--color-surface` | `#ffffff` | `#1c1f24` | Cards, inputs, dropdown menus |
| `--color-surface-subtle` | `#f3f3f3` | `#191c21` | Alternating section bands, icon tiles, SVG cover grounds |
| `--color-surface-tonal` | `#ebebeb` | `#272b31` | Secondary tonal buttons, tech tags, active filter pills |
| `--color-toggle-track` | `#eef1f1` | `#22262c` | Segmented tab track (`Experience / Education`) |
| `--color-ink` | `#0b2833` | `#eceff0` | Headings, primary copy (replaces pure black) |
| `--color-ink-muted` | `#475d65` | `#a8b6bc` | Descriptions, subtitles, nav links |
| `--color-ink-subtle` | `#586f77` | `#8e9ea5` | Metadata, counters, captions, placeholders (tuned to >= 4.5:1 AA) |
| `--color-primary` | `#252525` | `#eceff0` | Committed primary CTA fill (Graphite in Light, Chalk in Dark) |
| `--color-on-primary` | `#fbfbfb` | `#15171b` | Labels on primary CTA fills |
| `--color-accent` | `#016a71` | `#4cc9d6` | Rationed Perplexity Teal (status badges, company links, SVG focal data, focus rings) |
| `--color-accent-tint` | `#dbeaea` | `#163338` | Soft fill behind teal status/verify badges |
| `--color-positive` | `#016b1d` | `#5ad47a` | Confirmation states (`Copied`, `Message prepared`) |
| `--color-positive-tint` | `#e6f4ea` | `#142e1d` | Soft fill behind confirmation states |
| `--color-hairline` | `#d7dbdd` | `#2d333b` | Dividers, hover borders, outline controls |
| `--color-hairline-soft` | `#eaeced` | `#242930` | Default card outlines and subtle section rules |
| `--color-control-border` | `#6d8086` | `#65757d` | Form input and outline button borders (>= 3:1 WCAG 1.4.11) |

## Typography (Two-Voice + Vietnamese Support)

- **Editorial Serif (`Newsreader`, 400/500)**: Hero H1, section H2 headings, header/footer wordmark, and editorial recommendation quotes. Hierarchy comes from switching to serif and scale, not bold weight.
- **Interface Sans (`Inter`, 400/500/600)**: Navigation, buttons, tabs, filter pills, card H3 titles, body copy, and forms.
- **Technical Mono (`JetBrains Mono`, 400/500)**: Tabular counts, dates, grades, and technology tags only.

## Shapes, Elevation & Restraint

- **Radius hierarchy**: `rounded-xl` (12px) for cards and hero buttons; `rounded-lg` (8px) for standard buttons and inputs; `rounded-md` (6px) for tech tags; `rounded-full` for segmented tabs, filter pills, status badges, and round icon buttons.
- **Elevation**: White cards (`--color-surface`) on `--color-canvas` with `1px --color-hairline-soft` and a whisper shadow (`0 1px 2px rgba(11, 40, 51, 0.05)`). No heavy colored drop shadows or floating spring lifts on reading cards.
- **Glassmorphism cap**: `backdrop-blur-md` on the sticky header when scrolled only.
- **Motion**: No infinite loops (`animate-bounce` removed); subtle entrance transitions honoring `prefers-reduced-motion`.
