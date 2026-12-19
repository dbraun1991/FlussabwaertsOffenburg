# 0008: Recherche auf die Radtage Sa 1.5. und So 2.5.2027 umstellen

Status: Umgesetzt · Value: 10 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: docs/recherche/logistik.md, docs/recherche/flussradtouren.md, docs/ideas/README.md
Konflikte: –
Hängt ab von: –

## Idee

Diktat (wörtlich): „Da meine eltern am 30. über tag im zug sizen und erst gegen 15 uhr+ in
offenburg ankommen, wird dort keine tour stattfinden“

Die Radtage sind also **Sa 1.5.2027 (Feiertag) und So 2.5.2027**. [logistik.md](../recherche/logistik.md)
nimmt bisher Fr 30.4. + Sa 1.5. an, [flussradtouren.md](../recherche/flussradtouren.md) nennt an zwei
Stellen Fr 30.4./Sa 1.5.

## Akzeptanzkriterien

- Beide Recherche-Dateien gehen von Tag 1 = Sa 1.5.2027 (Feiertag), Tag 2 = So 2.5.2027 aus.
  Alle Stellen mit Fr 30.4. als Radtag sind korrigiert; Fr 30.4. erscheint nur noch als Anreisetag
  der Eltern (Ankunft Offenburg ca. 15 Uhr oder später).
- Radmitnahme-Kosten für Sa und So geprüft (BW-Nahverkehr: Sa/So/Feiertag ganztägig frei, laut
  vorhandener Quelle) und je Route angepasst.
- Der Abschnitt zum Feiertag behandelt jetzt das ganze Wochenende Sa 1.5./So 2.5.: Fahrplan
  (Feiertag/Sonntag), Freizeitexpress „Obere Donau“ an beiden Tagen, volle Radabteile, Übernachtung
  in der Nacht Sa → So.
- Rückweg am So 2.5. nach Offenburg für jede Top-3-Route und Variante aktualisiert (Sonntagsfahrplan,
  wo bekannt; sonst „unsicher“).
- **[Vorschlag]** Eine zusätzliche Variante je Top-3-Route: Fr 30.4. abends mit dem Caddy
  (nach Ankunft der Eltern gegen 15 Uhr) zum Start fahren und dort übernachten, Sa früh losradeln.
  Aufwand und Nutzen kurz bewerten; die Vergleichstabelle der Empfehlungen ergänzt.
- Keine Umbewertung der Top 3 nötig; falls sich durch Sa/So etwas an der Empfehlung ändert,
  wird das benannt.
- Quellen wie bisher; Unsicheres als unsicher markiert.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19. Lief vor [0007](0007-auswahlseite-alle-routen.md), das geparkt war. Die
Reihenfolge hat der Nutzer im Runner-Terminal entschieden.

**Geändert:**
- `docs/recherche/logistik.md`: Kopf mit Radtagen Sa 1.5./So 2.5. (Fr 30.4. nur Anreisetag der
  Eltern, Ankunft ca. 15 Uhr+). „Ergebnis“ der Radmitnahme umgestellt (beide Tage gratis).
  Abschnitt „Feiertag“ erweitert zu „Wochenende Sa 1.5./So 2.5.“: Fahrplan mit den belegten
  Wochenend-Angaben (Ringzug, RE 55, Murgtalbahn, Höllentalbahn), Freizeitexpress an beiden Tagen,
  volle Radabteile, Übernachtung Sa → So. In allen Variantentabellen Fr/Sa → Sa/So, Radkosten
  angepasst, Sonntagstakt als unsicher markiert. Neu: Variante (d) „Fr abends mit dem Caddy zum
  Start“ je Top-3-Route mit Bewertung, eine Tabelle dazu im Vergleich und der Satz, dass sich an der
  Empfehlung nichts ändert.
- `docs/recherche/flussradtouren.md`: drei Stellen mit Fr 30.4./Sa 1.5. auf Sa 1.5./So 2.5.
  umgestellt; Verweis auf Idee 0008.

**Selbsttest:** `npm run build` grün. Zu der Zeit lag der uncommittete Entwurf von 0007 im
Arbeitsverzeichnis, deshalb gab es eine `index.html`. Links: Die relativen Links zeigen auf
vorhandene Dateien; die neuen Wikipedia-Links antworten mit 200.

**Kriterien:**
- Tag 1 = Sa, Tag 2 = So in beiden Dateien; Fr nur noch als Anreisetag und in Variante (d): erfüllt
  (geprüft mit grep).
- Radmitnahme Sa/So aus der vorhandenen Quelle (bwegt-Karte) und je Route angepasst: erfüllt.
- Wochenend-Abschnitt (Fahrplan, Freizeitexpress, volle Radabteile, Nacht Sa → So): erfüllt.
- Rückweg So je Route und Variante: aktualisiert. Ein Sonntagstakt ist nur für einzelne Linien
  belegt, sonst steht „unsicher“ da.
- Variante (d) je Top-3-Route mit Aufwand/Nutzen, die Vergleichstabelle ergänzt: erfüllt.
- Top 3 und Empfehlung unverändert; das ist ausdrücklich benannt.

**Nicht geprüft:** Fahrplan weiterhin nicht abgefragt (siehe [0006](0006-bahnzeiten-mit-fahrplan-pruefen.md)).
Unterkünfte am Startort für (d) (Donaueschingen, Freudenstadt, Villingen) sind nicht recherchiert.
