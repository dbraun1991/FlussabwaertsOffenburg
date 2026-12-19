# 0003: Mama als Road Assistance — welche Tour passt, was macht sie unterwegs?

Status: Umgesetzt · Value: 9 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19, aus [Idee 0001](0001-elternbesuch-radtour-grundidee.md)
Berührt: docs/recherche/mama-road-assistance.md (neu), docs/recherche/flussradtouren.md (nur Top-3-Abschnitt), src/routes.js, src/main.js, src/style.css, index.html, docs/ideas/README.md
Konflikte: ADR 0004 (Transport) — gelöst: Caddy bleibt das Fahrzeug, jetzt mit Mama am Steuer als Begleitfahrzeug; Bahnvarianten bleiben als Alternative
Hängt ab von: –

## Idee

Diktat (wörtlich): „Ergänze, dass meine mutter Road assistance sein könnte - welche tour wäre für sie
gut? ideen für Museen oder ähnliches. ggf. auch ausgehend von dem Ort der übernachtung (mitte) wenn
Sie uns zum start bringt - was könnte sie dort tun bzw. am zielort?“

Meine Mutter begleitet die Tour mit dem Caddy: bringt uns (samt Rädern) zum Start, verbringt die Tage
in der Gegend, trifft uns abends am Etappenort (Übernachtung, Mitte) und holt uns am Ziel ab.
Damit entfällt die Bahn für Hin- und Rückweg. **[Vorschlag]** Annahme: Sie fährt den Caddy mit
Radanhänger; ohne Anhänger wäre zu prüfen, ob zwei Räder in den Caddy passen.

## Akzeptanzkriterien

- `docs/recherche/mama-road-assistance.md` bewertet **alle 6 Routen** kurz und die **Top 3**
  ausführlich danach, wie gut sie mit Mama als Begleitfahrzeug funktionieren:
  - Ablauf Sa/So mit Autozeiten: Offenburg → Start (Sa früh), Start → Etappenort, Etappenort →
    Start von Tag 2 (falls nötig), Ziel → Offenburg (So). Zeiten per OSRM wie in den anderen
    Dateien, verlinkt.
  - Was sie **am Startort** (Sa vormittag), **am Etappenort / in der Mitte** (Sa nachmittag, So
    vormittag) und **am Zielort** (So nachmittag) tun kann: Museen, Klöster, Altstädte, Gärten,
    Aussichtspunkte, Cafés, Thermen, kurze Spaziergänge. Pro Ort 2–4 Ideen mit Link.
  - **Öffnungszeiten am Sa 1.5.2027 (Feiertag) und So 2.5.2027** geprüft oder, wo unbekannt,
    als „unsicher“ markiert; Hinweis auf Saisonbeginn (viele Museen öffnen erst im Mai).
  - Treffpunkte: wo sie uns unterwegs sehen kann (Mittagspause an der Strecke, Parkplatz nah am Radweg).
- Am Ende ein **[Vorschlag]**: welche Tour mit Mama als Road Assistance am besten passt, begründet
  (Fahrzeiten für sie, Angebot an den drei Orten, Parken). Ob sich dadurch die Top 3 ändern, ist benannt.
- Auf der Seite: je Route ein kurzer Block „Mama als Road Assistance“ (Ablauf, 2–3 Ideen je Ort,
  Fahrzeiten), Daten in `src/routes.js`. Die Seite erklärt oben, dass es zwei Varianten gibt:
  mit Mama im Caddy oder mit der Bahn. Sidebar und Karte funktionieren weiter.
- Unsicheres als unsicher markiert, Quellen verlinkt, keine privaten Daten. `npm run build` grün.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19.

**Geändert:**

- `docs/recherche/mama-road-assistance.md` (neu): Kurzbewertung aller 6 Routen (Tabelle mit Autowegen,
  Angebot, Urteil), Top 3 ausführlich (Ablauf-Tabelle mit OSRM-Zeiten, Ideen für Start / Mitte / Ziel
  mit Link und Öffnungszeiten für Sa 1.5. / So 2.5.2027, Treffpunkte), die anderen drei kurz,
  **[Vorschlag]** am Ende, offene Punkte.
