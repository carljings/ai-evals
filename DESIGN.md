---
name: AI Eval Atlas / AI 评测地图
description: Chinese-first AI evaluation field guide and research ledger.
colors:
  paper: "#f8f8f2"
  panel: "#fffef9"
  ink: "#101b17"
  muted: "#5a655f"
  line: "#ccd3c9"
  green: "#143e31"
  green-soft: "#e1ebe2"
  orange: "#b84a19"
  orange-soft: "#fff0e8"
  black: "#151816"
  focus: "#d85b22"
typography:
  display:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5.5vw, 4.7rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-.035em"
  headline:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", system-ui, sans-serif"
    fontSize: "clamp(1.55rem, 3vw, 2.45rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-.035em"
  title:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-.035em"
  body:
    fontFamily: "\"Noto Sans SC\", \"PingFang SC\", system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  label:
    fontFamily: "\"SFMono-Regular\", Consolas, \"Liberation Mono\", monospace"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: ".08em"
rounded:
  none: "0"
  sm: "8px"
  md: "10px"
  lg: "14px"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  3xl: "48px"
  4xl: "64px"
  5xl: "72px"
  6xl: "88px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "0 20px"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "7px 10px"
  input-search:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "14px 15px"
  nav-link:
    textColor: "{colors.muted}"
    padding: "6px 0"
  filter-pill:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 10px"
  card-surface:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  table-shell:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0"
  callout-panel:
    backgroundColor: "{colors.green}"
    textColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "40px"
---

# Design System: AI Eval Atlas / AI 评测地图

## Overview

**Creative North Star: "The Evidence Ledger"**

AI Eval Atlas reads like an AI evaluation technical field guide that happens to be typeset as a research ledger. The experience is intentionally sober: paper-toned surfaces, ruled grids, compact metadata, and a green/orange vocabulary that tells the user where to trust, where to inspect, and where to pause. The interface should make benchmark scope, metric direction, version, and snapshot date visible before any ranking story can form.

The system refuses the idea of a universal winner. It keeps page-local composition flexible, but the global world stays fixed: dense information, small typographic signals, and a restrained palette with signal orange reserved for evidence, caveats, and active affordances. No purple gradients, no glassmorphism, no showroom SaaS cards, and no fake product screenshots.

**Key Characteristics:**
- Evidence first, rank second.
- Paper, ink, ruled lines, and compact tables.
- Signal orange is a flag, not a trophy.
- Dark mode mirrors the same semantics rather than inventing a new world.

## Colors

The palette is a disciplined paper-and-ink system with a deep green primary, signal orange for alerts and action, and a near-monochrome scaffold for rules and tables. The same semantics invert in dark mode: paper and panel become charcoal, ink turns pale, and the accent colors stay warm rather than neon.

### Primary
- **Deep Ink Green** (`#143e31` / `#9fc8b0`): the primary brand color, active navigation state, filled decision calls, and selected pills.

### Secondary
- **Signal Orange** (`#b84a19` / `#ff8a55`): the evidence flag, hover emphasis on the search action, and any time-sensitive or cautionary note.

### Neutral
- **Paper** (`#f8f8f2` / `#111614`): the page canvas.
- **Panel** (`#fffef9` / `#19201c`): cards, tables, and boxed reading surfaces.
- **Ink** (`#101b17` / `#edf1e9`): primary text and the heaviest rules.
- **Muted** (`#5a655f` / `#b3bdb4`): descriptive copy, captions, and secondary labels.
- **Line** (`#ccd3c9` / `#3c4940`): borders, dividers, and table rules.
- **Green Soft** (`#e1ebe2` / `#203a2f`): calm explanatory fills, table captions, and quiet emphasis blocks.
- **Orange Soft** (`#fff0e8` / `#382318`): caution blocks, hover wash, and warning backgrounds.
- **Black** (`#151816` / `#080a09`): the darkest shell for selection, sticky headers, and the skip link.
- **Focus** (`#d85b22` / `#ff8a55`): keyboard focus outlines and high-visibility affordances.

**The No Universal Winner Rule.** There is no cross-track champion; each benchmark stays inside its own metric, version, and snapshot context.

**The Signal Orange Rule.** Orange marks warning, recency, and action. It never signals rank or approval.

## Typography

**Display Font:** `Noto Sans SC, PingFang SC, system-ui, sans-serif`
**Body Font:** `Noto Sans SC, PingFang SC, system-ui, sans-serif`
**Label/Mono Font:** `SFMono-Regular, Consolas, Liberation Mono, monospace`

**Character:** The type stack is practical and editorial. The sans face carries the whole reading experience, while the mono face isolates evidence, dates, counts, and labels so they read like citations rather than decoration.

