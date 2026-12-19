# 0011: Umzug ins GitHub-Repo FlussabwaertsOffenburg

Status: Umgesetzt · Value: 10 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: ~/code/devland/FlussabwaertsOffenburg/ (alles), README.md, docs/ideas/README.md, docs/ideas/0011-umzug-ins-github-repo.md
Konflikte: –
Hängt ab von: –

## Idee

Diktat (wörtlich): „https://github.com/dbraun1991/FlussabwaertsOffenburg.git bitte clonen ... den github
signing key freischalten, danach dem runner den auftrag geben alles zu portieren. commit early, never push“

Geklont ist das Repo nach `~/code/devland/FlussabwaertsOffenburg` (Branch `main`, ein Commit mit
`README.md` und `LICENSE`, Remote per SSH). Entscheidung: [ADR 0007](../adrs/0007-project-home-github-repo-flussabwaertsoffenburg.md).
Vorbild: Umzug von `urlaub_gesäuse` nach `Ges-use` (dort Idee 0024, ADR 0007).

## Akzeptanzkriterien

- **Kopiert nach `FlussabwaertsOffenburg/`:** `index.html`, `src/`, `package.json`,
  `package-lock.json`, `vite.config.js`, `AGENTS.md`, `CLAUDE.md`, `docs/` komplett (recherche, ideas
  inkl. RUNNER.md, adrs), `.claude/commands/runner.md`, `.claude/statusline.py`,
  `.claude/settings.json`, `.gitignore`. **Nicht** kopiert: `.runner/`, `node_modules/`, `dist/`,
  `.git/`. Die vorhandene `LICENSE` bleibt.
- `.claude/settings.json` zeigt auf `/home/parrot/code/devland/FlussabwaertsOffenburg/.claude/statusline.py`.
- **Workflow** `.github/workflows/deploy-pages.yml` nach Muster `../Ges-use/` (gleiche Action-Versionen,
  push auf `main` + `workflow_dispatch`), aber mit Build: `actions/setup-node` (LTS, npm-Cache),
  `npm ci`, `npm run build`, hochgeladen wird `dist/`.
- **README.md (deutsch)** nach Muster Ges-use/ChristmasMarket: erste Zeile = vorhandene Beschreibung
  („Zwei Tage Flussradtour ab Offenburg, 60–70 km am Tag von der Quelle Richtung Mündung“),
  `**Live**: https://dbraun1991.github.io/FlussabwaertsOffenburg/`, Aufbau, Lokal ansehen
  (`npm install`, `npm run dev`), Build, Deployment (einmalig Settings → Pages → Source: GitHub
  Actions), Daten/Quellen-Hinweis, Lizenz (Code MIT; Karten © OpenStreetMap-Mitwirkende, ODbL;
  Leaflet BSD-2), Ideen und Runner. Pfade `radtour-offenburg` → `FlussabwaertsOffenburg`.
- **AGENTS.md:** Struktur um `.github/`, `LICENSE` ergänzt; Runner settings: Safety net = git, Branch
  `main`, Remote `origin` (GitHub), Commit pro Idee, **nie pushen**.
- **Links auf die Recherche** in der Seite (falls vorhanden, relativ auf `docs/…`) zeigen auf
  `https://github.com/dbraun1991/FlussabwaertsOffenburg/blob/main/docs/…`, weil `dist/` nur die Seite enthält.
- **Keine privaten Daten** im Repo (keine E-Mail, keine Telefonnummern, keine absoluten Home-Pfade
  außer in `.claude/settings.json`); per grep prüfen und im Umsetzungsbericht nennen.
- **git: „commit early, never push“** (Nutzer, 2026-12-19): mehrere kleine Commits in sinnvollen
  Schritten (z. B. 1. Kopie unverändert, 2. Pfade/settings, 3. Workflow, 4. README/AGENTS, 5. Links),
  jeder mit `ADR 0007` im Text; nur eigene Dateien adden. **Kein Push**, kein Branchwechsel.
  `git status` danach sauber.
- **Self-Test grün im neuen Ordner:** `npm install` (bzw. `npm ci`) und `npm run build`;
  Workflow-YAML parsebar (`python3 -c "import yaml…"` oder Sichtvergleich mit Ges-use).
- **Alter Ordner:** `radtour-offenburg/README.md` bekommt oben „Umgezogen nach
  `~/code/devland/FlussabwaertsOffenburg` (ADR 0007), hier nur noch Archiv“; sonst bleibt alles,
  nichts wird gelöscht. Offene Ideen (0003, 0005, 0006 und alle später angelegten) ziehen mit und
  bleiben im neuen Ordner, wie sie sind; im alten Ordner bekommen sie Status
  `Umgezogen (weiter in FlussabwaertsOffenburg)`, damit kein Runner sie im Archiv umsetzt.
