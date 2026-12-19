# AGENTS.md

Guidance for AI coding agents (and humans) working in this folder. For humans there is
[README.md](README.md); the reasons behind decisions are in [docs/adrs](docs/adrs/README.md).

## What this is

Planning for the last weekend of April 2027 (around April 30): the user spends April 2027 in
Offenburg instead of Duisburg; visitors arrive by train. Two people (the user and a companion) do a **two-day bike
tour along a river**, 60–70 km per day planned (about 80 km on the odometer in practice), usually riding from source towards the mouth (they
have done the Weser, Hase and Ems in stages). A third person may follow in the Caddy as support vehicle ("Begleitfahrzeug"). Public repo: page, research, README and this file name roles (rider, Begleitfahrzeug, visitors), never family members ([idea 0015](docs/ideas/0015-familie-neutral-benennen.md)). Output: German
research and ideas in `docs/`, a small Vite page (local `npm run dev`, static build deployed to GitHub Pages by a workflow, [ADR 0006](docs/adrs/0006-vite-dev-server-static-build-for-pages.md), [ADR 0007](docs/adrs/0007-project-home-github-repo-flussabwaertsoffenburg.md)) that lets the two riders choose a route. Repo: `dbraun1991/FlussabwaertsOffenburg` (public), live at https://dbraun1991.github.io/FlussabwaertsOffenburg/. Focus for now: the bike tour.

## Structure

```
README.md            — German overview: what it is, how to start, how to use
LICENSE              — MIT (code)
AGENTS.md            — this file
CLAUDE.md            — imports this file, so every Claude Code session here reads it
index.html, src/     — the page (Vite entry; src/routes.js = content, main.js, style.css)
package.json, vite.config.js — Vite project; node_modules/ and dist/ are gitignored
.github/workflows/deploy-pages.yml — builds with Vite and deploys dist/ to GitHub Pages on push to main
docs/ideas/          — German idea backlog: NNNN-kebab.md, README.md = backlog + template,
                       RUNNER.md = runner protocol (same in every project)
docs/recherche/      — German research results
docs/adrs/           — decision records, English (immutable once accepted)
.claude/commands/runner.md — the /runner command
.claude/statusline.py      — status line; writes .runner/limits.json for the usage check
.runner/             — runner state (limits.json, backup/NNNN/), gitignored
```

## Conventions to preserve

- **Ideas vs. decisions.** Ideas live in `docs/ideas/` and may be rewritten freely. As soon as
  something is *decided*, record it as an ADR in `docs/adrs/` and link it from the idea.
- **ADRs are immutable once Accepted.** To change a decision, write a new ADR that supersedes the
  old one, set the old one's status to "Superseded by NNNN", and update `docs/adrs/README.md`.
- **Numbering**: ADRs and ideas are `NNNN-kebab-case.md`, four digits, separate ranges, next free
  number, never renumbered.
- **Code ↔ ADR coupling:** where code implements a decision, its comment says `ADR NNNN: <why>`.
- **Don't invent the idea.** Fill gaps with explicit open questions, mark own additions as
  **[Vorschlag]**.
- Idea files are German; this file and ADRs are English.

## Idea backlog and the runner agent

Ideas in `docs/ideas/` form a backlog that a separate **runner** session (second terminal,
`/runner`) implements ([ADR 0001](docs/adrs/0001-idea-backlog-with-runner-agent.md)). Full protocol: [docs/ideas/RUNNER.md](docs/ideas/RUNNER.md) — identical in every
project, master copy in `~/code/devland/_vorlage/`. In short:

- Each idea file has a header: `Status`, `Value` (0–10), `Quelle`, `Berührt`, `Konflikte`,
  `Hängt ab von`, and sections Idee / Akzeptanzkriterien / Offene Fragen / Umsetzung (German).
- `Value` and `Agent Ready` are set by the user or by the main session ([ADR 0002](docs/adrs/0002-main-session-directs-the-backlog.md): once criteria are
  complete and no question is open; otherwise it asks). The runner never sets them.
- The runner takes `Agent Ready` ideas by highest Value (tie: lower number), one after another (below 50 % 5-h usage also in parallel waves of up to 3 sub-agents with disjoint files, [ADR 0003](docs/adrs/0003-runner-parallel-waves-and-lock.md); only one runner at a time via `.runner/lock`), only while usage is below 80 % (5 h) and 60 % (week). It sets `Klärung nötig` instead
  of deciding, never writes ADRs, and rolls back + aborts the run when the self-test is red.
- **Main session** (conversation) is the **director, not a coder** ([ADR 0002](docs/adrs/0002-main-session-directs-the-backlog.md)): file and split ideas,
  write acceptance criteria, set Value / Agent Ready, ask when unclear, write ADRs on the user's
  decision. It never changes code or tests — only the runner implements. Do not edit files listed in
  `Berührt` of an idea that is `In Arbeit`.

### Runner settings

Read by `docs/ideas/RUNNER.md`. Keep them current.

| Setting | Value |
|---|---|
| ADR folder | `docs/adrs/` |
| Project ADRs | transport: [ADR 0004](docs/adrs/0004-transport-caddy-trailer-father-bike-by-train.md), Vite + GitHub Pages: [ADR 0006](docs/adrs/0006-vite-dev-server-static-build-for-pages.md) (supersedes 0005), project home in this repo: [ADR 0007](docs/adrs/0007-project-home-github-repo-flussabwaertsoffenburg.md) |
| Backlog ADRs | runner: [ADR 0001](docs/adrs/0001-idea-backlog-with-runner-agent.md), director: [ADR 0002](docs/adrs/0002-main-session-directs-the-backlog.md), parallel waves + lock: [ADR 0003](docs/adrs/0003-runner-parallel-waves-and-lock.md) |
| Safety net | git, branch `main`, remote `origin` (GitHub, public): the runner commits each finished idea (`Idee NNNN: …`), early and in small steps, **never pushes** (pushing is the user's action) and never changes branches. No private data in the repo (ADR 0007). |
| Self-test | `npm run build` — must be green (run `npm ci` first if `node_modules/` is missing). Check links in changed files. |

Files: `.claude/commands/runner.md` (`/runner`), `.claude/statusline.py` + `.claude/settings.json`
(status line, writes `.runner/limits.json`), `.runner/` (usage + per-idea backup),
`CLAUDE.md` (imports this file).
