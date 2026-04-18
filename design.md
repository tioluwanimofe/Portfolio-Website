# Design System — Tioluwanimofe Portfolio

## Concept
Editorial dark/light split inspired by the reference image (Fabio-style portfolio).
Dark near-black header/nav/footer with white/off-white content body. 
Engineering identity through node-circuit motifs, not gradients.

## Colors
- `--ink`: #0D0D0F — near-black background (header, footer, nav)
- `--paper`: #F5F4F0 — warm off-white (main content bg)
- `--pure`: #FFFFFF — pure white cards
- `--accent`: #F97316 — orange-amber (highlights, links, active states)
- `--accent-dim`: #7C3B00 — dark orange for dark-bg usage
- `--muted-text`: #6B6B6B — secondary text on light bg
- `--border`: #E2E1DC — warm border on light bg
- `--dark-border`: #2A2A2E — border on dark bg

## Typography
- Display/headings: **Syne** (Google Fonts) — bold, geometric, engineering authority
- Body: **DM Sans** (Google Fonts) — clean, readable, modern
- Mono: **JetBrains Mono** — code snippets, tags, metadata

## Sizing
- Base: 16px
- h1: 4.5rem (hero), 3rem (section), 2rem (card headline)
- Line height: 1.15 for headings, 1.65 for body
- Letter spacing: -0.02em on large headings

## Layout
- Asymmetric: dark top bar (~80px nav) → big hero panel → white content sections → dark footer
- Max content width: 1200px, padding: 0 2rem
- Projects grid: 2-col on desktop, 1-col mobile, with featured top card full-width
- No uniform rounded corners — sharp corners on dark elements, subtle radius (4px) on light cards

## Motion
- Page load: nav fades in top (0.3s), hero text slides up (0.4s delay), then section content
- Project cards: subtle lift on hover (translateY -4px, shadow increase)
- Blog cards: left border accent appears on hover

## Components
- `<DarkBar>` — full-width near-black strip (nav, footer, section dividers)
- `<ProjectCard>` — white card, tag pills, GitHub link, sharp left accent on hover
- `<BlogCard>` — minimal, date + title + excerpt, left orange stripe on hover
- `<AdminBadge>` — small orange pill shown when logged in
