# 0007: Auswahlseite — alle Routen auf einer Seite (Vite, lokal)

Status: Umgesetzt · Value: 9 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: package.json (neu), package-lock.json (neu), vite.config.js (neu), index.html (neu), src/ (neu), .gitignore, README.md, docs/ideas/README.md
Konflikte: ADR 0005 (kein Build-Schritt) — gelöst: abgelöst durch [ADR 0006](../adrs/0006-vite-dev-server-static-build-for-pages.md) (Vite)
Hängt ab von: Idee 0008

## Idee

Diktat (wörtlich): „können alle optionen auf die seite, dass er wählen kann ohne eine .md lesen zu
müssen? erstmal lokal mit vite server“

Mein Vater soll die Tour auswählen können, ohne die Recherche-Dateien zu lesen. Grundlage sind
[flussradtouren.md](../recherche/flussradtouren.md) und [logistik.md](../recherche/logistik.md).
Vorbild für Stil und Aufbau: `../Ges-use/` und `../ChristmasMarket/`.

## Akzeptanzkriterien

- Vite-Projekt nach [ADR 0006](../adrs/0006-vite-dev-server-static-build-for-pages.md): `npm run dev`
  startet die Seite lokal, `npm run build` ist grün und erzeugt ein `dist/`, das unter einem
  Unterpfad funktioniert (relativer `base`). `node_modules/` und `dist/` in `.gitignore`.
  Kein Framework; Bibliotheken nur, wo nötig (z. B. Leaflet für die Karte).
- Deutsch, gut lesbar auf Handy und Laptop.
- **Kopf:** worum es geht (Vater und ich, 2 Tage, max. 70 km/Tag, Quelle → Mündung, bisher Weser,
  Hase, Ems), Termin (Eltern kommen Fr 30.4.2027 nachmittags; Radtage Sa 1.5. (Feiertag) und So 2.5.2027).
- **Überblick:** alle 6 Routen (Donau, Kinzig, Neckar, Murg, Enz, Wutach) in einer Vergleichstabelle
  oder Karten-Übersicht: Strecke, Gesamt-km, 2 Etappen mit km, Höhenmeter, Belag, Anreise und
  Rückweg (Caddy / Bahn), Fortsetzbarkeit „Quelle → Mündung“. Die Top 3 des Runners sind als
  **Vorschlag** hervorgehoben, Murg und Enz als Ersatz, Wutach erkennbar schwächer.
- **Eine Karte** (OpenStreetMap) mit Start, Etappenort und Ziel jeder Route; Routen farbig
  unterscheidbar. Ein Klick auf eine Route in Karte oder Tabelle führt zu ihrem Abschnitt.
- **Je Route ein Abschnitt:** kurzer Text zu Landschaft und Highlights, Etappen, Für und Wider,
  empfohlene Logistik-Variante (bei den Top 3 aus logistik.md), Übernachtungsorte mit Link,
  Radmitnahme-Kosten.
- **Unsicherheit sichtbar:** geschätzte oder unsichere Werte (Bahnzeiten, Etappen-Höhenmeter)
  sind auf der Seite als „geschätzt“ / „unsicher“ markiert, nicht als Tatsache dargestellt.
  Hinweis, dass Bahnzeiten noch mit dem echten Fahrplan geprüft werden ([Idee 0006](0006-bahnzeiten-mit-fahrplan-pruefen.md)).
- Keine neuen Fakten: alles stammt aus den beiden Recherche-Dateien; Quellen-Links bleiben erhalten
  (z. B. in einem Quellen-Abschnitt pro Route oder am Ende).
- `README.md` erklärt den Start (`npm install`, `npm run dev`) und den Build.
- Die Seite trifft keine Entscheidung; sie endet mit der Frage „Welche Tour nehmen wir?“.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19.

**Ablauf:** Begonnen um 10:33. Während der Arbeit hat die Hauptsitzung committet (2ec5b17):
Dabei kam `Hängt ab von: Idee 0008` dazu, und die schon angelegten Dateien `package.json`,
`package-lock.json`, `vite.config.js` und `.gitignore` sind mit diesem Commit eingecheckt worden.
Der Nutzer hat im Runner-Terminal entschieden, 0007 zu parken, erst 0008 umzusetzen und dann 0007
fertigzustellen. Danach ist die Seite auf die Radtage Sa/So umgestellt worden.

