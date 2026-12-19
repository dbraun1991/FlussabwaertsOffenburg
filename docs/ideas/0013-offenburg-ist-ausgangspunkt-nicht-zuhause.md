# 0013: Offenburg ist Ausgangspunkt, nicht „zu Hause“

Status: Umgesetzt · Value: 9 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: src/main.js, src/routes.js, docs/recherche/logistik.md, docs/recherche/flussradtouren.md, docs/recherche/mama-road-assistance.md, docs/ideas/README.md
Konflikte: –
Hängt ab von: –

## Idee

Diktat (wörtlich): „offenburg ist nicht "zu hause" nur ausgangspunkt“

Ich verbringe den April 2027 in Offenburg, wohne aber nicht dort. Seite und Recherche nennen
Offenburg an mehreren Stellen „zu Hause“, „vor der Haustür“ oder „nach Hause radeln“.

## Akzeptanzkriterien

- Kein Text in Seite und Recherche nennt Offenburg „zu Hause“, „Haustür“, „nach Hause“ o. Ä.;
  stattdessen neutral „Offenburg“ / „Ausgangspunkt“ / „zurück nach Offenburg“. Bekannte Stellen
  (Stand 2026-12-19): `src/main.js` (Karten-Tooltip „Offenburg (zu Hause)“ → „Offenburg (Ausgangspunkt)“),
  `src/routes.js` (Kinzig: pro, Empfehlung, Variante (b), Murg-pro „Kurze Wege nach Hause“, Mama-Text
  Kinzig), `docs/recherche/logistik.md` (Kinzig-Abschnitt), `docs/recherche/flussradtouren.md`
  (Kinzig „vor der Haustür“), `docs/recherche/mama-road-assistance.md` (Kinzig-Fazit).
  Danach per grep (`zu ?hause|haust[üu]r|nach hause|daheim`) prüfen: keine Treffer außer in Ideen/ADRs.
- Nur Wortwahl; Fakten und Bewertungen bleiben gleich.
- `npm run build` grün.

## Offene Fragen

## Umsetzung

Runner, 2026-12-19. Nur Wortwahl, Fakten und Bewertungen unverändert.

- `src/main.js`: Karten-Tooltip „Offenburg (zu Hause)“ → „Offenburg (Ausgangspunkt)“.
- `src/routes.js`: Kinzig-pro („das Ziel ist der Ausgangspunkt Offenburg“), Kinzig-Empfehlung („zurück nach
  Offenburg radeln“), Variante (b) („der Caddy bleibt in Offenburg“), Murg-pro („Kurze Wege zurück nach
  Offenburg“), Mama-Text Kinzig.
- `docs/recherche/logistik.md`: Kinzig-Abschnitt (Besonderheit, Varianten (a)–(d), Vorschlag). Dazu
  bei Donau, Enz und Neckar „Caddy heim“ / „kommt von dort heim“ → „zurück nach Offenburg“ (unter „o. Ä.“
  gefasst; diese Stellen standen nicht in der Liste der bekannten Stellen).
- `docs/recherche/flussradtouren.md`: Kinzig „vor der Haustür“ → „am Ausgangspunkt Offenburg“.
- `docs/recherche/mama-road-assistance.md`: Kinzig-Fazit.

**Test:** `npm run build` grün. `grep -rniE 'zu ?hause|haust[üu]r|nach hause|daheim|\bheim\b'` über
`src`, `index.html`, `README.md` und `docs/recherche`: keine Treffer. Treffer gibt es nur noch in dieser
Idee und in der Backlog-Zeile, wie erlaubt. Links wurden nicht verändert. Im Browser nicht angesehen
(nur Text geändert).
