# Architecture Decision Records (ADRs)

Hier stehen die wichtigen Entscheidungen des Projekts: Kontext, Entscheidung und Konsequenzen.
Die ADRs selbst sind auf Englisch geschrieben.
Eine akzeptierte ADR wird nicht umgeschrieben. Ändert sich etwas, entsteht eine neue ADR, und die
alte bekommt den Status „Superseded by NNNN“.

Format: `NNNN-kurzer-titel.md` mit Status, Context, Decision, Consequences.

| Nr. | Titel | Status |
|-----|-------|--------|
| [0001](0001-idea-backlog-with-runner-agent.md) | Ideen-Backlog mit Runner-Agent (`/runner`) | Accepted |
| [0002](0002-main-session-directs-the-backlog.md) | Hauptsitzung führt den Backlog (Value, Kriterien), schreibt keinen Code | Accepted |
| [0003](0003-runner-parallel-waves-and-lock.md) | Runner may run parallel waves of sub-agents; one runner at a time (lock) | Accepted |
| [0004](0004-transport-caddy-trailer-father-bike-by-train.md) | Transport: Eltern per Bahn, Vaters Rad im Zug, Caddy mit Radanhänger | Accepted |
| [0005](0005-publish-with-github-pages.md) | Veröffentlichung über GitHub Pages, Recherche zuerst | Superseded by 0006 |
| [0006](0006-vite-dev-server-static-build-for-pages.md) | Vite: lokal `npm run dev`, später statischer Build für GitHub Pages | Accepted |
| [0007](0007-project-home-github-repo-flussabwaertsoffenburg.md) | Umzug ins GitHub-Repo `FlussabwaertsOffenburg`, GitHub Pages | Accepted |
