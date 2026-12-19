# 0015: Papa und Mama rausnehmen — neutrale Rollen statt Familie

Status: Umgesetzt · Value: 9 · Stand: 2026-12-19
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

2026-12-19, **ausnahmsweise von der Hauptsitzung** umgesetzt (Nutzer: „setze die idee selbst um, wir sind
über dem runner limit“).

- Rollen: „wir zwei“ (Radfahrer), „Begleitfahrzeug (Road Assistance)“ / „die Begleitung“, „Anreise“ /
  „Besuch“. Kopf der Seite: „Termin: Anreise am Fr 30.4.2027 nachmittags“.
- `docs/recherche/mama-road-assistance.md` → `docs/recherche/begleitfahrzeug.md` (`git mv`); Links in
  `index.html`, `src/routes.js`, `flussradtouren.md`, `docs/ideas/README.md` angepasst.
- Bezeichner: `mama` → `begleit`, `mamaVorschlag` → `begleitVorschlag`, `mamaGesamt` → `begleitGesamt`,
  `mamaBlock` → `begleitBlock`, CSS `.mama*` → `.begleit*`, `data-sort="begleit"`, `#begleit-vorschlag`.
- Texte: `index.html`, `src/main.js`, `src/routes.js`, `src/style.css` (Kommentar), `scripts/car-times.mjs`
  (Kommentar), `docs/recherche/{begleitfahrzeug,flussradtouren,logistik}.md`, `README.md`, `AGENTS.md`
  (dort auch die Regel: nur Rollen, keine Familie).
- grep `papa|mama|vater|mutter|eltern|father|mother|parents` außerhalb `docs/ideas/`, `docs/adrs/`: keine
  Treffer außer den Dateinamen von ADR 0004 und Idee 0003 in Links und `parents=True` in `statusline.py` (Python).
  Im Build (`dist/`) keine Treffer.
- Nicht geändert: Ideen- und ADR-Texte (Diktate wörtlich, ADRs unveränderlich). Dort stehen die Begriffe weiter.
- `npm run build` grün. Sortierschlüssel `begleit` in `main.js` passt zu `data-sort`.
