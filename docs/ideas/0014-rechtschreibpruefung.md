# 0014: Rechtschreibprüfung von Seite und Recherche

Status: Umgesetzt · Value: 8 · Stand: 2026-12-19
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

Runner, 2026-12-19.

**Werkzeug:** `hunspell` ist nicht installiert, `aspell` hat kein deutsches Wörterbuch. Darum wurde
von Hand geprüft, mit zwei Hilfen:

1. Ein Musterskript über alle geprüften Dateien. Es sucht nach „60km“, „ - “ als Strich, „ca“ ohne
   Punkt, geraden Anführungszeichen, Leerzeichen vor Satzzeichen, doppelten Wörtern, ae/oe/ue,
   „z.B.“ und Co., „...“ und Zahlbereichen mit Bindestrich statt „–“. Ergebnis: nur Fehlalarme
   (URLs, Dateinamen, Code, Eigennamen wie „Donaueschingen“).
2. Eine Wortliste (2165 verschiedene Wörter): Die 1228 seltenen (höchstens 2×) und danach die häufigen
   wurden einzeln durchgesehen. Ergebnis: kein falsch geschriebenes Wort.

Dazu wurden `logistik.md`, `mama-road-assistance.md` und `README.md` ganz gelesen.
`flussradtouren.md`, `index.html` und `src/routes.js` waren in diesem Lauf schon gelesen.

**Korrekturen (Datei, alt → neu):**

- `src/routes.js`, `docs/recherche/logistik.md`: „Feiertagmorgen“ → „Feiertagsmorgen“ (1× + 3×, Fugen-s wie
  „Feiertagstakt“).
- `src/routes.js` (25×), `docs/recherche/mama-road-assistance.md` (15×): „Sa vormittag / Sa nachmittag /
  So vormittag / So nachmittag“ → „Sa Vormittag …“ (Tageszeit nach Wochentag groß, wie „heute
  Vormittag“; vorher uneinheitlich neben „Sa Mittag“). Adverbien wie „Sa früh“, „So mittags“ bleiben.
- `docs/recherche/logistik.md`: „der Caddy fährt ohnehin nach Villingen und fährt von dort zurück“ →
  „… und von dort zurück“ (doppeltes Verb).
- `docs/recherche/mama-road-assistance.md`:
  - „Altstadt mit Bach-durchflossener Kaiserstraße“ → „Altstadt mit der von einem Bach durchflossenen Kaiserstraße“
  - „Ob nur mit Führung, widersprechen sich die Quellen.“ → „Ob man es nur mit Führung besichtigen kann,
    ist in den Quellen widersprüchlich.“
  - „… und Heuneburg haben … an beiden Tagen offen“ → „… sind … an beiden Tagen geöffnet“
  - „Feiertage 10–17 laut Verzeichnis“ → „Feiertage 10–17 Uhr laut Verzeichnis“; Alpirsbach „10–17:30,
    So/Feiertag 11–17:30“ → mit „Uhr“
  - „Ob am So 2.5. schon öffentliche Fahrten sind“ → „… stattfinden“
  - „Kinder unter 12 nicht erlaubt“ → „Kinder unter 12 Jahren haben keinen Zutritt“
- `src/main.js`: Filtertext „innerhalb 60 min“ → „innerhalb von 60 min“.

**Ohne Befund:** `index.html`, `README.md`, `docs/recherche/flussradtouren.md`. Radweg-Namen sind im
Fließtext einheitlich (Donauradweg, Enztalradweg, Neckartal-Radweg, Kinzigtal-Radweg); abweichende
Schreibweisen stehen nur in Quellentiteln und bleiben.

**Nicht geändert (bewusst):** „Rechne mit Höhenmetern …“ in `flussradtouren.md` (Duzform, aber korrekt).
Inhaltlicher Widerspruch in `mama-road-assistance.md`: „Mama fährt … alle zum Start“ gegenüber der Annahme
„die langen Fahrten fährt einer von uns“. Das ist keine Rechtschreibung, darum offen gelassen
(Hauptsitzung: ggf. neue Idee).

**Test:** `npm run build` grün. In `routes.js` sind 117 `{g}`/`{u}`-Marker geöffnet und 117 geschlossen,
nichts verschachtelt. Die Seite headless gerendert: 6 Mama-Blöcke, 6 Sidebar-Routen, Karte vollständig,
keine rohen Marker im DOM. Keine Links geändert.
