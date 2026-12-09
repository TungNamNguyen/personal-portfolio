---
version: alpha
name: Cal.com Portfolio Theme (WCAG-Verified Light & Dark)
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Cal.com. Keep the analyzedBy and license lines when copying or sharing this file.
description: "Cal.com-inspired modern SaaS design language adapted for a bilingual (EN/VI) Business Intelligence & Data Engineer portfolio — crisp white canvas (#ffffff), neutral soft bands (#f8f9fa) and feature cards (#f5f5f5), near-black primary CTAs (#111111), geometric Plus Jakarta Sans display typography paired with Inter UI/body and JetBrains Mono technical metadata, pill-in-pill navigation, calibrated tactile hover physics, and a signature dark footer (#101010)."
dial: "ENERGY 1 / RHYTHM 2 / MOTION 2"
---

## Design Read

Personal portfolio for technical recruiters and hiring managers (BI & Data Engineering), using Cal.com's clean, friendly modern-SaaS monochrome language, dial **ENERGY 1 / RHYTHM 2 / MOTION 2**.

## Semantic Tokens (Light & Dark — WCAG AA Verified)

| Token | Light | Dark | Role |
|---|---|---|---|
| `--color-canvas` | `#ffffff` | `#101010` | Primary page floor |
| `--color-surface` | `#ffffff` | `#171717` | White cards on soft bands, inputs, active nav pill |
| `--color-surface-soft` | `#f8f9fa` | `#141414` | Alternating section bands, `nav-pill-group` track |
| `--color-surface-card` | `#f5f5f5` | `#1e1e1e` | Feature cards, testimonial cards, badge pills, SVG cover grounds |
| `--color-surface-strong` | `#e5e7eb` | `#2a2a2a` | Pill hover fill, stronger hairline dividers |
| `--color-footer` | `#101010` | `#0a0a0a` | Signature dark footer closing every page |
| `--color-ink` | `#111111` | `#f4f4f5` | Display headlines, card titles, primary text |
| `--color-body` | `#374151` | `#d4d4d8` | Running body copy |
| `--color-muted` | `#525866` | `#a1a1aa` | Subtitles, secondary descriptions, inactive nav links (>= 4.5:1 AA) |
| `--color-muted-soft` | `#5c626d` | `#8e8e98` | Metadata, counters, placeholders (>= 4.5:1 AA on all surfaces) |
| `--color-primary` | `#111111` | `#ffffff` | Committed primary CTA fill |
| `--color-primary-hover` | `#262626` | `#e4e4e7` | Hover/active state for primary CTA |
| `--color-on-primary` | `#ffffff` | `#111111` | Labels on primary CTA |
| `--color-brand` | `#2563eb` | `#60a5fa` | Primary brand accent (Hero name, active nav, Data Engineering, company links) |
| `--color-brand-tint` | `#eff6ff` | `#17253f` | Soft fill for Blue category/icon badges |
| `--color-violet` | `#6d28d9` | `#a78bfa` | Violet accent (Analytics/Modeling pillar, ML tag, Profiles icon) |
| `--color-violet-tint` | `#f5f3ff` | `#231a3d` | Soft fill for Violet category/icon badges |
| `--color-amber` | `#b45309` | `#fbbf24` | Warm Amber accent (Scholarships & Awards) |
| `--color-amber-tint` | `#fffbeb` | `#2a1f0d` | Soft fill for Scholarships & Awards callout |
| `--color-success` | `#047857` | `#34d399` | Emerald accent (BI pillar/tag, Location icon, Current/Verify/Copied states) |
| `--color-success-tint` | `#ecfdf5` | `#0d2920` | Soft fill for Emerald status/category badges |
| `--color-hairline` | `#e5e7eb` | `#262626` | Card outlines and table dividers |
| `--color-hairline-soft` | `#f3f4f6` | `#1f1f1f` | Subtle section borders |
| `--color-control-border` | `#8a8f98` | `#6b6b73` | Form input, outline button, and hovered card borders (>= 3:1 WCAG 1.4.11) |

## Typography (Authentic Cal.com + Vietnamese-Native Stack)

- **Display (`Cal Sans` for `en`, `Plus Jakarta Sans` 700 for `:lang(vi)`)**: Wordmark, Hero H1, Section H2, and Card H3 headings — authentic `Cal Sans` in English, automatically switching to `Plus Jakarta Sans` 700 (`-0.025em`) in Vietnamese so every diacritic renders with uniform stroke weight.
- **UI & Body (`Plus Jakarta Sans`, 400/500/600)**: Navigation, buttons, tabs, body paragraphs, descriptions, and forms.
- **Technical Mono (`JetBrains Mono`, 400/500)**: Tabular counts, dates, grades, and tech tags.

## Calibrated 3-Tier Hover & Motion System

- **Tier 1 (Interactive Cards — `Projects`, `Timeline`, `Certifications`, `About` pillars, `Connect` info cards)**: Crisp `-2.5px` lift over `200ms cubic-bezier(0.22, 1, 0.36, 1)`, neutral Level-2 elevation shadow, and subtle border sharpening.
- **Tier 2 (Buttons, Nav Pills, Filter Chips, Social Icons, Tech Pills)**: Subtle `-1px` to `-2px` lift + tactile press `active:scale-[0.98]`; individual pill hover instead of flashing whole tag rows at once.
- **Tier 3 (Large Reading/Form Containers — `Skills` matrix, `Recommendations` quote, `Connect` form)**: Grounded outer frame while interactive children respond crisply.
