# HACF Hardening Pass — Portfolio #03: React Admin Dashboard

## North Star
A prospect sees this dashboard and is confident I can build production React admin panels.

## Why
Without this, the dashboard looks like a generic Tailwind starter. With this, it communicates deliberate design decisions: curated color system, borderless tonal surfaces, editorial typography, and professional data visualization — the hallmarks of production-grade admin UIs.

## Design System Applied: Stitch "The Precise Curator"

### Data Dictionary

| Entity | Property | Value |
|---|---|---|
| Background | color | #faf8ff (light) / #131316 (dark) |
| Surface_container_lowest | color | #ffffff (light) / #1e1d23 (dark) |
| Primary | color | #000000 (light) / #ffffff (dark) |
| Surface_tint | color | #005ac2 (light) / #a8c8ff (dark) |
| Sidebar | background | inverse_surface #283044 |
| Sidebar | active_state | glass inset: bg-white/10 + backdrop-blur + inset shadow |
| Ghost_border | color+opacity | #c6c6cd at 15% opacity |
| Outline_variant | style | rgba(198,198,205,0.15) — no visible lines |
| KPI_card | accent_bar | 2px vertical, left edge, per-card color |
| KPI_card | trend_indicator | green pill (positive) / red pill (negative) |
| Table | header_style | label-sm: 11px, 600 weight, uppercase, 0.06em tracking |
| Table | row_separator | spacing-based (py-2.5), no horizontal borders |
| Section_header | style | label-sm uppercase editorial |
| Modal_glass | surface | 60% opacity white, 12px blur |
| Font | family | Inter, system-ui |

### Terminal States Verified

| # | Terminal State | Status |
|---|---|---|
| TS-01 | Light theme background renders as #faf8ff | BUILT |
| TS-02 | Cards render as #ffffff with no visible border | BUILT |
| TS-03 | Primary color is #000000 for high contrast | BUILT |
| TS-04 | Surface tint #005ac2 used in charts and progress bars | BUILT |
| TS-05 | No visible borders anywhere — tonal shifts only | BUILT |
| TS-06 | Inter font throughout all text | BUILT |
| TS-07 | Section headers use label-sm uppercase editorial style | BUILT |
| TS-08 | KPI cards have 2px vertical accent bar on left | BUILT |
| TS-09 | KPI trend indicators show green/red pill badges | BUILT |
| TS-10 | Tables use spacing-based separation, no horizontal borders | BUILT |
| TS-11 | Table headers are label-sm uppercase | BUILT |
| TS-12 | Sidebar is inverse_surface #283044 dark | BUILT |
| TS-13 | Sidebar active state uses glass inset (bg-white/10 + blur) | BUILT |
| TS-14 | Command palette uses glassmorphism (60% opacity, 12px blur) | BUILT |
| TS-15 | Ghost borders at outline_variant 15% opacity only | BUILT |
| TS-16 | Dark mode maintains tonal consistency | BUILT |
| TS-17 | TypeScript compiles with zero errors | VERIFIED |
| TS-18 | Vite production build succeeds | VERIFIED |

### Files Modified

- `src/index.css` — Full color system rewrite: Stitch tokens, ghost borders, label-sm utility
- `src/components/ui/card.tsx` — Removed border, shadow-only tonal surface
- `src/components/ui/button.tsx` — Ghost border via box-shadow, rounded-lg, tonal variants
- `src/components/ui/badge.tsx` — Softer tonal backgrounds, smaller text
- `src/components/ui/input.tsx` — Borderless muted background, label-sm labels
- `src/components/layout/sidebar.tsx` — Dark inverse_surface, glass inset active states
- `src/components/layout/header.tsx` — Removed border-b, tonal search bar, backdrop-blur
- `src/components/layout/app-layout.tsx` — Clean backdrop, no border references
- `src/components/layout/command-palette.tsx` — Glassmorphism modal
- `src/components/dashboard/kpi-cards.tsx` — 2px accent bar, trend pill badges
- `src/components/dashboard/recent-orders.tsx` — No borders, label-sm headers
- `src/components/dashboard/revenue-chart.tsx` — Surface tint colors, borderless tooltip
- `src/components/dashboard/top-products.tsx` — Surface tint progress bars, label-sm subtitle
- `src/pages/dashboard.tsx` — Editorial section headers
- `src/pages/users.tsx` — No-line table, label-sm headers
- `src/pages/products.tsx` — Tonal product cards
- `src/pages/orders.tsx` — No-line table, ghost filter buttons
- `src/pages/analytics.tsx` — Theme-aware chart colors, editorial sections
- `src/pages/settings.tsx` — Inset theme selectors, section labels
- `src/pages/login.tsx` — Surface tint accent link, tonal login card
- `public/favicon.svg` — Updated to sidebar color #283044
