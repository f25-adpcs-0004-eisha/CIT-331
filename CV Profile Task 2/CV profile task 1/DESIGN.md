---
name: Academic Scholar & Systems Developer
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#444651'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#757682'
  outline-variant: '#c5c5d3'
  surface-tint: '#4059aa'
  primary: '#00236f'
  on-primary: '#ffffff'
  primary-container: '#1e3a8a'
  on-primary-container: '#90a8ff'
  inverse-primary: '#b6c4ff'
  secondary: '#3755c3'
  on-secondary: '#ffffff'
  secondary-container: '#708cfd'
  on-secondary-container: '#00217a'
  tertiary: '#00312c'
  on-tertiary: '#ffffff'
  tertiary-container: '#004942'
  on-tertiary-container: '#4ebdb0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b6c4ff'
  on-primary-fixed: '#00164e'
  on-primary-fixed-variant: '#264191'
  secondary-fixed: '#dde1ff'
  secondary-fixed-dim: '#b8c4ff'
  on-secondary-fixed: '#001453'
  on-secondary-fixed-variant: '#173bab'
  tertiary-fixed: '#89f5e7'
  tertiary-fixed-dim: '#6bd8cb'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#005049'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-hero:
    fontFamily: Newsreader
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Newsreader
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Newsreader
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Newsreader
    fontSize: 26px
    fontWeight: '500'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-badge:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-meta:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies high-rigor intellectual clarity, bridging deep computer science scholarship with production-grade engineering excellence. Tailored for researchers, staff engineers, and academic software developers, the interface communicates authority, precision, and restrained sophistication.

The aesthetic fuses **Corporate/Modern Precision** with **Academic Editorial Typographics**. Layouts prioritize typographic density, scanability, and structured metadata over superfluous decorative flourishes. Interactions are deliberate, fast, and deterministic, instilling immediate confidence in technical depth and scholarly merit.

## Colors

The palette establishes an authoritative, high-contrast light environment optimized for sustained reading and technical documentation.

- **Primary (`#1E3A8A`) & Secondary (`#1E40AF`)**: Deep collegiate navy blues reserved for structural landmarks, primary headers, interactive anchors, and active states.
- **Tertiary (`#0D9488`)**: A focused teal accent reserved strictly for success states, peer-reviewed publication statuses, and live project badges.
- **Neutral Dark (`#0F172A` & `#111827`)**: Slate-900 and gray-900 inks delivering crisp readability against light backgrounds, strictly avoiding washed-out grays for long-form prose.
- **Canvas (`#F8FAFC`)**: Slate-50 creates a muted, non-glare foundation.
- **Surfaces (`#FFFFFF`)**: Pure white layered surfaces for cards, code panels, and citation blocks.
- **Borders (`#E2E8F0` & `#CBD5E1`)**: Precise, low-friction structural boundary lines.

## Typography

The type hierarchy pairs **Newsreader** (authoritative, literary editorial serif) for prominent academic headlines with **Geist** (a precise, neutral geometric sans) for structural reading and body mechanics. **JetBrains Mono** provides technical clarity for citations, commit SHAs, code snippets, DOIs, and meta labels.

- Academic section titles and thesis headings leverage **Newsreader** to evoke academic press journals and monographs.
- Technical prose, project descriptions, and specifications utilize **Geist** with optimized line heights to maximize legibility.
- Strict uppercase or tabular numerals in **JetBrains Mono** are applied to dates, metadata, and metric annotations.

## Layout & Spacing

The layout is built upon a **12-column fixed-max fluid grid** pinned to a maximum width of `1200px` to maintain optimal line lengths for academic papers and project case studies.

- **Breakpoints**:
  - `Desktop (>= 1024px)`: 12 columns, `gutter: 1.5rem`, `margin: 3rem`.
  - `Tablet (768px - 1023px)`: 8 columns, `gutter: 1.25rem`, `margin: 2rem`.
  - `Mobile (< 768px)`: 4 columns, `gutter: 1rem`, `margin: 1.25rem`.

