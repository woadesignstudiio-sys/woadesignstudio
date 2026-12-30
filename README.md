# Arva Domus — Architectural Brand Concept

A responsive one-page architectural storytelling website and interactive 3D Sun Study concept.  
All branding, business figures, addresses, and projects are **explicitly conceptual**.

## Centralized Configuration

All copy, navigation, metrics, project records, reasons, 3D study metadata, appointment options, and footer links live in:

- [`src/config/siteConfig.ts`](src/config/siteConfig.ts)

## Replaceable Assets (`public/assets/`)

| Asset | Role |
| --- | --- |
| `hero-landscape.png` | Full hero architectural landscape |
| `hero-building-overlay.png` | Pixel-registered transparent-sky upper building breakout layer |
| `project-01.png` – `project-04.png` | Four featured project visuals (also used in `BUILT TO STAY` aperture & platform showcase) |
| `statement-capsule-1.png` – `3.png` | Inline capsule photographs in the brand statement |
| `reason-01.png` – `reason-04.png` | Four staggered cards in `WHY ARVA DOMUS?` |
| `footer-house.png` | Twilight architectural backdrop in footer |

## 3D Sun Study & Replaceable Models

- Implemented with Three.js in [`src/components/SunStudyCanvas.tsx`](src/components/SunStudyCanvas.tsx), lazy-loaded by [`src/components/SunStudy3DSection.tsx`](src/components/SunStudy3DSection.tsx).
- Hard-surface architectural volumes, glass curtain walls, mullions, ground grid, and stylized spherical trees are generated procedurally.
- Includes a `siteConfig.study.optionalGlbUrl` configuration slot for future GLB replacement, plus a static fallback for WebGL errors and `prefers-reduced-motion: reduce`.

## Fonts

Loaded via Google Fonts in [`index.html`](index.html):
- `Space Grotesk` (lightweight editorial display & body)
- `Space Mono` (uppercase utility labels, stats, time readout, coordinates)

## Commands

```bash
npm install
npm run dev
npm run build
```
