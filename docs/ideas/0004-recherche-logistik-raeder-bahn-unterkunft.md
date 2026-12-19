# 0004: Recherche — Logistik: Hin- und Rückweg, Übernachtung

Status: Umgesetzt · Value: 7 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19, aus [Idee 0001](0001-elternbesuch-radtour-grundidee.md)
Berührt: docs/recherche/logistik.md (neu), docs/ideas/README.md
Konflikte: ADR 0004 (Transport) — gelöst: eigene Räder, Caddy mit Radanhänger, Bahn mit Rad
Hängt ab von: Idee 0002

## Idee

Für die Top-3-Routen aus [0002](0002-recherche-flussradtouren.md) klären, wie wir zum Start und vom
Ziel zurück kommen und wo wir übernachten. Vorgaben: [ADR 0004](../adrs/0004-transport-caddy-trailer-father-bike-by-train.md)
(Vaters Rad kommt per Bahn nach Offenburg, mein Caddy mit Radanhänger, eigene Räder).

## Akzeptanzkriterien

- `docs/recherche/logistik.md` vergleicht für jede Top-3-Route mindestens diese Varianten:
  (a) Caddy mit Rädern zum Start, radeln, mit der Bahn samt Rädern zurück zum Caddy;
  (b) Caddy zum Ziel, mit der Bahn zum Start, radeln zum Caddy;
  (c) ganz ohne Caddy, mit der Bahn ab und bis Offenburg.
  Für jede Variante: Fahr- und Bahnzeiten, Umstiege, Kosten der Radmitnahme (Nahverkehr BW,
  ggf. Fernverkehr mit Reservierung), Parken des Caddy über Nacht.
- Hinweise zum Feiertag Sa 1.5.2027: Fahrplan, volle Züge mit Rädern, offene Unterkünfte.
- Pro Route 2–3 Übernachtungsmöglichkeiten am Etappenort (radfreundlich, z. B. Bett+Bike), mit
  ungefährem Preis und Link; keine Buchung.
- Eine **[Vorschlag]**-Empfehlung pro Route, welche Variante am wenigsten Aufwand macht.
- Jede Angabe mit Quelle; Unsicheres als unsicher markiert.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19.

**Geändert:** `docs/recherche/logistik.md` (neu). Enthält: Kosten der Radmitnahme (BW-Nahverkehr,
Gäubahn-IC, Fernverkehr), Hinweise zum Feiertag 1.5.2027 und für jede der drei Routen (Donau,
Kinzig, Neckar; Top 3 [Vorschlag] aus 0002) eine Tabelle mit den Varianten (a)/(b)/(c),
Übernachtungen am Etappenort und eine **[Vorschlag]**-Empfehlung. Dazu eine Vergleichstabelle.

**Selbsttest:** keiner vorhanden. Linkprüfung: Die relativen Links zeigen auf vorhandene Dateien.
Externe Links mit curl geprüft; hotels.com (429) und biroto.eu (Timeout) blocken automatische
Abrufe, die biroto-Seiten waren beim Lesen erreichbar. Die OSRM-Routenlinks wurden nicht einzeln abgerufen.

**Kriterien:**
- Varianten (a)/(b)/(c) pro Route mit Fahr- und Bahnzeiten, Umstiegen, Radkosten und Parken:
  erfüllt. Bei der Kinzig ist (b) gleich (c), weil das Ziel Offenburg ist; das steht so in der Datei.
- Feiertag 1.5.2027: erfüllt (Radmitnahme belegt). Fahrplan, volle Züge und Unterkünfte sind
  ohne Quelle als unsicher bzw. als Einschätzung markiert.
- 2–3 Übernachtungen pro Route mit Preis und Link: erfüllt (Donau 3 + Hinweise, Kinzig 3,
  Neckar 3). Preise von Portalen, undatiert, als unsicher markiert. Keine Buchung.
- Empfehlung pro Route als [Vorschlag]: erfüllt (Kinzig (c), Donau (c), Neckar (a)).
- Quellen und Unsicherheit: erfüllt.

**Nicht geprüft / Einschränkungen:**
- **Bahnzeiten und Umstiege sind Schätzungen ohne Fahrplanabfrage** (gleiche Lücke wie in 0002).
  Vor einer Entscheidung auf bahn.de mit den echten Daten prüfen.
- Parken über Nacht ist nur für Villingen, Tübingen (Preis, Höchstdauer) und Offenburg belegt.
  Donaueschingen, Sigmaringen, Freudenstadt und Horb: nicht gefunden. Ob man mit Radanhänger
  parken darf, ist nirgends belegt.
- Am Etappenort Sulz am Neckar fand sich kein bestätigter Bett+Bike-Betrieb. Auf
  neckartalradweg-bw.de wurde nur Seite 1 von 5 gelesen.