Long-form technical reading areas must never exceed `680px` (approx. 75 characters per line). Sidebars and meta panels adhere to fixed fractional columns (e.g., 4 columns for metadata/author notes, 8 columns for core research and repository lists).

## Elevation & Depth

Depth is established primarily through **refined low-contrast borders** and **ambient micro-shadows**, preventing visual noise and keeping the aesthetic grounded in clean paper-and-ink qualities.

- **Level 0 (Base Canvas)**: `#F8FAFC` flat canvas.
- **Level 1 (Cards, Code Blocks, Paper Listings)**: `#FFFFFF` background with a mandatory 1px border (`#E2E8F0`) and an ultra-diffused drop shadow: `0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.02)`.
- **Level 2 (Interactive Hover / Floating Elements)**: Transitioned state on paper cards and repository items: 1px border shifts to `#CBD5E1` with elevation `0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 2px 4px -2px rgba(15, 23, 42, 0.04)`.
- **Level 3 (Modals, Overlays, Command Palettes)**: `#FFFFFF` surface with `0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.03)` bordered by `#CBD5E1`.

## Shapes

The design system enforces architectural discipline through soft, structured corners (`roundedness: 1` / `0.25rem` default base radius), contrasted deliberately with **pill-shaped badges** (`9999px`) for metadata and domain tags.

- **Cards, Code Containers, Modals**: `0.375rem` (6px) or `0.5rem` (8px) corners for crisp structure.
- **Buttons and Inputs**: `0.25rem` (4px) to maintain a sharp, utilitarian tool aesthetic.
- **Chips, Category Tags, Research Badges**: Full pill (`9999px`) borders for immediate visual categorization against rectangular content cards.

## Components

### Buttons
- **Primary**: Solid navy background (`#1E3A8A`), text `#FFFFFF`, border `1px solid #1E3A8A`, padding `0.5rem 1rem`. Hover: `#1E40AF`. Focus: 2px ring offset with `#1E3A8A`.
- **Secondary / Ghost**: Background transparent, text `#0F172A`, border `1px solid #E2E8F0`. Hover: `#F1F5F9`, border `#CBD5E1`.
- **Academic Action (DOI / PDF Export)**: JetBrains Mono text (`12px`), inline icon, border `1px solid #E2E8F0`, padding `0.375rem 0.75rem`, background `#FFFFFF`.

### Badges & Pill Chips
- **Pill Badges**: Border radius `9999px`, height `24px`, padding `0 0.625rem`, font `11px JetBrains Mono` or `12px Geist`.
  - *Research Topic*: Background `#EFF6FF`, text `#1E40AF`, border `1px solid #DBEAFE`.
  - *Peer-Reviewed / Accepted*: Background `#F0FDFA`, text `#0F766E`, border `1px solid #CCFBF1`.
  - *Tech Stack*: Background `#F8FAFC`, text `#334155`, border `1px solid #E2E8F0`.

### Cards & Publications
- **Research Publication Card**: White surface (`#FFFFFF`), `1px solid #E2E8F0`, padding `1.5rem`. Contains publication venue in monospace caps, title in `Newsreader` (`20px`), co-authors in neutral muted (`#64748B`), followed by a row of pill tags and action links (BibTeX, PDF, Code).
- **Software Repository Card**: Compact white card featuring repository name (`Geist Semibold`), stars/forks count with icons, automated language pill tag, and commit link in `JetBrains Mono`.

### Input Fields & Search
- Background `#FFFFFF`, border `1px solid #E2E8F0`, text `#0F172A`, placeholder `#94A3B8`. Focus state introduces a crisp `1px solid #1E40AF` border with subtle outline shadow `rgba(30, 64, 175, 0.1)`.

### Lists & Citations
- **BibTeX Block**: Monospace surface with `#0F172A` background or light gray tint `#F1F5F9`, subtle copy-to-clipboard action in top-right corner.
- **Experience / Timeline List**: Connected with a continuous `1px solid #E2E8F0` vertical line, date nodes set in `12px JetBrains Mono` (`#64748B`), roles rendered in high-contrast charcoal (`#0F172A`).