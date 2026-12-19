# 0003: Mama als Road Assistance — welche Tour passt, was macht sie unterwegs?

Status: In Arbeit (Runner, 2026-12-19 13:00) · Value: 9 · Stand: 2026-12-19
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

(trägt der Runner ein)
