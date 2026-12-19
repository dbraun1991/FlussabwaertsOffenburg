# 0012: Autofahrt ab Offenburg — km und Fahrzeit zu Start und Ziel, Radius wie Triathlonium

Status: Umgesetzt · Value: 8 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: scripts/car-times.mjs (neu), src/car-times.json (neu), src/routes.js, src/main.js, src/style.css, index.html, README.md, docs/ideas/README.md
Konflikte: –
Hängt ab von: Idee 0003 (gleiche Dateien; deren Orte zuerst)

## Idee

Diktat (wörtlich): „bei triathlonium gibt es ein zeit bzw. kilometer radius. hier nur für auto. meine
eltern müssen bereits viel reisen. wie weit ist der startpunkt jeweils von offenburg per auto“

Die Eltern sitzen am Fr schon lange im Zug; die Autofahrten am Wochenende sollen kurz bleiben.
Bisher stehen nur Minuten aus einzelnen OSRM-Links in den Texten, keine km, nicht einheitlich.
Vorbild: Triathlonium (Idee 0023, `scripts/car-times.mjs`, ADR-0022), dort Fahrzeit-Filter und
Kartenradius ab Duisburg.

## Akzeptanzkriterien

- `scripts/car-times.mjs` (Node, ohne Abhängigkeit) holt per OSRM
  (`router.project-osrm.org`, höchstens 1 Anfrage/s, generischer User-Agent ohne persönliche Daten,
  nur von Hand, nie im Build/CI) für **jede Route** Auto-km und -Minuten ab **Offenburg Bahnhof**
  zu **Start**, **Etappenort** und **Ziel** (Koordinaten aus `src/routes.js`). Ergebnis eingecheckt
  in `src/car-times.json`, ganzzahlig. Bei OSRM-Fehler nichts raten: `Klärung nötig` mit Meldung.
- Daraus pro Route: **Gesamt-Autostrecke fürs Wochenende** in zwei Varianten:
  (1) Mama als Road Assistance ([Idee 0003](0003-recherche-ausfluege-mutter.md)): Offenburg → Start → Etappenort → Ziel → Offenburg;
  (2) Caddy-Variante aus logistik.md (z. B. 2 × Start). Mit Hinweis „ohne Anhänger/Verkehr; mit
  Radanhänger eher 10–20 % länger“.
- **Auf der Seite:**
  - Vergleichstabelle: Spalten „Auto bis Start“ und „Auto ab Ziel“ (km + min) und die Gesamt-
    Autozeit für Variante (1); danach sortierbar.
  - Ein Filter „Autofahrt zum Start höchstens …“ (z. B. 45 / 60 / 90 min / alle) wie bei
    Triathlonium; ausgefilterte Routen in Tabelle, Karte und Sidebar ausgegraut, nicht entfernt.
  - Karte: Offenburg als eigener Marker; **Radius-Ringe** um Offenburg (z. B. 50 / 100 km
    Luftlinie, beschriftet als Luftlinie) als Orientierung.
  - Die alten Minuten-Angaben in den Texten widersprechen den neuen Werten nicht (angleichen
    oder auf die Tabelle verweisen).
- README nennt das Skript und wie man es neu laufen lässt. `npm run build` grün.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19.

**Geändert:**

- `scripts/car-times.mjs` (neu): Node, keine Abhängigkeit, nach dem Vorbild von Triathlonium. Liest
  `OFFENBURG` und Start / Etappenort / Ziel aus `src/routes.js` und fragt `router.project-osrm.org`
  ab: höchstens 1 Anfrage/s, generischer User-Agent, nur Koordinaten. Pro Route sind das Offenburg →
  Start, Etappenort, Ziel sowie Start → Etappenort → Ziel → Offenburg. Jeder OSRM-Fehler bricht ab.
  Nur von Hand, nicht im Build.
