# Ideen — Backlog

**Eine Idee pro Datei**, nummeriert wie die ADRs: `NNNN-kebab-case.md`, vier Stellen, nie
umnummeriert, neue Ideen bekommen die nächste freie Nummer. Ideen sind lebendige Dokumente.
Sobald etwas **entschieden** ist, kommt es als ADR nach [../adrs/](../adrs/) und wird hier nur
verlinkt.

**Schnell ablegen geht vor Vollständigkeit:** Eine Rohidee darf aus Titel, Kopf und ein paar
Stichpunkten bestehen.

## Wie der Backlog funktioniert

- `Value` (0–10, 10 = am wertvollsten) und `Agent Ready` setzt **du oder die Hauptsitzung** ([ADR 0002](../adrs/0002-main-session-directs-the-backlog.md)).
  Die Hauptsitzung tut das nur, wenn keine Frage offen ist, sonst fragt sie. Sie schreibt keinen Code.
- Vor `Agent Ready` braucht die Idee **Akzeptanzkriterien** („Was ist fertig?“), und
  alle Konflikte sind gelöst (`Konflikte: ADR … (…) — gelöst: …`).
- Der **Runner** (zweites Terminal, `/runner`, [ADR 0001](../adrs/0001-idea-backlog-with-runner-agent.md)) nimmt die Agent-Ready-Idee mit dem höchsten
  Value. Bei Gleichstand nimmt er die ältere. Er arbeitet eine nach der anderen, bis keine mehr übrig ist; unter 50 % Auslastung (5 h)
  auch bis zu drei gleichzeitig über Sub-Agents, wenn sie keine Datei gemeinsam haben. Es läuft immer nur ein Runner (Sperre `.runner/lock`).
  Protokoll: [RUNNER.md](RUNNER.md).
- Der Runner entscheidet nichts und schreibt keine ADRs. Bei offenen Fragen, Konflikten oder
  fehlenden Kriterien setzt er `Klärung nötig` und schreibt die Frage in die Idee. Ist der Test
  rot, setzt er seine Änderungen zurück und bricht den Lauf ab.
- Mit git committet er jede fertige Idee einzeln (pushen machst du); ohne git sichert er Dateien in `.runner/backup/`.
- Eine Idee, die von einer unfertigen Idee abhängt, wird übersprungen.
- Vor jeder neuen Idee prüft er die Auslastung (5 h unter 80 %, Woche unter 60 %), damit für
  die Hauptsitzung genug übrig bleibt.

**Status:** Rohidee → Agent Ready → In Arbeit → Umgesetzt · außerdem Klärung nötig, Verworfen.

```mermaid
stateDiagram-v2
  state "Agent Ready" as AgentReady
  state "In Arbeit" as InArbeit
  state "Klärung nötig" as Klaerung
  [*] --> Rohidee
  Rohidee --> AgentReady: du oder Hauptsitzung (Kriterien da, Konflikte gelöst)
  AgentReady --> Klaerung: Runner, offene Frage oder Konflikt
  AgentReady --> InArbeit: Runner nimmt sie
  InArbeit --> Umgesetzt: Test grün
  InArbeit --> Klaerung: Test rot, zurückgesetzt
  Verworfen
```

Ein Lauf des Runners:

```mermaid
flowchart TD
  S(["/runner"]) --> L{"Auslastung 5 h unter 80 %<br/>und Woche unter 60 %?"}
  L -- nein --> Z
  L -- ja --> W{"Agent-Ready-Idee übrig,<br/>deren Abhängigkeiten umgesetzt sind?"}
  W -- nein --> Z([Ende])
  W -- ja --> H["höchster Value,<br/>bei Gleichstand die ältere"]
  H --> K{"Frage, Konflikt oder<br/>fehlende Kriterien?"}
  K -- ja --> KN["Klärung nötig,<br/>Frage in die Idee"]
  KN --> W
  K -- nein --> U[umsetzen, Test]
  U -- grün --> G["Umgesetzt (git: Commit)"]
  G --> L
  U -- rot --> R["zurücksetzen, Klärung nötig"]
  R --> A([Lauf abgebrochen])
```

---

## Agent Ready

| # | Idee | Value | Hinweis |
|---|---|---|---|

## In Arbeit

| # | Idee | Value | Seit |
|---|---|---|---|

## Klärung nötig

| # | Idee | Value | Frage |
|---|---|---|---|

## Rohideen

| # | Idee | Value | Hinweis |
|---|---|---|---|
| [0001](0001-elternbesuch-radtour-grundidee.md) | Elternbesuch mit zweitägiger Flussradtour (Sammelidee) | – | aufgeteilt in 0002–0005 |
| [0005](0005-planungsseite.md) | Planungsseite für die gewählte Route | 6 | nach 0007 und der Wahl |
| [0006](0006-bahnzeiten-mit-fahrplan-pruefen.md) | Bahnzeiten der Top-3-Routen mit echtem Fahrplan prüfen | – | Runner, bei 0004: Bahnzeiten sind bisher geschätzt |