- `docs/recherche/flussradtouren.md`: im Top-3-Abschnitt ein Absatz „Mit Mama als Road Assistance“
  (Top 3 ändern sich nicht).
- `src/routes.js`: `mama` (je Route: Kurzurteil, Fahrten mit OSRM-Link, 2–3 Ideen je Ort, Treffpunkte)
  und `mamaVorschlag`.
- `src/main.js`: Block „Mama als Road Assistance“ in jedem Routenabschnitt; Vorschlag im Abschnitt
  „Welche Tour nehmen wir?“.
- `index.html`: Absatz „Zwei Varianten“ (mit Mama im Caddy oder mit der Bahn) im Kopf, Fußzeile mit Link auf die neue Recherche.
- `src/style.css`: Stil für den Block.

**Ergebnis [Vorschlag]:** Mit Mama passt die Donau am besten (kurze Wege für Mama, stärkstes Angebot,
die lange Bahn-Rückfahrt entfällt). Dahinter Neckar und Enz. Die Top 3 ändern sich nicht. Die Kinzig
verliert ihren Vorteil „ohne Auto“.

**Test:** `npm run build` grün. Seite headless in Chrome (`vite preview`) gerendert: 6 Blöcke „Mama als
Road Assistance“, 6 Routen in der Sidebar, Karte mit allen Markern, keine rohen `{g}`/`{u}`-Marken;
Screenshot (breit) geprüft. Relative Links der geänderten Dateien geprüft. Externe Links per HTTP
geprüft; 404er durch erreichbare Quellen ersetzt. Das Unimuseum Tübingen war beim Test nicht
erreichbar (Link bleibt, so markiert); hochschwarzwald.de und familienausflug.info blocken
automatische Abrufe (403/429).

**Kriterien:**

- Alle 6 Routen kurz, Top 3 ausführlich: Tabelle „Kurzbewertung“ + Abschnitte Donau, Enz, Neckar ✓.
- Ablauf Sa/So mit Autozeiten per OSRM, verlinkt: Fahrten über `routing.openstreetmap.de` (FOSSGIS-OSRM)
  berechnet, Links wie in den anderen Dateien ✓. Etappenort → Start Tag 2 entfällt bei allen Routen
  (gleicher Ort), so vermerkt.
- Was sie an Start / Mitte / Ziel tun kann, 2–4 Ideen je Ort mit Link: Top 3 je 2–3 ✓.
- Öffnungszeiten Sa 1.5. / So 2.5.2027: aus Angaben von 2024–2026 abgeleitet, je Ort vermerkt, sonst
  „unsicher“; Hinweis auf Saisonbeginn ✓.
- Treffpunkte: je Top-3-Route Mittagstreffen an der Strecke ✓. Parkplätze nah am Radweg sind nur am
  Knopfmacherfelsen belegt, sonst „nicht recherchiert“ (offener Punkt).
- [Vorschlag] am Ende mit Begründung (Fahrzeiten, Angebot, Parken) und Aussage zu den Top 3 ✓.
- Seite: Block je Route (Ablauf, 2–3 Ideen je Ort, Fahrzeiten), Daten in `src/routes.js`, oben
  Erklärung der zwei Varianten; Sidebar und Karte funktionieren ✓.
- Unsicheres markiert, Quellen verlinkt, keine privaten Daten, Build grün ✓.

**Nicht geprüft:** Alle Öffnungszeiten stammen aus Auszügen von Suchergebnissen. Die Seiten wurden
nicht direkt gelesen, und die Saisonpläne für 2027 gibt es noch nicht. Schmale Ansicht (Handy) nur im
DOM geprüft, nicht im Screenshot. Ob Mama den Caddy fahren darf, ist offen; das Zimmer für eine dritte
Person ist in `logistik.md` noch nicht eingerechnet (beides in der Recherche als offene Punkte).