- `src/car-times.json` (neu): Ergebnis, ganzzahlig (km, min), 36 Fahrten, alle ohne Fehler.
- `src/routes.js`: `caddyVariante` je Route (aus logistik.md: Donau (a) als Plan B, Enz (b) Ziel,
  Neckar (a), Kinzig Plan B Start; Murg/Wutach ohne Logistik-Recherche → 2 × Start wie im Beispiel,
  als „nicht in logistik.md“ markiert). Hinweg-Texte von Murg und Wutach um die Zeit zum
  Kartenpunkt ergänzt (Ruhestein 48 min, Hinterzarten 72 min), damit sie der Tabelle nicht widersprechen.
- `src/main.js`: drei Tabellenspalten „Auto bis Start“, „Auto ab Ziel“, „Auto gesamt mit Mama“ (km + Zeit),
  sortierbar per Klick auf die Überschrift (auf-/absteigend, `aria-sort`; „Fluss“ = Vorschlags-Reihenfolge);
  je Route „Autostrecke fürs Wochenende“ mit (1) Mama-Rundfahrt und (2) Caddy-Variante, mit dem Hinweis
  zum Anhänger; Filter 45 / 60 / 90 min / alle graut Tabellenzeile, Karte (Linie und Marker), Sidebar
  und Legende aus; Ringe 50 / 100 km um Offenburg, beschriftet „Luftlinie“.
- `index.html`: Filter über der Karte, Sortierknöpfe im Tabellenkopf, Erklärsätze zu Ringen und Autospalten.
- `src/style.css`: Filter, Sortierknöpfe, ausgegraute Routen, Ring-Beschriftung.
- `README.md`: Skript in „Aufbau“ und Abschnitt „Autozeiten neu berechnen“.

**Test:** `npm run build` grün. Headless in Chrome (`vite preview`) mit einer Testseite (nur in `dist/`,
danach gelöscht): Filter 60 min und Sortieren nach „Auto gesamt mit Mama“ ergeben die Reihenfolge Kinzig,
Murg, Wutach, Neckar, Enz, Donau, ausgegraut Donau, Enz, Neckar, Wutach. Ausgegraut sind 4 Zeilen,
4 Sidebar-Einträge und 16 Kartenebenen (4 × Linie + 3 Marker), dazu die Info „2 von 6 Routen
innerhalb 60 min“. Die Spalte zeigt `aria-sort="ascending"`. Screenshots breit (1300 px) und schmal
(400 px): Ringe und Beschriftungen sichtbar, Filter umbrechend.

**Kriterien:**

- Skript nach Vorgabe, Ergebnis eingecheckt, ganzzahlig, kein OSRM-Fehler ✓.
- Gesamt-Autostrecke je Route in zwei Varianten mit Anhänger-Hinweis ✓ (z. B. Donau: mit Mama
  361 km · 5:54 h, Caddy (a) 190 km · 3:10 h).
- Tabelle: Auto bis Start / ab Ziel (km + min) und Gesamt mit Mama, sortierbar ✓.
- Filter 45 / 60 / 90 / alle, Ausgefiltertes ausgegraut in Tabelle, Karte und Sidebar ✓.
- Karte: Offenburg-Marker (gab es schon), Ringe 50 / 100 km, „Luftlinie“ beschriftet ✓.
- Alte Minuten-Angaben: Die OSRM-Demo-Werte stimmen mit den bisherigen Werten (FOSSGIS-OSRM) überein
  (z. B. 95 / 80 / 84 / 51 min zum Start, 154 / 107 / 106 min zum Ziel). „Auto ab Ziel“ ist wie die
  alten Texte Offenburg → Ziel gerechnet; die Mama-Rundfahrt rechnet Ziel → Offenburg wie ihr Ablauf
  (±2 min). Murg- und Wutach-Text angeglichen ✓.
- README nennt Skript und Aufruf, Build grün ✓.

**Nicht geprüft:** Bedienung mit Tastatur und Screenreader nur über Markup (`button`, `aria-sort`,
`aria-live`), nicht mit echtem Screenreader. Im echten Browser nicht von Hand geklickt, nur headless.
`docs/recherche/*.md` enthält weiterhin nur die alten Minuten (nicht in `Berührt`).
