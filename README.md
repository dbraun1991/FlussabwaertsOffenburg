# FlussabwaertsOffenburg

Zwei Tage Flussradtour ab Offenburg, 60–70 km am Tag von der Quelle Richtung Mündung.

**Live**: https://dbraun1991.github.io/FlussabwaertsOffenburg/

Planung für das letzte Aprilwochenende 2027: Mein Vater und ich fahren an zwei Tagen (Sa 1.5. und
So 2.5.2027) an einem Fluss entlang, wie gewohnt von der Quelle in Richtung Mündung (Weser, Hase und
Ems sind wir so schon etappenweise gefahren). Die Auswahlseite stellt sechs Flüsse nebeneinander,
damit mein Vater die Tour aussuchen kann, ohne die Recherche zu lesen.

## Aufbau

- `index.html`, `src/`: die Auswahlseite (Vite). Die Inhalte stehen in `src/routes.js`, `main.js` baut
  Karte (Leaflet), Vergleichstabelle, Seitenleiste und Routenabschnitte, `style.css` ist das Aussehen.
- `package.json`, `vite.config.js`: Vite-Projekt ([ADR 0006](docs/adrs/0006-vite-dev-server-static-build-for-pages.md)).
  `node_modules/` und `dist/` sind gitignored.
- `.github/workflows/deploy-pages.yml`: baut die Seite und veröffentlicht sie auf GitHub Pages.
- `scripts/car-times.mjs`: holt die Autozeiten ab Offenburg (OSRM) nach `src/car-times.json`, nur von Hand.
- `docs/recherche/`: die Recherchen hinter der Seite; die Seite verlinkt sie auf GitHub.
- `docs/ideas/`: Ideen-Backlog, `docs/adrs/`: Entscheidungen (englisch, nach „Accepted“ unveränderlich).
- `AGENTS.md`: Regeln für KI-Agenten (englisch), `CLAUDE.md` importiert sie.
- `.claude/`: der Befehl `/runner` und die Statuszeile (`settings.json` enthält den absoluten Pfad
  `~/code/devland/FlussabwaertsOffenburg`). `.runner/` ist der Zustand des Runners und gitignored.

## Lokal ansehen

Voraussetzung: Node.js mit npm.

```sh
cd ~/code/devland/FlussabwaertsOffenburg
npm install        # einmalig: Vite und Leaflet
npm run dev        # lokaler Server, Adresse steht in der Ausgabe (meist http://localhost:5173/)
```

Beenden mit Strg+C. Kartenkacheln (OpenStreetMap) kommen aus dem Netz, offline fehlt die Karte.

## Build

```sh
npm run build      # erzeugt dist/, läuft auch unter einem Unterpfad (relativer base)
npm run preview    # dist/ lokal ansehen
```

## Deployment

GitHub Actions baut bei jedem Push auf `main` die Seite (`npm ci`, `npm run build`) und veröffentlicht
nur `dist/` (`.github/workflows/deploy-pages.yml`,
[ADR 0007](docs/adrs/0007-project-home-github-repo-flussabwaertsoffenburg.md)).
Einmalig im Repo: **Settings → Pages → Source: GitHub Actions**.

## Daten

Strecken, Höhenmeter, Bahnverbindungen und Unterkünfte stammen aus den Quellen in `docs/recherche/`
(Stand Dezember 2026). Caddy-Fahrzeiten sind Routenplaner-Werte (OSRM), **alle Bahnzeiten sind
Schätzungen**. Werte mit „geschätzt“ oder „unsicher“ sind auf der Seite markiert. Vor der Tour auf
bahn.de mit dem echten Datum prüfen.

### Autozeiten neu berechnen

Die Auto-km und -Minuten ab Offenburg (Tabelle, Filter, Gesamt-Autostrecke) stehen in
`src/car-times.json`. Das Skript `scripts/car-times.mjs` erzeugt die Datei. Es fragt für jede Route
Offenburg → Start, Etappenort und Ziel sowie die Rundfahrt Start → Etappenort → Ziel → Offenburg beim
öffentlichen OSRM-Server ab (höchstens eine Anfrage pro Sekunde, nur Koordinaten). Es läuft **nur von
Hand**, nicht im Build. Nötig ist das nur, wenn sich Orte oder Koordinaten in `src/routes.js` ändern:

```sh
node scripts/car-times.mjs   # schreibt src/car-times.json, danach committen
```

## Lizenz

Code: MIT, siehe [LICENSE](LICENSE). Kartendaten: © OpenStreetMap-Mitwirkende, ODbL.
Leaflet: BSD-2-Clause (über npm, siehe `node_modules/leaflet/LICENSE`).

## Ideen und Runner

Neue Ideen landen als nummerierte Dateien in [docs/ideas/](docs/ideas/README.md). Eine zweite
Claude-Code-Sitzung, der **Runner**, setzt Ideen mit Status `Agent Ready` nacheinander um, die mit dem
höchsten Value zuerst ([ADR 0001](docs/adrs/0001-idea-backlog-with-runner-agent.md)):

```sh
cd ~/code/devland/FlussabwaertsOffenburg
claude
> /runner            # ein Lauf
> /loop 2h /runner   # über Nacht alle zwei Stunden
```

- Die Hauptsitzung (das normale Gespräch) legt Ideen ab, schreibt Akzeptanzkriterien, vergibt Value
  und `Agent Ready`, fragt bei Unklarem und schreibt selbst keinen Code
  ([ADR 0002](docs/adrs/0002-main-session-directs-the-backlog.md)).
- Der Runner entscheidet nichts und schreibt keine ADRs; bei offenen Fragen setzt er `Klärung nötig`.
  Er beginnt eine neue Idee nur, solange die Auslastung unter 80 % (5 h) und 60 % (Woche) liegt.
  Unter 50 % (5 h) setzt er bis zu drei Ideen ohne gemeinsame Dateien gleichzeitig über Sub-Agents um;
  zwei Runner auf einmal verhindert die Sperre `.runner/lock` ([ADR 0003](docs/adrs/0003-runner-parallel-waves-and-lock.md)).
- Er committet in kleinen Schritten, jeder Commit nennt die Idee; **pushen machst du.**
- Protokoll: [docs/ideas/RUNNER.md](docs/ideas/RUNNER.md) (in allen devland-Projekten gleich).
