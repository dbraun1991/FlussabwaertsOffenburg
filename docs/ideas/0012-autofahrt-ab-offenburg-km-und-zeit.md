# 0012: Autofahrt ab Offenburg — km und Fahrzeit zu Start und Ziel, Radius wie Triathlonium

Status: Agent Ready · Value: 8 · Stand: 2026-12-19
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

(trägt der Runner ein)
