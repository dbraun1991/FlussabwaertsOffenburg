# 0015: Papa und Mama rausnehmen — neutrale Rollen statt Familie

Status: Agent Ready · Value: 9 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: index.html, src/routes.js, src/main.js, src/style.css, scripts/car-times.mjs, docs/recherche/*.md (inkl. Umbenennung mama-road-assistance.md), README.md, AGENTS.md, .claude/statusline.py (nur falls sichtbarer Text), docs/ideas/README.md
Konflikte: –
Hängt ab von: –

## Idee

Diktat (wörtlich): „nimm bitte papa und mama raus, soweit es geht“

Das Repo ist öffentlich. Seite, Recherche und README sprechen von Papa, Mama, Vater, Mutter,
Eltern. Das soll so weit wie möglich neutral werden.

## Akzeptanzkriterien

- **Neutrale Rollen** statt Familie, einheitlich überall:
  - die beiden Radfahrer → „wir“ / „wir zwei“ / „zwei Radfahrer“
  - Mama als Road Assistance → **„Begleitfahrzeug“** bzw. „Road Assistance“ („mit Begleitfahrzeug“,
    „wer den Caddy fährt“), ohne Geschlecht
  - Eltern / Elternbesuch → „Besuch“ bzw. „Anreise am Fr 30.4.“
- Gilt für: sichtbaren Text der Seite (`index.html`, Strings in `src/*.js`, Tooltips, Spalten- und
  Abschnittsnamen, `aria-label`, `<title>`/`<meta>`), `docs/recherche/*.md`, `README.md`, `AGENTS.md`.
- **Auch Bezeichner und Dateinamen**, soweit sie im Repo sichtbar sind: z. B. `mama`, `mamaVorschlag`,
  `mamaGesamt`, `data-sort="mama"`, CSS-Klassen, Kommentare, und
  `docs/recherche/mama-road-assistance.md` → `docs/recherche/begleitfahrzeug.md` (per `git mv`; alle
  Links darauf angepasst, auch der GitHub-Link in `index.html`).
- **Nicht** geändert: Ideen- und ADR-Dateien (Diktate wörtlich, ADRs unveränderlich) außer dem
  Link-/Dateinamen in `docs/ideas/README.md`, falls nötig.
- Danach per grep prüfen (`papa|mama|vater|mutter|eltern|father|mother|parents`, ohne
  `docs/ideas/`, `docs/adrs/`, `node_modules/`, `dist/`): keine Treffer. Im Bericht nennen.
- Neue Formulierungen in korrektem Deutsch (Stil wie nach [Idee 0014](0014-rechtschreibpruefung.md)).
  Inhalt, Fakten, Bewertungen bleiben gleich. Seite funktioniert wie vorher (Sortierung, Filter,
  Sidebar, Karte). `npm run build` grün.

## Offene Fragen

## Umsetzung

(trägt der Runner ein)
