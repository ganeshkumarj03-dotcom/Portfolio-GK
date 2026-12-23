# Ganeshkumar J — 3D Portfolio

Live site: https://ganeshkumarj03.netlify.app/

An accessible, responsive portfolio with a lazy-loaded Three.js orbital sculpture, CSS dimensional project illustrations, and native project detail dialogs. Content is based on the previous portfolio; illustrations are conceptual, not application screenshots.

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

Project summaries and dialog details are maintained separately; update both when changing a project. No unverified demo or repository links are displayed.

## Accessibility and performance

Native links/buttons/dialog, visible keyboard focus, skip link, Escape dismissal, restored dialog focus, mobile menu, reduced-motion support, animation pause/play, capped pixel ratio, and animation suspension outside the viewport or in background tabs. If WebGL or the 3D chunk is unavailable, a CSS orbital illustration remains and the portfolio content still works. Fonts have local fallbacks. No trackers, backend or credentials are required.

## Deployment

Netlify builds the `master` branch using `netlify.toml`, runs `npm ci && npm run build`, and publishes only `dist`. The old `/ganeshkumar_portfolio.html` URL redirects to `/`. Do not commit `node_modules`, `dist`, or `.netlify`.
