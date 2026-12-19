# 0013: Offenburg ist Ausgangspunkt, nicht „zu Hause“

Status: Agent Ready · Value: 9 · Stand: 2026-12-19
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

(trägt der Runner ein)
