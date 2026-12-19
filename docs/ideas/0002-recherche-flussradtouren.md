# 0002: Recherche — Flussradtouren ab Offenburg (2 Tage, max. 70 km/Tag)

Status: Umgesetzt · Value: 9 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19, aus [Idee 0001](0001-elternbesuch-radtour-grundidee.md)
Berührt: docs/recherche/flussradtouren.md (neu), docs/ideas/README.md
Konflikte: ADR 0004 (Transport) — gelöst: Anreise per Caddy mit Radanhänger und/oder Bahn mit Rad bewerten
Hängt ab von: –

## Idee

Passende Flüsse für eine zweitägige Tour finden, die von Offenburg aus gut erreichbar sind. Wie
bei Weser, Hase und Ems: von der Quelle Richtung Mündung, auch nur ein Abschnitt (Etappe) ist ok.

**[Vorschlag]** Kandidaten zum Prüfen (nicht abschließend): Kinzig (fließt durch Offenburg),
Rench, Elz, Murg, Dreisam, Wutach, Donau ab Donaueschingen, Neckar ab der Quelle.

Termin: Eltern reisen Fr 30.4.2027 an (Diktat 2026-12-19). Radtage Sa 1.5. (Feiertag)
und So 2.5. (Diktat 2026-12-19, siehe [Idee 0008](0008-radtage-sa-so-recherche-anpassen.md)).

## Akzeptanzkriterien

- `docs/recherche/flussradtouren.md` vergleicht mindestens 5 Flüsse/Radwege in einer Tabelle:
  Radweg-Name, Start (Quelle oder sinnvoller Einstieg), Ende, Gesamtlänge, Vorschlag für 2 Etappen
  mit je ≤ 70 km, Höhenmeter/Gefälle pro Etappe, Belag (Asphalt/Schotter), Anreise zum Start und
  Rückreise vom Ziel nach Offenburg: mit dem Caddy samt Radanhänger (Fahrzeit) und mit der Bahn mit Rad (Dauer, Umstiege, Radmitnahme) ([ADR 0004](../adrs/0004-transport-caddy-trailer-father-bike-by-train.md)).
- Pro Fluss ein kurzer Absatz: Landschaft, Besonderheiten, Ende April (Wetter, Sperrungen, Hochwasser).
- Hinweis, ob die Strecke zu „Quelle → Mündung“ passt und ob sich spätere Etappen anschließen lassen.
- Am Ende eine begründete Empfehlung (Top 3), als **[Vorschlag]** markiert; entschieden wird nicht.
- Jede Angabe mit Quelle (Link). Unsicheres ist als unsicher markiert.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19.

**Geändert:** `docs/recherche/flussradtouren.md` (neu). Enthält: die Regeln zur Radmitnahme in BW,
eine Vergleichstabelle mit 6 Flüssen (Kinzig, Donau, Neckar, Murg, Enz, Wutach), Kurznotizen zu
Rench, Elz und Dreisam, einen Absatz pro Fluss, eine Top-3-Empfehlung **[Vorschlag]** (Donau,
Kinzig, Neckar; Ersatz: Murg, Enz) und eine Quellenliste mit 30 Einträgen.

**Selbsttest:** keiner vorhanden. Linkprüfung: Die relativen Links zeigen auf vorhandene Dateien.
Externe Links wurden mit curl geprüft; zwei tote Links (bwegt-Karte, Pressemitteilung) habe ich
durch erreichbare ersetzt. Die OSRM-Routenlinks wurden nicht einzeln abgerufen.

**Kriterien:**
- Tabelle mit ≥ 5 Flüssen und allen Spalten: erfüllt (6 Flüsse). Wo Belag oder Höhenmeter
  fehlen, steht „keine Angabe gefunden“ bzw. „unbekannt“.
- Ein Absatz pro Fluss zu Landschaft, Besonderheiten und Ende April: erfüllt. Zu Wetter,
  Sperrungen und Hochwasser Ende April fanden sich kaum Quellen. Das steht so in der Datei, mit
  einem Link zur Hochwasserzentrale BW. Hinweise zur Kälte in der Höhe sind als
  „Einschätzung, ohne Quelle“ markiert.
- Hinweis „Quelle → Mündung“ und spätere Etappen: erfüllt, pro Fluss.
- Top 3 als [Vorschlag], begründet: erfüllt.
- Quellen und Unsicherheit: Jede Zeile hat eine Quelle. Die Caddy-Zeiten sind mit OSRM berechnet
  und verlinkt.

**Nicht geprüft / Einschränkungen:**
- **Bahnzeiten (Dauer, Umstiege) sind Schätzungen ohne Fahrplanabfrage.** Die Linien sind belegt,
  die Minuten nicht. In der Datei ist das als unsicher markiert. Idee 0004 sollte sie mit dem
  echten Fahrplan prüfen.
- Nur 10 der 30 Quellen wurden direkt gelesen, der Rest stammt aus Auszügen von Suchergebnissen.
  Auch das steht in der Datei.
- Die Etappenaufteilung für Donau, Neckar (ab Sulz), Murg und Enz ist aus Teilstrecken geschätzt.
