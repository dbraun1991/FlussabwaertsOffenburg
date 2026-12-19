# 0009: Navigation als Sidebar wie bei Ges-use

Status: Umgesetzt · Value: 8 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: index.html, src/main.js, src/style.css, docs/ideas/README.md
Konflikte: –
Hängt ab von: –

## Idee

Diktat (wörtlich): „Bitte auch eine Seitenleiste wie bei gesäuse“

Heute hat die Seite keine Navigation. Vorbild ist die Sidebar von `../Ges-use/` (Ges-use Idee 0025,
`nav.seitennav` in `../Ges-use/index.html`): breit sticky links neben dem Inhalt, schmal Menü-Knopf.

## Akzeptanzkriterien

- Auf breiten Bildschirmen steht links neben dem Inhalt eine **Sidebar**, die beim Scrollen
  sichtbar bleibt (sticky, bei Bedarf eigen scrollbar).
- Einträge in Seitenreihenfolge: Hinweis zu den Zahlen, Karte, Überblick, **jede der 6 Routen
  einzeln** (Name, in der Routenfarbe markiert, Top 3 als Vorschlag erkennbar), Räder im Zug,
  „Welche Tour nehmen wir?“. Die Routen-Einträge kommen aus denselben Daten wie die Abschnitte
  (`src/routes.js`), nicht doppelt gepflegt.
- Der Abschnitt, in dem man gerade ist, ist hervorgehoben (z. B. IntersectionObserver) und trägt
  `aria-current`.
- Schmal (Handy): keine Sidebar, die den Inhalt quetscht, sondern ein Menü-Knopf, der die Liste
  aufklappt; per Tastatur bedienbar, schließt nach Linkklick (Verhalten wie Ges-use).
- Skip-Link, Karte und Vergleichstabelle bleiben nutzbar; die Leaflet-Karte wird nach Layout-
  änderung korrekt eingepasst (`invalidateSize`), kein waagerechtes Scrollen der Seite.
- Druckansicht: Sidebar ausgeblendet.
- Optik passt zum bestehenden Stil der Seite (Farben aus `src/style.css`); keine neuen Bibliotheken.
- `npm run build` grün.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19.

**Geändert**
- `index.html`: `<div class="seite">` um Navigation und `<main>`; `nav.seitennav` mit Menü-Knopf
  (`aria-expanded`, `aria-controls`) und den festen Einträgen; der Hinweis-Abschnitt hat jetzt
  `id="hinweis"`.
- `src/main.js`: neuer Block am Ende. Fügt die 6 Routen-Einträge aus `routes.js` vor „Räder im Zug“
  ein (Name, Farbfeld in der Routenfarbe, Rang-Etikett „Vorschlag 1–3“ hervorgehoben, Ersatz/schwächer
  mit gestricheltem Farbfeld). Menü-Knopf, Escape, Klick daneben und Linkklick schließen schmal
  das Menü; IntersectionObserver setzt `aria-current="location"`; beim Wechsel Sidebar ↔ Leiste
  `map.invalidateSize()`. Logik wie Ges-use Idee 0025.
- `src/style.css`: Navigation in `--tinte` mit `--wasser-hell` als Akzent; ab 64rem Raster
  `14rem | 1fr`, Sidebar sticky, 100vh hoch, eigen scrollbar; darunter sticky Leiste mit
  aufklappender Liste über dem Inhalt, `scroll-margin-top` für Sprungziele; Druck: Sidebar aus.

**Selbsttest:** `npm run build` grün.

**Kriterien, geprüft mit dem Build unter einem Unterpfad in Headless Chrome (eigenes CDP-Skript):**
- Sidebar breit (1280 px): sichtbar links, Knopf versteckt, Liste offen; Screenshot beim Scrollen
  zum Neckar zeigt sie weiter am Platz.
- Einträge: Hinweis, Karte, Überblick, Donau/Kinzig/Neckar (Vorschlag 1–3), Murg/Enz (Ersatz),
  Wutach (schwächer), Räder im Zug, Welche Tour nehmen wir? — aus `routes.js` erzeugt.
- Hervorhebung: beim Neckar-Abschnitt „Neckar“, bei „Räder im Zug“ dieser Eintrag mit `aria-current`.
- Schmal (390 px): nur Knopf „Abschnitte“, Liste zu; Enter auf dem Knopf öffnet
  (`aria-expanded="true"`), Escape schließt und setzt den Fokus auf den Knopf; Klick auf „Kinzig“
  schließt das Menü, der Abschnitt steht 54 px unter dem oberen Rand, also unter der Leiste.
- Kein waagerechtes Scrollen: `scrollWidth` = `clientWidth` bei 1280 px und 390 px, auch nach
  Wechsel der Breite in beide Richtungen; die Karte passt sich dabei an (338 ↔ 1004 px).
- Skip-Link-Ziel `#main` unverändert; Karte lädt Kacheln; Vergleichstabelle unverändert im
  eigenen Scroll-Container.
- Druck: per CSS (`@media print`) ausgeblendet, **nicht im Druckvorschau-Fenster geprüft**.
- Keine neue Bibliothek.

**Nicht geprüft:** echter Browser mit Maus/Touch, Bildschirmleser, Druckvorschau.