### Hierarchy
- **Display** (700, `clamp(2.25rem, 5.5vw, 4.7rem)`, `1.15`): hero statements and the largest page titles.
- **Headline** (700, `clamp(1.55rem, 3vw, 2.45rem)`, `1.15`): section headers and prominent card titles.
- **Title** (700, `1.08rem`, `1.15`): compact card headings and detail labels.
- **Body** (400, `16px`, `1.65`): paragraphs, notes, and explanatory copy.
- **Label** (700, `12px`, `.08em`): stamps, counters, table labels, and other evidence markers.

**The Mono Is Evidence Rule.** Monospace is reserved for metadata, counts, timestamps, and provenance. It does not become paragraph copy.

## Layout

The system uses a centered `1240px` shell with `24px` desktop gutters and `16px` mobile gutters. Content is arranged as an editorial grid with a strong reading width, generous vertical spacing, and a clear separation between shell chrome and page-local composition. The shell itself carries a ruled background pattern at `64px` and `32px` intervals, so the canvas still feels like a ledger even when the content changes.

Desktop pages commonly use two-column or denser track-specific arrangements, but the shared frame stays consistent: section spacing clusters around `48px` to `88px`, body copy usually sits in `540px` to `720px` columns, and data-heavy modules are allowed to overflow horizontally instead of being crushed. Responsive breakpoints cluster at `900px`, `800px`, `760px`, `720px`, `700px`, `680px`, `600px`, and `480px`; each breakpoint collapses only the structure needed to preserve scanability.

**The Shell First Rule.** Keep the `1240px` shell, shared gutters, and collapse order intact; let pages choose their own internal grid only within that frame.

## Elevation & Depth

Depth is sparse and functional. Most surfaces are flat and separated by `1px` rules, tonal fills, and careful spacing rather than a stacking ladder. Shadows appear only on reusable panels and the rotated field note card, where they act as ambient lift instead of a general elevation system.

### Shadow Vocabulary
- **Panel Lift** (`0 12px 32px color-mix(in srgb,var(--black) 10%,transparent)`): the default card and panel depth.
- **Field Note Lift** (`0 18px 40px color-mix(in srgb,var(--black) 13%,transparent)`): the skewed hero note only.

**The Flat-by-Default Rule.** Shadows are rare and functional; most depth comes from tone and rule lines.

## Shapes

The form language is soft-rectangular and disciplined. Cards use `14px` corners, inputs use `10px`, secondary buttons use `8px`, pills use `999px`, and the brand mark is a `50%` circle. Structural tables, dividers, and lists remain square so the system still reads like a ledger instead of a dashboard toy.

**The Rounded-but-Disciplined Rule.** Round interaction surfaces; keep data structures and grids crisp.

## Components

### Buttons
A button is either a strong filled action or a restrained outlined control.
- **Primary:** deep green fill, panel text, compact horizontal padding, and a hover shift to orange.
- **Secondary / Ghost:** panel fill or transparent background, ink text, a `1px` ink border, and tight padding.
- **Theme Toggle:** bordered panel button with a small circular icon and a hover border that turns orange.

### Inputs / Fields
Search fields are flat, bordered, and legible.
- **Style:** `1px` ink border, panel background, `10px` radius, and `14px 15px` padding.
- **Focus:** the global orange focus ring with an orange caret.
- **Compact Variant:** reduced vertical padding on narrower search bars.

### Navigation
Primary navigation is a horizontal text rail. The brand mark is a `34px` circle with the `AE` monogram and a two-line wordmark. Links are muted by default, turn ink on hover or active, and keep a `2px` orange bottom rule as the active signal. On small screens the nav wraps into its own row and scrolls horizontally if needed.

### Cards / Containers
Panels are paper surfaces with `1px` borders, `14px` radius, `24px` padding, and a light ambient shadow. Filled variants stay reserved: green for decision calls, orange-soft for cautions, and green-soft for explanatory notes. Use these for compact factual blocks, not as decorative hero slabs.

### Tables / Leaderboard Surfaces
This is the signature data component. The table sits in a bordered panel with a sticky dark header, zebra rows in green-soft, and orange hover treatment. The first column stays sticky, captions sit in green-soft, and wide tables are allowed to scroll horizontally. Below `600px`, the table collapses to stacked definition-style rows.

### Filter Pills
Category filters are `999px` pills with a panel base state, a line border, and a green active state. They should read as selectors rather than decorative tags.

## Do's and Don'ts

### Do:
- **Do** foreground benchmark name, metric, version, and snapshot date before the score.
- **Do** use green for primary actions and active states, orange for alerts, caveats, and hovers.
- **Do** preserve semantic tables, captions, and mobile fallbacks for leaderboard data.
- **Do** keep page-local composition flexible while preserving the same shell, palette, and evidence language.

### Don't:
- **Don't** introduce purple gradients, glassmorphism, faux product screenshots, or generic SaaS card decks.
- **Don't** merge incompatible metrics into a fabricated overall rank.
- **Don't** use orange as a success or rank color.
- **Don't** hide provenance behind decorative chrome or copy that sounds certain without evidence.
