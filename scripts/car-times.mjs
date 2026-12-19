// Idee 0012: Autofahrt ab Offenburg — km und Minuten per Auto für jede Route (wie Triathlonium, Idee 0023).
//
// Nur von Hand laufen lassen, nie im Build oder in CI:  node scripts/car-times.mjs
// Nötig nur, wenn sich Orte oder Koordinaten in src/routes.js ändern.
// Liest OFFENBURG und routes[].punkte (Start, Etappenort, Ziel) aus src/routes.js, fragt den
// öffentlichen OSRM-Demo-Server (router.project-osrm.org, Profil driving) — höchstens eine Anfrage
// pro Sekunde, generischer User-Agent ohne persönliche Daten, gesendet werden nur Koordinaten — und
// schreibt src/car-times.json. Werte ganzzahlig (km, min), ohne Anhänger und ohne Verkehr.
// Jeder OSRM-Fehler bricht ab; es wird nichts geraten.
import { writeFileSync } from 'node:fs';
import { routes, OFFENBURG } from '../src/routes.js';

const UA = 'FlussabwaertsOffenburg car-time script (open-source hobby project, low volume)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fahrt(a, b, label) {
  // OSRM erwartet lon,lat
  const url = `https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=false`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${label}: OSRM HTTP ${res.status}`);
  const body = await res.json();
  if (body.code !== 'Ok' || !body.routes?.length) throw new Error(`${label}: OSRM ${body.code} ${body.message ?? ''}`);
  const { distance, duration } = body.routes[0];
  const wert = { km: Math.round(distance / 1000), min: Math.round(duration / 60) };
  console.log(`${label}: ${wert.km} km, ${wert.min} min`);
  await sleep(1100);
  return wert;
}

const rolle = (r, name) => {
  const p = r.punkte.find((x) => x.rolle === name);
  if (!p) throw new Error(`${r.id}: kein Punkt mit Rolle ${name}`);
  return p.ll;
};

const out = { quelle: 'OSRM router.project-osrm.org, Profil driving, ohne Anhänger und Verkehr', ab: 'Offenburg Bahnhof', routen: {} };
for (const r of routes) {
  const s = rolle(r, 'Start'), e = rolle(r, 'Etappenort'), z = rolle(r, 'Ziel');
  out.routen[r.id] = {
    // ab Offenburg zu Start, Etappenort, Ziel
    start: await fahrt(OFFENBURG, s, `${r.id} Offenburg → Start`),
    etappenort: await fahrt(OFFENBURG, e, `${r.id} Offenburg → Etappenort`),
    ziel: await fahrt(OFFENBURG, z, `${r.id} Offenburg → Ziel`),
    // für die Rundfahrt mit Begleitfahrzeug (Idee 0003): Start → Etappenort → Ziel → Offenburg
    startEtappenort: await fahrt(s, e, `${r.id} Start → Etappenort`),
    etappenortZiel: await fahrt(e, z, `${r.id} Etappenort → Ziel`),
    zielOffenburg: await fahrt(z, OFFENBURG, `${r.id} Ziel → Offenburg`),
  };
}
writeFileSync(new URL('../src/car-times.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`src/car-times.json geschrieben (${Object.keys(out.routen).length} Routen)`);
