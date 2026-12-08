# AI Eval Atlas website design plan

## Confirmed outcome

Build a Chinese-first static AI evaluation portal from the existing report and official Top 20 snapshots. The site must support discovery, score interpretation, model selection, and source verification on desktop and mobile.

## Architecture

1. Keep source research in `outputs/` and `work/` unchanged.
2. Build the independent Astro application in `site/`.
3. Convert curated benchmark and Top 20 content into typed local data during the build.
4. Render static pages with a small client-side search and filter island.
5. Build to `site/dist/` and validate locally before any deployment.

## Core routes

- `/`: overview, capability map, current highlights, selection entry points.
- `/leaderboards/`: searchable evaluation directory and Top 20 snapshots.
- `/leaderboards/[slug]/`: methodology, metric, caveats, official source, dated ranking data.
- `/choose/`: private deployment and public API decision guide.
- `/methodology/`: scoring, comparability, provenance, and freshness rules.
- `/sources/`: source index and snapshot policy.

## Acceptance criteria

- Official Top 20 tables preserve source ordering and labels.
- Benchmarks without a valid Top 20 explain why.
- Search/filter works with keyboard and URL state where practical.
- Light/dark, reduced motion, 360 px mobile, 768 px tablet, and 1440 px desktop render correctly.
- No root-domain deployment occurs without confirming the existing BAD球友 site and DNS plan.
- `npm run build`, type checks, link/content checks, and visual review pass.
