# 0014: Rechtschreibprüfung von Seite und Recherche

Status: Agent Ready · Value: 8 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: index.html, src/routes.js, src/main.js, docs/recherche/*.md, README.md, docs/ideas/README.md
Konflikte: –
Hängt ab von: Idee 0013 (gleiche Dateien)

## Idee

Diktat (wörtlich): „dazu bitte einmal rechtschreibprüfung“ (im Anschluss an Idee 0013)

Einmal alle deutschen Texte, die Menschen lesen, auf Rechtschreibung, Grammatik und Tippfehler prüfen.

## Akzeptanzkriterien

- Geprüft: alle sichtbaren Texte der Seite (`index.html`, Text-Strings in `src/routes.js` und
  `src/main.js`, auch Tooltips, Legenden, `aria-label`, `title`, `<meta name="description">`),
  alle Dateien in `docs/recherche/` und `README.md`.
- Korrigiert werden Rechtschreibung, Grammatik, Zeichensetzung, Tippfehler und uneinheitliche
  Schreibweisen (z. B. „Etappenort“, „Radanhänger“, Zahlen mit Einheit „60 km“, „ca.“,
  deutsche Anführungszeichen „…“, Gedankenstrich –, Uhrzeiten). Umlaute statt ae/oe/ue im Text.
- **Nicht** geändert: wörtliche Zitate (Diktate), Eigennamen, Linien- und Zugnamen, Titel von
  Quellen, URLs, Code-Bezeichner, Ideen- und ADR-Dateien. Inhalt und Bewertungen bleiben gleich.
- Ein Werkzeug darf helfen (z. B. `hunspell -d de_DE`, `aspell -l de`, falls vorhanden); ohne
  Werkzeug sorgfältig von Hand. Im Umsetzungsbericht: Liste der Korrekturen (Datei, alt → neu)
  oder Anzahl je Datei bei vielen gleichartigen.
- `npm run build` grün; die Seite sieht danach gleich aus (keine kaputten Template-Marker wie
  `{g}…{/g}`, `{u}…{/u}`).

## Offene Fragen

## Umsetzung

(trägt der Runner ein)
