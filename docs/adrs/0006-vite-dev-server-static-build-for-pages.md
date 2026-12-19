# ADR 0006: Vite for the page — local dev server now, static build for GitHub Pages later

Status: Accepted · Date: 2026-12-19 · Supersedes [0005](0005-publish-with-github-pages.md)

## Context
ADR 0005 planned a static page without a build step, research first. The research is done
(ideas 0002, 0004). The father should choose a route without reading Markdown. User, 2026-12-19:
„können alle optionen auf die seite, dass er wählen kann ohne eine .md lesen zu müssen? erstmal
lokal mit vite server“

## Decision
- The page is a small **Vite** project (`package.json`, `vite` as dev dependency, plain
  HTML/CSS/JS, no framework). Local start: `npm install && npm run dev`.
- `npm run build` must produce a static `dist/` that works on GitHub Pages under a sub-path
  (relative `base`). Publishing stays the goal of ADR 0005; the GitHub repo comes later.
- Content comes from `docs/recherche/`; the page adds no new facts. Uncertain values stay marked.
- Scope is still the bike tour first; the mother's trips come later.

## Consequences
- Self-test becomes `npm run build` (must be green). `node_modules/` and `dist/` are gitignored.
- The pages workflow (idea 0005 / later) deploys `dist/` instead of the raw `index.html`.
