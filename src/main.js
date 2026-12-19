// Idee 0007: Auswahlseite. Rendert Karte, Vergleichstabelle und Routenabschnitte aus routes.js.
// ADR 0006: Vite, kein Framework; Leaflet über npm, Bilder für Marker nicht nötig (circleMarker).
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './style.css';
import { routes, radmitnahme, radmitnahmeQuellen, OFFENBURG, begleit, begleitVorschlag, caddyVariante } from './routes.js';
// Idee 0012: Auto-km und -Minuten ab Offenburg, von Hand erzeugt mit scripts/car-times.mjs (OSRM)
import carTimes from './car-times.json';

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// {g}…{/g} = geschätzt, {u}…{/u} = unsicher → Badge (Kriterium: Unsicheres sichtbar markieren)
const fmt = (s) => esc(s)
  .replace(/\{g\}(.*?)\{\/g\}/g, '<span class="badge g">$1</span>')
  .replace(/\{u\}(.*?)\{\/u\}/g, '<span class="badge u">$1</span>');

const link = (text, url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const rangBadge = (r) => `<span class="rang ${r.rang}">${esc(r.rangText)}</span>`;

// --- Autofahrt ab Offenburg (Idee 0012) ---
const dauer = (min) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')} h`);
const kmMin = (w) => `${w.km} km · ${dauer(w.min)}`;
const summe = (...ws) => ws.reduce((a, w) => ({ km: a.km + w.km, min: a.min + w.min }), { km: 0, min: 0 });
const auto = Object.fromEntries(routes.map((r) => {
  const c = carTimes.routen[r.id];
  // (1) Begleitfahrzeug / Road Assistance (Idee 0003): Offenburg → Start → Etappenort → Ziel → Offenburg
  const begleitGesamt = summe(c.start, c.startEtappenort, c.etappenortZiel, c.zielOffenburg);
  // (2) Caddy-Variante aus logistik.md: Caddy hin und zurück zu Start bzw. Ziel
  const cv = caddyVariante[r.id];
  const caddyGesamt = summe(c[cv.bei], c[cv.bei]);
  return [r.id, { ...c, begleitGesamt, caddyGesamt, caddyText: cv.text }];
}));

// --- Vergleichstabelle ---
const tbody = document.querySelector('#vergleich tbody');
tbody.innerHTML = routes.map((r) => `
  <tr class="${r.rang}" data-id="${r.id}">
    <th scope="row"><a href="#${r.id}" class="fluss" style="--farbe:${r.color}">${esc(r.name)}</a><br>${rangBadge(r)}</th>
    <td>${fmt(r.strecke)}</td>
    <td>${fmt(r.gesamt)}</td>
    <td>${r.etappen.map((e, i) => `${i + 1}: ${esc(e.text)}, ${fmt(e.km)}`).join('<br>')}</td>
    <td>${fmt(r.hm)}</td>
    <td>${fmt(r.belag)}</td>
    <td>${fmt(r.anreise)}</td>
    <td>${fmt(r.rueck)}</td>
    <td class="auto">${kmMin(auto[r.id].start)}</td>
    <td class="auto">${kmMin(auto[r.id].ziel)}</td>
    <td class="auto">${kmMin(auto[r.id].begleitGesamt)}</td>
    <td>${fmt(r.fortsetzung)}</td>
  </tr>`).join('');

// --- Routenabschnitte ---
const liste = (items) => `<ul>${items.map((i) => `<li>${fmt(i)}</li>`).join('')}</ul>`;

// Idee 0003: Block „Begleitfahrzeug (Road Assistance)“ je Route (ADR 0004: Caddy als Begleitfahrzeug, Bahn bleibt Alternative)
const begleitBlock = (m) => !m ? '' : `
      <div class="begleit">
        <h3>Begleitfahrzeug (Road Assistance)</h3>
        <p><strong>Passt?</strong> ${fmt(m.passt)}</p>
        <table class="einfach begleit-ablauf">
          <caption class="klein">Ablauf mit Autozeiten (Routenplaner OSRM, ohne Anhänger und Verkehr)</caption>
          <tbody>${m.fahrten.map((x) => `<tr><th scope="row">${esc(x.wann)}</th><td>${fmt(x.text)}</td><td class="zeit">${link(`${x.min} min`, x.url)}</td></tr>`).join('')}</tbody>
        </table>
        <div class="begleit-orte">
          ${m.orte.map((o) => `<div><h4>${esc(o.wann)}: ${esc(o.ort)}</h4><ul>${o.ideen.map(([t, u]) => `<li>${fmt(t)} (${link('Quelle', u)})</li>`).join('')}</ul></div>`).join('')}
        </div>
        <p class="klein"><strong>Treffpunkte:</strong> ${fmt(m.treffen)}</p>
        <p class="klein">Öffnungszeiten nach Angaben von 2024–2026; für Sa 1.5. (Feiertag) und So 2.5.2027 abgeleitet. Viele Häuser öffnen erst im April oder Mai: vorher prüfen.</p>
      </div>`;

document.getElementById('routen').innerHTML = routes.map((r) => `
  <section class="route ${r.rang}" id="${r.id}" style="--farbe:${r.color}">
    <div class="wrap">
      <p class="kicker">${rangBadge(r)} ${esc(r.radweg)}</p>
      <h2>${esc(r.name)}: ${esc(r.strecke)}</h2>
      <p>${fmt(r.text)}</p>

      <div class="spalten">
        <div>
          <h3>Etappen</h3>
          <ol class="etappen">
            ${r.etappen.map((e) => `<li><strong>${esc(e.text)}</strong>: ${fmt(e.km)}</li>`).join('')}
          </ol>
          ${r.etappenHinweis ? `<p class="klein">${fmt(r.etappenHinweis)}</p>` : ''}
          <p class="klein"><strong>Höhenmeter:</strong> ${fmt(r.hm)}<br><strong>Belag:</strong> ${fmt(r.belag)}</p>
          <p class="klein"><strong>Ende April:</strong> ${fmt(r.april)}</p>
        </div>
        <div>
          <h3>Dafür</h3>${liste(r.pro)}
          <h3>Dagegen</h3>${liste(r.contra)}
        </div>
      </div>

      <h3>Hin und zurück</h3>
      <p class="klein"><strong>Hinweg:</strong> ${fmt(r.anreise)}<br><strong>Rückweg:</strong> ${fmt(r.rueck)}</p>
      <p class="klein autostrecke"><strong>Autostrecke fürs Wochenende</strong> (OSRM, ohne Anhänger und Verkehr; mit Radanhänger eher 10–20 % länger):<br>
        mit Begleitfahrzeug (Offenburg → Start → Etappenort → Ziel → Offenburg): <strong>${kmMin(auto[r.id].begleitGesamt)}</strong><br>
        Caddy-Variante ${fmt(auto[r.id].caddyText)}: <strong>${kmMin(auto[r.id].caddyGesamt)}</strong></p>
      ${r.logistik ? `
        <div class="empfehlung">
          <p><strong>Vorschlag: ${esc(r.logistik.empfehlung)}.</strong> ${fmt(r.logistik.text)}</p>
          <details>
            <summary>Alle Varianten</summary>
            <dl>${r.logistik.varianten.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${fmt(v)}</dd>`).join('')}</dl>
          </details>
        </div>` : ''}
      ${begleitBlock(begleit[r.id])}
      <p class="klein"><strong>Räder im Zug:</strong> an beiden Radtagen (Sa = Feiertag, So) in den Regionalzügen in BW gratis; nur im Fernverkehr 7,99–14,99 € pro Rad (<a href="#bahn">Details</a>).</p>

      ${r.unterkunft ? `
        <h3>Übernachten am Etappenort</h3>
        <p class="klein">Preise von Vergleichsportalen, nur Größenordnung. Nichts gebucht.</p>
        <ul class="unterkunft">
          ${r.unterkunft.map((u) => `<li>${link(u.name, u.url)}: ${fmt(u.ort)} · ${fmt(u.preis)}</li>`).join('')}
        </ul>
        ${r.unterkunftHinweis ? `<p class="klein">${link(r.unterkunftHinweis.text, r.unterkunftHinweis.url)}</p>` : ''}
      ` : `<p class="klein">Übernachtung: für Ersatzrouten noch nicht recherchiert.</p>`}

      <details class="quellen">
        <summary>Quellen</summary>
        <ul>${r.quellen.map(([t, u]) => `<li>${link(t, u)}</li>`).join('')}</ul>
      </details>
      <p class="nach-oben"><a href="#ueberblick">↑ zum Überblick</a> · <a href="#karte-abschnitt">zur Karte</a></p>
    </div>
  </section>`).join('');

document.getElementById('begleit-vorschlag').innerHTML = fmt(begleitVorschlag);

// --- Radmitnahme ---
document.querySelector('#radmitnahme tbody').innerHTML =
  radmitnahme.map(([z, k]) => `<tr><td>${esc(z)}</td><td>${esc(k)}</td></tr>`).join('');
document.getElementById('radmitnahme-quellen').innerHTML =
  'Quellen: ' + radmitnahmeQuellen.map(([t, u]) => link(t, u)).join(' · ');

// --- Karte ---
const map = L.map('karte', { scrollWheelZoom: false });
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende',
}).addTo(map);

const zuRoute = (id) => document.getElementById(id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
const bounds = L.latLngBounds([OFFENBURG]);
const ebenen = {};   // Idee 0012: Linie und Marker je Route, für den Filter

// Idee 0012: Ringe um Offenburg, Luftlinie (nicht Fahrstrecke)
[50, 100].forEach((km) => {
  L.circle(OFFENBURG, { radius: km * 1000, color: '#1f2a2e', weight: 2, opacity: 0.55, dashArray: '6 6', fill: false, interactive: false })
    .addTo(map);
  // Beschriftung am Ostrand des Rings, dort liegt er im Kartenausschnitt (1° Länge ≈ 111,2 km · cos Breite)
  L.tooltip({ permanent: true, direction: 'center', className: 'ring-label', interactive: false })
    .setLatLng([OFFENBURG[0], OFFENBURG[1] + km / (111.2 * Math.cos(OFFENBURG[0] * Math.PI / 180))])
    .setContent(`${km} km Luftlinie`)
    .addTo(map);
});

L.circleMarker(OFFENBURG, { radius: 7, color: '#1f2a2e', weight: 2, fillColor: '#fff', fillOpacity: 1 })
  .addTo(map).bindTooltip('Offenburg (Ausgangspunkt)');

routes.forEach((r) => {
  const pts = r.punkte.map((p) => p.ll);
  const dashed = r.rang === 'top' ? null : '6 6';
  const line = L.polyline(pts, { color: r.color, weight: r.rang === 'top' ? 5 : 3, dashArray: dashed, opacity: 0.9 })
    .addTo(map).bindTooltip(`${r.name} (${r.rangText})`, { sticky: true });
  line.on('click', () => zuRoute(r.id));
  ebenen[r.id] = [line];
  r.punkte.forEach((p) => {
    const m = L.circleMarker(p.ll, {
      radius: p.rolle === 'Etappenort' ? 5 : 7, color: r.color, weight: 3,
      fillColor: p.rolle === 'Start' ? r.color : '#fff', fillOpacity: 1,
    }).addTo(map).bindTooltip(`${r.name} · ${p.rolle}: ${p.name}`);
    m.on('click', () => zuRoute(r.id));
    ebenen[r.id].push(m);
    bounds.extend(p.ll);
  });
});
map.fitBounds(bounds, { padding: [20, 20] });

document.getElementById('legende').innerHTML = routes.map((r) =>
  `<li><a href="#${r.id}" style="--farbe:${r.color}" class="${r.rang}">${esc(r.name)}</a> <span class="klein">${esc(r.rangText)}</span></li>`).join('')
  + '<li class="klein">● gefüllt = Start · ○ = Etappenort/Ziel · gestrichelt = Ersatz/schwächer</li>';

// --- Seiten-Navigation (Idee 0009, wie Ges-use Idee 0025) ---
// Breit (ab 64rem) Sidebar, Liste immer offen; schmal Menü-Knopf, der die Liste aufklappt
// (Escape, Klick daneben oder Linkklick schließt). Der aktuelle Abschnitt bekommt aria-current.
// Die Routen-Einträge kommen aus routes.js, wie die Abschnitte selbst.
(() => {
  const nav = document.getElementById('seitennav');
  const knopf = nav.querySelector('.nav-knopf');
  const liste = document.getElementById('nav-liste');
  const vorBahn = liste.querySelector('a[href="#bahn"]').parentElement;
  vorBahn.insertAdjacentHTML('beforebegin', routes.map((r) => `
    <li><a href="#${r.id}" class="nav-route ${r.rang}" style="--farbe:${r.color}"><span class="farbe" aria-hidden="true"></span>${esc(r.name)} <span class="nav-rang">${esc(r.rangText)}</span></a></li>`).join(''));

  const breit = matchMedia('(min-width: 64rem)');
  nav.classList.add('mit-knopf');
  const menu = (offen) => { liste.hidden = !offen; knopf.setAttribute('aria-expanded', offen ? 'true' : 'false'); };
  const layout = () => {
    knopf.hidden = breit.matches;
    menu(breit.matches);
    map.invalidateSize();   // Karte nach dem Wechsel Sidebar ↔ Leiste neu einpassen
  };
  breit.addEventListener('change', layout);
  layout();
  knopf.addEventListener('click', () => menu(liste.hidden));
  liste.addEventListener('click', (e) => { if (!breit.matches && e.target.closest('a')) menu(false); });
  document.addEventListener('click', (e) => { if (!breit.matches && !liste.hidden && !nav.contains(e.target)) menu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !breit.matches && !liste.hidden) { menu(false); knopf.focus(); }
  });

  const links = {};
  liste.querySelectorAll('a[href^="#"]').forEach((a) => { links[a.getAttribute('href').slice(1)] = a; });
  const markiere = (id) => Object.entries(links).forEach(([k, a]) => {
    if (k === id) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
  });
  if (!('IntersectionObserver' in window)) return;
  // Ein schmales Band im oberen Drittel des Fensters: der Abschnitt, der gerade dort liegt, ist der aktuelle.
  const io = new IntersectionObserver((eintraege) => {
    eintraege.forEach((e) => { if (e.isIntersecting && links[e.target.id]) markiere(e.target.id); });
  }, { rootMargin: '-30% 0px -65% 0px' });
  Object.keys(links).forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
})();

// --- Sortieren nach Autofahrt (Idee 0012) ---
(() => {
  const tbody = document.querySelector('#vergleich tbody');
  const urOrdnung = routes.map((r) => r.id);
  const schluessel = {
    rang: (id) => urOrdnung.indexOf(id),
    start: (id) => auto[id].start.min,
    ziel: (id) => auto[id].ziel.min,
    begleit: (id) => auto[id].begleitGesamt.min,
  };
  document.querySelectorAll('#vergleich .sortier').forEach((knopf) => {
    knopf.addEventListener('click', () => {
      const key = knopf.dataset.sort;
      const th = knopf.closest('th');
      // erster Klick aufsteigend, zweiter absteigend; „Fluss“ immer Vorschlags-Reihenfolge
      const ab = key !== 'rang' && th.getAttribute('aria-sort') === 'ascending';
      const zeilen = [...tbody.rows].sort((a, b) => (schluessel[key](a.dataset.id) - schluessel[key](b.dataset.id)) * (ab ? -1 : 1));
      zeilen.forEach((z) => tbody.appendChild(z));
      document.querySelectorAll('#vergleich thead th[aria-sort]').forEach((t) => t.setAttribute('aria-sort', 'none'));
      if (key !== 'rang') th.setAttribute('aria-sort', ab ? 'descending' : 'ascending');
    });
  });
})();

// --- Filter „Autofahrt zum Start höchstens …“ (Idee 0012, wie Triathlonium) ---
// Ausgefilterte Routen werden in Tabelle, Karte und Sidebar ausgegraut, nicht entfernt.
(() => {
  const info = document.getElementById('filter-info');
  const anwenden = (max) => {
    const aus = routes.filter((r) => max > 0 && auto[r.id].start.min > max).map((r) => r.id);
    routes.forEach((r) => {
      const weg = aus.includes(r.id);
      document.querySelector(`#vergleich tr[data-id="${r.id}"]`)?.classList.toggle('aus', weg);
      document.querySelector(`#seitennav a[href="#${r.id}"]`)?.classList.toggle('aus', weg);
      document.querySelector(`#legende a[href="#${r.id}"]`)?.classList.toggle('aus', weg);
      ebenen[r.id].forEach((l) => l.setStyle({ opacity: weg ? 0.2 : 0.9, fillOpacity: weg ? 0.2 : 1 }));
    });
    info.textContent = max > 0
      ? `${routes.length - aus.length} von ${routes.length} Routen innerhalb von ${max} min; ausgegraut: ${aus.map((id) => routes.find((r) => r.id === id).name).join(', ') || 'keine'}`
      : '';
  };
  document.querySelectorAll('#filter-auto input').forEach((i) => i.addEventListener('change', () => anwenden(Number(i.value))));
  anwenden(Number(document.querySelector('#filter-auto input:checked').value));
})();
