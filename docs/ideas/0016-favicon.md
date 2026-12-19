# 0016: Favicon für die Auswahlseite

Status: Umgesetzt · Value: 5 · Stand: 2026-12-19
Quelle: Diktat 2026-12-19
Berührt: public/favicon.svg (neu), index.html, docs/ideas/README.md
Konflikte: –
Hängt ab von: –

## Idee

Diktat (wörtlich): „kannst du noch ein favicon vergeben für die radtour seite?“

## Akzeptanzkriterien

- Die Seite hat ein Favicon, das zum Thema passt (Rad, Fluss).
- Es nutzt die Farben der Seite (`--wasser`, `--wasser-hell`).
- Es landet im Build (`dist/`) und wird mit `base: './'` relativ verlinkt, funktioniert also auch auf GitHub Pages.
- `npm run build` ist grün.

## Offene Fragen

–

## Umsetzung

2026-12-19, von der Hauptsitzung umgesetzt (Runner über dem Limit, wie bei 0015).
`public/favicon.svg`: abgerundetes Quadrat in `--wasser`, weißes Fahrrad, darunter eine Welle in
`--wasser-hell`. In `index.html` per `<link rel="icon" type="image/svg+xml" href="favicon.svg">`
eingebunden. Vite kopiert `public/` unverändert nach `dist/`.
