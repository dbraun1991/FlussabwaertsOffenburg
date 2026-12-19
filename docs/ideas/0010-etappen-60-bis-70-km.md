# 0010: Etappen auf 60–70 km pro Tag auslegen

Status: Umgesetzt · Value: 10 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: docs/recherche/flussradtouren.md, docs/recherche/logistik.md, src/routes.js, index.html, docs/ideas/README.md
Konflikte: –
Hängt ab von: –

## Idee

Diktat (wörtlich): „Die etappen sollten zwischen 60 und 70 km liegen. meist hatten wir am ende gegen
80 km / Tag auf dem Tacho. 50km sind eher zu wenig.“

Bisher war nur „höchstens 70 km“ vorgegeben, darum sind viele Etappen zu kurz (Donau 2 × ca. 45 km,
Kinzig 49 + 41 km, Murg ca. 40 + 47 km). Geplant werden soll **60–70 km pro Tag**; mit Umwegen,
Abstechern und Weg zum Bahnhof/Quartier werden daraus erfahrungsgemäß ca. 80 km auf dem Tacho.

## Akzeptanzkriterien

- Für **alle 6 Routen** in [flussradtouren.md](../recherche/flussradtouren.md) zwei Etappen mit je
  **60–70 km** (Radweg-km laut Quelle). Wo die bisherige Strecke zu kurz ist, wird sie **flussabwärts
  verlängert** (z. B. Donau über Sigmaringen hinaus, Kinzig bis zur Mündung bei Kehl, Murg bis zur
  Mündung) oder, wenn sinnvoll, der Start näher an die Quelle gelegt. Neuer Etappenort und neues
  Ziel mit Quelle.
- Geht das bei einer Route nicht (Fluss zu kurz, kein sinnvoller Etappenort), steht das klar da;
  die Route rutscht in der Bewertung nach unten.
- Hinweis in der Datei: geplant 60–70 km, real meist ca. 80 km am Tag.
- Top 3 **[Vorschlag]** neu bewertet und begründet; Änderungen gegenüber vorher benannt.
- [logistik.md](../recherche/logistik.md) für die (neuen) Top 3 auf die neuen Etappenorte und
  Ziele angepasst: Rückweg am So 2.5. nach Offenburg, Caddy-Varianten, Übernachtung am neuen
  Etappenort (2–3 Vorschläge mit Link).
- `src/routes.js` übernimmt die neuen Werte, sodass Seite, Karte (Start/Etappenort/Ziel) und
  Vergleichstabelle stimmen; im Kopf der Seite steht „60–70 km am Tag“ statt „höchstens 70 km“.
- Unsicheres als unsicher markiert, Quellen verlinkt. `npm run build` grün.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19. `index.html` kam dazu (nicht in `Berührt`, aber vom Kriterium „im Kopf der Seite“
verlangt); vor dem Ändern in die Sicherung aufgenommen.

**Ergebnis je Route (Radweg-km laut Quelle):**

| Route | vorher | jetzt | 60–70 km? |
|---|---|---|---|
| Donau | Donaueschingen → Fridingen → Sigmaringen, 2 × ca. 45 | Donaueschingen → **Beuron** ca. 60 → **Riedlingen** 63,9 | ja |
| Enz | Enzklösterle → Pforzheim → Besigheim, 46–60 + 58 | **Bad Wildbad → Enzquelle** → Pforzheim 60,1 → **Walheim** 59,4 | ja, knapp; 60,1 km nur aus Suchergebnis-Auszug |
| Neckar | Villingen → Sulz ca. 55 → Tübingen ca. 58 (oder nur bis Horb) | Villingen-Schwenningen → Sulz 54,6 → Tübingen 55,5; Horb-Variante entfällt | nein, knapp darunter; keine passende Aufteilung (Horb: 75 + 35,6) |
| Kinzig | Freudenstadt → Hausach 48,9 → Offenburg 40,9 | → Hausach 48,9 → Offenburg → **Kehl** ca. 60 | nein, Fluss zu kurz (ca. 109 km) |
| Murg | Ruhestein → Forbach → Mündung, ca. 40 + 47 | unverändert | nein, höchstens ca. 90 km |
| Wutach | Hinterzarten → Stühlingen 60,1 → Waldshut 25–30 | unverändert, Hochrhein-Verlängerung ohne Länge | nein, Tag 2 zu kurz |

**Top 3 [Vorschlag] neu:** Donau, **Enz** (vom Ersatz aufgestiegen), Neckar. Kinzig fällt auf Ersatz,
Murg auf „schwächer“. Begründung und Änderungsliste in `flussradtouren.md` → „Empfehlung“.

**Geändert**
- `docs/recherche/flussradtouren.md`: Titel und Hinweis „geplant 60–70 km, real meist ca. 80 km“;
  Vergleichstabelle (Etappen, Gesamtlänge, Höhenmeter, Caddy-Zeiten Riedlingen 154 min, Bad Wildbad
  80 min, Walheim 107 min per OSRM, Bahn); je Fluss ein Punkt „Etappen 60–70 km“; Empfehlung neu mit
  Liste der Änderungen; Quellen 31–35.
- `docs/recherche/logistik.md`: Donau mit Etappenort Beuron (3 Unterkünfte) und Ziel Riedlingen,
  Varianten (a)–(d) neu gerechnet; **Enz neu als Route 2** mit Varianten (a)–(d), Empfehlung
  (b) Caddy nach Walheim, Übernachtung Pforzheim (3 Vorschläge); Neckar ohne Horb-Variante; Kinzig
  als Ersatz; Vergleichstabellen neu.
- `src/routes.js`: neue Werte, Ränge und Kartenpunkte (Beuron, Riedlingen, Bad Wildbad, Walheim,
  Kehl), Enz mit Logistik und Unterkünften; Reihenfolge = neue Bewertung.
- `index.html`: Kopf „60–70 km am Tag (auf dem Tacho meist ca. 80)“, Meta-Beschreibung,
  Überblickstext mit neuer Reihung, Hinweis zu Variante (d).

**Selbsttest:** `npm run build` grün.

**Geprüft:** Build in Headless Chrome unter einem Unterpfad gerendert: 6 Routen in neuer Reihenfolge
(Donau/Enz/Neckar top, Kinzig Ersatz, Murg/Wutach schwächer), Sidebar entsprechend, „60–70 km am
Tag“ im Kopf, 25 Kartenobjekte (Offenburg + 6 × 3 Punkte + 6 Linien). 47 neue/geänderte Links
abgerufen: alle 200 außer hotels.com (429) und booking.com (202, Bot-Abwehr), beide nicht
automatisch prüfbar.

**Nicht geprüft / unsicher:** Bahnzeiten weiter geschätzt (Idee 0006). Enz Tag 1 (60,1 km) und der
Anstieg zur Quelle nur aus einem Suchergebnis-Auszug; Höhenmeter unbekannt. Kartenkoordinaten der
neuen Orte sind Ortsmitten bzw. Bahnhöfe aus eigenem Wissen. Parken in Riedlingen, Bad Wildbad und
Walheim (Preis, Nacht) nicht gefunden. Kinzig: Zug Kehl → Offenburg nicht recherchiert.
