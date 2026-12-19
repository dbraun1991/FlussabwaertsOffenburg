# ADR 0007: Project moves into the GitHub repo `FlussabwaertsOffenburg`, published with GitHub Pages

Status: Accepted · Date: 2026-12-19

## Context
The project lives in `~/code/devland/radtour-offenburg` (local git, no remote). ADR 0006 planned
GitHub Pages with a Vite build once a repo exists. The user created
`dbraun1991/FlussabwaertsOffenburg` (cloned to `~/code/devland/FlussabwaertsOffenburg`, initial commit
with README and MIT LICENSE) and asked, 2026-12-19: „bitte clonen … danach dem runner den auftrag
geben alles zu portieren. commit early, never push“. Ges-use went the same way (its ADR 0007).

## Decision
- `~/code/devland/FlussabwaertsOffenburg` becomes the project's home: page (Vite project), docs,
  ideas, ADRs and runner setup are copied there. `.runner/`, `node_modules/` and `dist/` stay out.
- A GitHub Actions workflow builds with Vite (`npm ci`, `npm run build`) and deploys `dist/` to
  GitHub Pages on push to `main`. Expected URL: https://dbraun1991.github.io/FlussabwaertsOffenburg/
- From then on the runner works in the new folder; it commits early and in small steps, and
  **never pushes**: pushing is the user's action.
- `radtour-offenburg` stays as a read-only archive with a pointer to the new home; nothing is deleted.
  Its own git history is not carried over (fresh, small commits in the new repo).

## Consequences
- The repo is public: no private data (e-mail, phone numbers, home paths outside `.claude/settings.json`).
- The user enables Settings → Pages → Source: GitHub Actions once.
