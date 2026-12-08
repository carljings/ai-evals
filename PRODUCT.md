# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated implementation choice: Astro + TypeScript + npm, static generation. This is inferred from the user's request for a content-rich public website and the empty workspace. It keeps JavaScript light, supports Markdown and SEO, and produces portable static files.

## Users

- Primary: Chinese-speaking technical leads, AI platform owners, architects, procurement evaluators, and engineering managers who need to compare models and evaluation evidence.
- Secondary: Developers and researchers who need official leaderboard links, metric explanations, score direction, version context, and reproducibility notes.

## Product Purpose

Turn a large, source-backed AI evaluation report into a navigable public reference. Users should be able to find the right benchmark, understand what a score means, inspect the latest auditable Top 20 where available, and choose a private-deployment or public-API model strategy without treating unrelated scores as one universal ranking.

## Positioning

The site pairs leaderboard results with methodology, provenance, version, comparability limits, and deployment decisions. It is a decision aid, not a score-scraping popularity list.

## Operating Context

Visitors usually arrive with one of four jobs: find an authoritative benchmark, verify a model claim, compare systems within one track, or select a model for a real project. They may read on desktop during architecture/procurement work or on mobile while sharing a result.

## Capabilities and Constraints

- Browse evaluation projects by capability and evidence type.
- Search benchmarks and models.
- Read metric definitions and score direction.
- Inspect official Top 20 snapshots only when a complete, auditable public ordering exists.
- Explain why some projects do not expose a valid unified Top 20.
- Compare private deployment and public API selection paths.
- Preserve source URLs, snapshot dates, track names, scaffold labels, reasoning-effort labels, and caveats.
- Do not merge incompatible metrics or present a fabricated overall champion.
- Static-first, responsive, low-JavaScript, WCAG AA target, light and dark themes.

## Brand Commitments

- Working product name: AI Eval Atlas / AI 评测地图.
- Chinese-first language with official English benchmark names preserved.
- Visual tone: research publication plus precise technical instrument.
- Avoid generic AI-purple gradients, decorative glassmorphism, equal three-card SaaS layouts, fake product screenshots, and invented claims.

## Evidence on Hand

- `outputs/AI评测排行榜与方法论全景指南_20260828.md`
- `work/top20/*.md`
- Official source links and score snapshots embedded in those files.
- No approved logo, analytics ID, existing website design system, testimonials, or commercial claims.
- `carljings.top` currently serves the BAD球友 application and must not be overwritten. The AI evaluation site is isolated at `/ai-evals/` with its own release directory and nginx location.

## Product Principles

1. Evidence before rank.
2. Compare only like with like.
3. Show missing data honestly.
4. Optimize for decisions, not spectacle.
5. Keep every time-sensitive result traceable to a dated official source.

## Accessibility & Inclusion

Target WCAG 2.2 AA. All core navigation, filters, disclosures, tables, and theme controls must work by keyboard. Respect reduced motion and system color preference. Tables need semantic headers, captions, responsive overflow, and non-color-only status cues.