- Diese Idee steht in **beiden** Ordnern am Ende als `Umgesetzt`. Danach **endet der Lauf**; im Bericht
  steht: weiter mit `/runner` in `~/code/devland/FlussabwaertsOffenburg`.
- Wo etwas unklar ist: nachsehen, wie es bei Ges-use gelöst ist, und es so machen (im Bericht nennen),
  statt `Klärung nötig` zu setzen.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19 (Lauf im alten Ordner `radtour-offenburg`).

**Commits im neuen Repo** (alle signiert, je mit `ADR 0007` im Text, nur eigene Dateien, **nicht gepusht**):
1. `d313e0e` Kopie unverändert: alle git-Dateien von `radtour-offenburg` außer `README.md`
   (`index.html`, `src/`, `package.json`, `package-lock.json`, `vite.config.js`, `AGENTS.md`,
   `CLAUDE.md`, `docs/` komplett, `.claude/commands/runner.md`, `.claude/statusline.py`,
   `.claude/settings.json`, `.gitignore`). Nicht kopiert: `.runner/`, `node_modules/`, `dist/`,
   `.git/`. `LICENSE` blieb.
2. `15e3009` Pfade: `.claude/settings.json` → `/home/parrot/code/devland/FlussabwaertsOffenburg/.claude/statusline.py`;
   Paketname in `package.json`/`package-lock.json` `radtour-offenburg` → `flussabwaerts-offenburg`.
3. `fca7173` Workflow `.github/workflows/deploy-pages.yml`: wie Ges-use (checkout@v7,
   configure-pages@v6, upload-pages-artifact@v5, deploy-pages@v5, push auf `main` +
   `workflow_dispatch`), dazu `actions/setup-node@v7` (`lts/*`, npm-Cache; v7 wie in anderen
   devland-Projekten), `npm ci`, `npm run build`, Upload `dist/`.
4. `36f12e4` `README.md` (deutsch, nach Muster Ges-use: Beschreibung, Live-Link, Aufbau, Lokal ansehen,
   Build, Deployment mit Settings → Pages → Source: GitHub Actions, Daten, Lizenz, Ideen und Runner)
   und `AGENTS.md` (Struktur mit `LICENSE`, `index.html`/`src/`, `.github/`; Runner settings: Remote
   `origin`, nie pushen, kein Branchwechsel; ADR 0007 bei den Projekt-ADRs).
5. `b4ff2e8` Recherche-Links: Die Seite hatte keine Links auf `docs/`, nur den Text „docs/recherche/“
   in der Fußzeile. Nach Ges-use-Muster („die Seite verlinkt sie auf GitHub“) verlinkt die Fußzeile
   jetzt `flussradtouren.md` und `logistik.md` unter `https://github.com/dbraun1991/FlussabwaertsOffenburg/blob/main/docs/…`
   (die Links funktionieren erst nach dem Push).
6. Dieser Abschluss: Idee 0011 `Umgesetzt`, Backlog.

**Selbsttest im neuen Ordner:** `npm ci` und `npm run build` grün. Workflow-YAML mit
`python3 -c "import yaml…"` geparst: Jobs `build`, `deploy`; Schritte checkout, setup-node, npm ci,
npm run build, configure-pages, upload-pages-artifact.

**Private Daten (grep im neuen Repo ohne `node_modules/`, `dist/`, `.git/`):** keine E-Mail-Adresse
(`noreply@anthropic.com` steht nur in Commit-Texten), keine
Telefonnummer. Absolute Home-Pfade nur in `.claude/settings.json` und im Kriterientext dieser
Idee (Zeile „`.claude/settings.json` zeigt auf …“, ein Zitat des Settings-Pfads; Kriterientext nicht
geändert). Hinweis: Die Commits tragen als Autor Name und E-Mail aus der git-Konfiguration; das ist
Commit-Metadatum, nicht Dateiinhalt. `AGENTS.md` beschreibt den Anlass (Elternbesuch, April in
Offenburg statt Duisburg) wie bisher; das ist kein Kontakt-Datum, steht aber öffentlich im Repo.

**Alter Ordner `radtour-offenburg`:** `README.md` hat oben den Umzugshinweis; Rohideen 0003, 0005,
0006 haben dort Status `Umgezogen (weiter in FlussabwaertsOffenburg)`, im neuen Ordner bleiben sie,
wie sie sind. Sonst nichts geändert oder gelöscht.

**Nach Ges-use gelöst statt nachgefragt:** README-Gliederung, Workflow-Aufbau und Action-Versionen,
Recherche-Links auf GitHub.

**Nicht geprüft:** der Workflow auf GitHub (läuft erst nach dem Push; vorher einmalig Settings →
Pages → Source: GitHub Actions). Weiter mit `/runner` in `~/code/devland/FlussabwaertsOffenburg`.
