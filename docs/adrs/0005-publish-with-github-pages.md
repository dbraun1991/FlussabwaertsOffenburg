# ADR 0005: Publish the plan with GitHub Pages; research comes first

Status: Superseded by [0006](0006-vite-dev-server-static-build-for-pages.md) · Date: 2026-12-19

## Context
The parents should be able to open the plan. Sibling projects (ChristmasMarket, Ges-use) are static
pages deployed to GitHub Pages. User, 2026-12-19: „Es geht erstmal um die Radtour. es soll per github
pages erreichbar sein. der fokus liegt aber zuerst auf der recherche“

## Decision
- The result is a static page (`index.html`, CSS/JS inline, no build step), published with GitHub
  Pages via a workflow like ChristmasMarket's.
- Order: research first (`docs/recherche/`), the page after the route is chosen.
- Scope for now is the bike tour; the mother's day trips come later.

## Consequences
- The user creates the GitHub repo and pushes; until then the project is a local git repo.
- Idea 0005 (planning page) waits for the research ideas.