## Umgesetzt

| # | Idee | Value | Datum · Ergebnis |
|---|---|---|---|
| [0016](0016-favicon.md) | Favicon für die Auswahlseite (Rad über Welle) | 5 | 2026-12-19 · von der Hauptsitzung; public/favicon.svg, in index.html verlinkt |
| [0015](0015-familie-neutral-benennen.md) | Familie raus: neutrale Rollen (Begleitfahrzeug, wir zwei) | 9 | 2026-12-19 · von der Hauptsitzung; Seite, Recherche, README, AGENTS neutral |
| [0014](0014-rechtschreibpruefung.md) | Rechtschreibprüfung von Seite und Recherche | 8 | 2026-12-19 · von Hand (kein deutsches Wörterbuch): 53 Wortänderungen, v. a. „Sa Vormittag“, „Feiertagsmorgen“, einzelne Sätze geglättet |
| [0013](0013-offenburg-ist-ausgangspunkt-nicht-zuhause.md) | Offenburg ist Ausgangspunkt, nicht „zu Hause“ | 9 | 2026-12-19 · Wortwahl in Seite und Recherche angepasst, grep ohne Treffer |
| [0012](0012-autofahrt-ab-offenburg-km-und-zeit.md) | Autofahrt ab Offenburg: km/Zeit zu Start, Mitte, Ziel; Filter und Radius | 8 | 2026-12-19 · `scripts/car-times.mjs` → `src/car-times.json`; Autospalten sortierbar, Filter 45/60/90 min, Ringe 50/100 km |
| [0003](0003-recherche-ausfluege-mutter.md) | Mama als Road Assistance: welche Tour, was tut sie an Start, Mitte, Ziel | 9 | 2026-12-19 · [begleitfahrzeug.md](../recherche/begleitfahrzeug.md), Block je Route auf der Seite; [Vorschlag]: Donau passt am besten, Top 3 unverändert |
| [0011](0011-umzug-ins-github-repo.md) | Umzug ins GitHub-Repo FlussabwaertsOffenburg | 10 | 2026-12-19 · Projekt in `FlussabwaertsOffenburg` (6 Commits, nicht gepusht), Pages-Workflow mit Vite-Build; alter Ordner ist Archiv |
| [0010](0010-etappen-60-bis-70-km.md) | Etappen auf 60–70 km pro Tag auslegen | 10 | 2026-12-19 · Top 3 [Vorschlag] neu: Donau bis Riedlingen, Enz (neu), Neckar; Kinzig Ersatz |
| [0009](0009-navigation-als-sidebar.md) | Navigation als Sidebar wie bei Ges-use | 8 | 2026-12-19 · breit Sidebar mit allen 6 Routen, schmal Menü-Knopf, aktueller Abschnitt hervorgehoben |
| [0007](0007-auswahlseite-alle-routen.md) | Auswahlseite: alle Routen auf einer Seite (Vite) | 9 | 2026-12-19 · `npm run dev`: Karte, Vergleich der 6 Routen, Abschnitt pro Route |
| [0008](0008-radtage-sa-so-recherche-anpassen.md) | Recherche auf Radtage Sa 1.5./So 2.5. umstellen | 10 | 2026-12-19 · beide Recherche-Dateien auf Sa/So, Variante (d) Fr abends zum Start; Empfehlung unverändert |
| [0004](0004-recherche-logistik-raeder-bahn-unterkunft.md) | Recherche: Hin-/Rückweg und Übernachtung | 7 | 2026-12-19 · [logistik.md](../recherche/logistik.md), [Vorschlag]: Kinzig und Donau ohne Caddy, Neckar mit Caddy nach Villingen |
| [0002](0002-recherche-flussradtouren.md) | Recherche: Flussradtouren ab Offenburg | 9 | 2026-12-19 · [flussradtouren.md](../recherche/flussradtouren.md), Top 3 [Vorschlag]: Donau, Kinzig, Neckar |

## Verworfen

| # | Idee | Grund |
|---|---|---|

---

## Hintergrund (kein Backlog)

| Datei | Inhalt |
|---|---|
| [RUNNER.md](RUNNER.md) | Protokoll des Runner-Agenten (in allen Projekten gleich) |

## Vorlage

```markdown
# NNNN: Titel der Idee

Status: Rohidee · Value: – · Stand: YYYY-MM-DD
Quelle: Diktat YYYY-MM-DD / ADR … / Runner, YYYY-MM-DD, bei Idee NNNN
Berührt: – (Dateien, die eine Umsetzung ändert, z. B. index.html)
Konflikte: – (z. B. ADR 0002 (…) — gelöst: …)
Hängt ab von: – (z. B. Idee 0006)

## Idee

## Akzeptanzkriterien

(fehlt — vor „Agent Ready“ eintragen)

## Offene Fragen

## Umsetzung

(trägt der Runner ein)
```
