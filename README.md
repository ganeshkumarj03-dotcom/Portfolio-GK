# Ganeshkumar J — 3D Portfolio

Live site: https://ganeshkumarj03.netlify.app/

An accessible, responsive portfolio with a lazy-loaded Three.js orbital sculpture, locally hosted photographic project covers, and native project detail dialogs. Content is based on the previous portfolio and the supplied Zuntra Digital internship completion certificate/report. Cover photos are illustrative, not application screenshots; see assets/CREDITS.md for source credits.

## Local development

Requires Node.js 22 or later and Python 3 for the preview command.

```sh
npm ci
npm run build
npm run preview
```

Open http://localhost:4173. Rebuild after source changes.

## Editing

- `ganeshkumar_portfolio.html`: accessible page content, projects, toolkit, contact links.
- `src/style.css`: responsive layout and project illustrations.
- `src/main.js`: navigation and project dialog content.
- `src/scene.js`: Three.js geometry, lighting, drag/keyboard controls and animation lifecycle.
- `build.mjs`: esbuild bundle with a separate lazy-loaded 3D chunk.

Project summaries and dialog details are maintained separately; update both when changing a project. The four personal projects link to verified public repositories. The internship project is description-only. No unverified demo links are displayed.

## Accessibility and performance

Native links/buttons/dialog, visible keyboard focus, skip link, Escape dismissal, restored dialog focus, mobile menu, reduced-motion support, animation pause/play, capped pixel ratio, and animation suspension outside the viewport or in background tabs. If WebGL or the 3D chunk is unavailable, a CSS orbital illustration remains and the portfolio content still works. Fonts have local fallbacks. No trackers, backend or credentials are required. Section reveals and project Previous/Next transitions respect reduced-motion preferences.

## Deployment

The Experience section records the Agentic AI Development Internship at Zuntra Digital, 29 June–24 July 2026, using the supplied report. No student registration number, signatures, or certificate scans are published.

Netlify builds the `master` branch using `netlify.toml`, runs `npm ci && npm run build`, and publishes only `dist`. The old `/ganeshkumar_portfolio.html` URL redirects to `/`. Do not commit `node_modules`, `dist`, or `.netlify`.

## Contact form

The static `portfolio-contact` form uses Netlify Forms with a honeypot, browser validation, and an AJAX status message. Without JavaScript it posts to `/thank-you`. The phone number is removed. Enable Netlify form detection and configure a form submission email notification to ganeshkumarj03@gmail.com in Netlify; notification delivery is separate from HTML form registration. No mail credentials are stored in the frontend.