**Geändert / neu:**
- `package.json`, `package-lock.json`, `vite.config.js` (`base: './'`, ADR 0006), `.gitignore`
  (`node_modules/`, `dist/`): bereits in 2ec5b17 enthalten, danach unverändert. Abhängigkeiten:
  `vite` (dev), `leaflet` 1.9.4.
- `index.html`: Kopf (worum es geht, Termin Fr 30.4. Anreise, Radtage Sa 1.5./So 2.5.), Hinweis
  zu „geschätzt“/„unsicher“ mit Verweis auf Idee 0006, Karte, Überblickstabelle, Abschnitt
  „Räder im Zug“ samt Wochenend-Hinweisen, Schluss „Welche Tour nehmen wir?“.
- `src/routes.js`: alle 6 Routen als Daten, nur aus den beiden Recherche-Dateien (Stand nach 0008).
- `src/main.js`: rendert Tabelle, Routenabschnitte und Leaflet-Karte (Kreismarker, Linien pro Route).
- `src/style.css`: Stil angelehnt an Ges-use, responsiv.
- `README.md`: Abschnitt „Auswahlseite starten“ (`npm install`, `npm run dev`, `npm run build`,
  `npm run preview`) und die neuen Dateien im Aufbau.

**Selbsttest:** `npm run build` grün (dist/ mit relativen Pfaden `./assets/…`). `npm run dev`
gestartet, die Seite antwortete mit HTTP 200.

**Kriterien:**
- Vite, `dev`/`build`, relativer `base`, gitignore, kein Framework, nur Leaflet: erfüllt. `dist/`
  unter dem Unterpfad `/radtour/` mit headless Chrome geladen: Seite und Karte rendern.
- Deutsch, Handy und Laptop: Screenshots bei 390 px und 1280 px geprüft. Die breite Tabelle
  scrollt seitlich in einem eigenen Container; die erste Spalte bleibt stehen.
- Kopf mit Zweck und Termin: erfüllt (nach der Änderung durch 0008: Sa/So).
- Überblick über alle 6 Routen mit allen geforderten Spalten. Top 3 als „Vorschlag 1–3“
  hervorgehoben, Murg/Enz „Ersatz“, Wutach „schwächer“ (grau). Erfüllt.
- Karte mit Start, Etappenort und Ziel je Route, farbig; Ersatz/schwächer gestrichelt.
  Klick auf Linie oder Punkt sowie auf den Fluss in Tabelle oder Legende springt zum Abschnitt.
- Je Route ein Abschnitt mit Text, Etappen, Für/Wider, empfohlener Logistik (Top 3, mit allen
  Varianten inkl. (d)), Übernachtung mit Links (Top 3), Radmitnahme-Kosten: erfüllt. Für Murg,
  Enz und Wutach gibt es in der Recherche keine Unterkünfte; die Seite sagt das.
- Unsicherheit sichtbar: Badges „geschätzt“ und „unsicher“ (30 bzw. 32 Stück), Hinweis auf
  Idee 0006 oben: erfüllt.
- Keine neuen Fakten, Quellen-Links pro Route: erfüllt. **Ausnahme:** Die Koordinaten der
  Kartenpunkte stehen nicht in der Recherche. Start und Ziel stammen aus den OSRM-Links dort; für
  die Etappenorte (Fridingen, Hausach, Sulz, Forbach, Ruhestein, Besigheim, Hinterzarten) sind es
  Ortsmitten nach eigenem Wissen. Die Linien sind Luftlinien, und die Seite sagt das.
- README mit Start und Build: erfüllt.
- Endet mit „Welche Tour nehmen wir?“, keine Entscheidung: erfüllt.

**Nicht geprüft:** Klicks auf der Karte nicht interaktiv im Browser getestet, nur der Code und das
Rendern (headless). Die Kartenkacheln kommen live von tile.openstreetmap.org; offline gibt es
keine Karte.
