// Idee 0007: Inhalte nur aus docs/recherche/flussradtouren.md und docs/recherche/logistik.md
// (ADR 0006: keine neuen Fakten, Unsicheres bleibt markiert). Ausnahme: Koordinaten für die
// Kartenpunkte. Die Orte stammen aus der Recherche, die Koordinaten sind Ortsmitten bzw. die
// OSRM-Punkte aus den Recherche-Links.
// Idee 0010: Etappen auf 60–70 km pro Tag ausgelegt; Reihenfolge = neue Bewertung (Donau, Enz, Neckar, Kinzig, Murg, Wutach).
// Markierungen im Text: {g}…{/g} = geschätzt, {u}…{/u} = unsicher (werden in main.js zu Badges).

export const OFFENBURG = [48.4761, 7.9448];

export const routes = [
  {
    id: 'donau',
    name: 'Donau',
    radweg: 'Donauradweg, Donaubergland und Obere Donau',
    rang: 'top', rangText: 'Vorschlag 1',
    color: '#1f6fb2',
    punkte: [
      { name: 'Donaueschingen (Donauquelle)', rolle: 'Start', ll: [47.953, 8.497] },
      { name: 'Beuron (Kloster)', rolle: 'Etappenort', ll: [48.0503, 8.9706] },
      { name: 'Riedlingen', rolle: 'Ziel', ll: [48.1527, 9.4735] },
    ],
    strecke: 'Donaueschingen → Beuron → Riedlingen',
    gesamt: 'bis Riedlingen ca. 124 km (Tourenbuch); bis Sigmaringen „90 Kilometer Landschaft pur“ (Broschüre)',
    etappen: [
      { text: 'Donaueschingen → Beuron', km: 'ca. 60 km (Beuron bei km 60 laut Tourenbuch)' },
      { text: 'Beuron → Sigmaringen → Riedlingen', km: '63,9 km' },
    ],
    hm: 'Donaueschingen–Tuttlingen (36,5 km) ca. ↑200 m, Etappe 1 sonst {u}unbekannt{/u}; Etappe 2 ↑228 / ↓353 m; tendenziell bergab',
    belag: 'überwiegend Asphalt, einzelne unbefestigte Wege',
    anreise: 'Bahn: RE 2 direkt bis Donaueschingen, ca. 1:20 h {g}geschätzt{/g} · Caddy 95 min',
    rueck: 'Bahn: RE 55 Riedlingen → Donaueschingen, dann RE 2; ca. 3:15 h, 1 Umstieg {g}geschätzt{/g} · Caddy ab Riedlingen 154 min',
    fortsetzung: 'Ja, echter Quellstart. Der Donauradweg geht ab Riedlingen weiter nach Ulm, Passau und Wien: spätere Etappen für viele Jahre.',
    text: 'Von der Donauquelle in Donaueschingen durch das Donaubergland ins Durchbruchstal der Oberen Donau, den „Schwäbischen Grand Canyon“: Kalkfelsen, Burgen und Schlösser (Wildenstein, Werenwag, Bronnen), Kloster Beuron, Fridingen, Mühlheim und Inzigkofen bis zum Hohenzollernschloss in Sigmaringen, dann über Mengen und Herbertingen nach Riedlingen. Laut Broschüre eines der eindrucksvollsten Teilstücke des ganzen Donauradwegs. Übernachtet wird in Beuron mitten im Durchbruchstal. Besonderheit: die Donauversickerung zwischen Immendingen und Möhringen; über die Hälfte des Jahres liegt das Flussbett dort trocken.',
    pro: [
      'Trifft 60–70 km am Tag genau',
      'Echter Quellstart, landschaftlich der Höhepunkt der Liste',
      'Direktzug zum Start, Rückweg mit einem Umstieg',
      'Setzt das Muster „Fluss in Etappen von der Quelle“ fort (wie Weser, Hase, Ems)',
    ],
    contra: [
      'Längste Rückfahrt (Bahn ca. 3:15 h {g}geschätzt{/g}, Caddy ca. 2:35 h)',
      'Ob der Freizeitexpress „Obere Donau“ am Sa 1.5. und So 2.5. schon fährt, ist {u}unsicher{/u}',
      'Rückfahrt am Sonntag: Sonntagstakt des RE 55 {u}unsicher{/u}',
    ],
    april: 'Zu Sperrungen und Hochwasser keine Angaben gefunden. Der Freizeitexpress „Obere Donau“ (RB 43a) fährt an Wochenenden und Feiertagen von Mai bis Mitte Oktober; ob Sa 1.5. und So 2.5.2027 dazugehören, ist {u}unsicher{/u}.',
    logistik: {
      empfehlung: '(c) ohne Caddy',
      text: 'Hin mit dem RE 2 direkt nach Donaueschingen, zurück ab Riedlingen über Donaueschingen. Räder gratis, kein Auto zu parken. Der Preis dafür ist die lange Rückfahrt mit einem Umstieg am Sonntag, ca. 3:15 h {g}geschätzt{/g} (volle Züge möglich, Sonntagstakt {u}unsicher{/u}). Plan B: (a) Caddy nach Donaueschingen, dann am So nur ca. 1:45 h Zug {g}geschätzt{/g}.',
      varianten: [
        ['(a) Caddy zum Start, Bahn zurück', 'Sa Caddy hin, So zurück. Caddy 2 × 95 min; So Riedlingen → Donaueschingen ca. 1:45 h, 0 Umstiege {g}geschätzt{/g}, Sonntagstakt {u}unsicher{/u}; Räder 0 €; Parken in Donaueschingen: Betreiber, Preis, Nachtregel {u}nicht gefunden{/u}'],
        ['(b) Caddy zum Ziel, Bahn zum Start', 'Sa Caddy nach Riedlingen, Zug zum Start. Caddy 2 × 154 min; Bahn ca. 1:45 h {g}geschätzt{/g}; Räder 0 € (Sa); Parken in Riedlingen {u}nicht gefunden{/u}'],
        ['(c) ohne Caddy', 'Sa hin ca. 1:20 h, 0 Umstiege; So zurück ca. 3:15 h, 1 Umstieg {g}geschätzt{/g}, Sonntagstakt {u}unsicher{/u}; Räder 0 € (Sa, So)'],
        ['(d) Vorschlag: Fr abends mit dem Caddy zum Start', 'Fr nach der Anreise Caddy nach Donaueschingen, dort übernachten, Sa früh losradeln; So wie (a) zurück. Nutzen: früher Start, kein volles Radabteil am Feiertagsmorgen. Aufwand: Nacht in Donaueschingen extra ({u}nicht recherchiert{/u}), Parken 2 Nächte ({u}Regeln unbekannt{/u}). Möglich, wenn früher Start wichtig ist {u}Einschätzung{/u}'],
      ],
    },
    unterkunft: [
      { name: 'Hotel-Gasthof Neumühle', ort: 'Beuron, nah an der Donau', preis: 'Preis nicht gefunden', url: 'https://de.hotels.com/ho1105014048/hotel-gasthof-neumuhle-beuron-deutschland/' },
      { name: 'Talhof', ort: 'Beuron, 2019 mit Bett+Bike {u}ob noch gültig, unsicher{/u}', preis: 'Preis nicht gefunden', url: 'https://www.donaubergland.de/wp-content/uploads/2023/07/unterkunftsverzeichnis_2019.pdf' },
      { name: 'Gästehaus Maria Trost', ort: 'Beuron', preis: 'ab ca. 49 € inkl. Frühstück {u}undatiert{/u}', url: 'https://www.preiswert-uebernachten.de/hotel-pensionen/beuron/5460' },
    ],
    unterkunftHinweis: { text: 'Ausweichort Fridingen (ca. 10 km vorher): Hotel Gasthof Sonne, Bett+Bike 2019', url: 'https://www.biroto.eu/en/accommodation-at-cycle-route/germany/hotel-gasthof-sonne/a000103614' },
    quellen: [
      ['Donaubergland: Broschüre Donauradweg (11/2024)', 'https://www.donaubergland.de/wp-content/uploads/2024/12/db_donauradweg_11_24_screen.pdf'],
      ['Tourenbuch „Donaublicke“ 2020', 'https://www.ehingen.de/fileadmin/Dateien/Dateien/Freizeit___Touristik/donaublicke-tourenbuch-2020-web.pdf'],
      ['bikemap: Donaueschingen – Sigmaringen', 'https://www.bikemap.net/en/r/2253764'],
      ['bikemap: Donau-Radweg Etappe Beuron – Riedlingen', 'https://www.bikemap.net/en/r/2548098'],
      ['Bahndampf: Donautalbahn (RE 55 über Riedlingen)', 'https://www.bahndampf.de/erlebnisbahnen/deutschland/donautalbahn'],
      ['Wikipedia: Bahnstrecke Tuttlingen–Inzigkofen', 'https://de.wikipedia.org/wiki/Bahnstrecke_Tuttlingen%E2%80%93Inzigkofen'],
      ['Wikipedia: Schwarzwaldbahn', 'https://de.wikipedia.org/wiki/Schwarzwaldbahn_(Baden)'],
      ['Unterkunftsverzeichnis Donaubergland 2019', 'https://www.donaubergland.de/wp-content/uploads/2023/07/unterkunftsverzeichnis_2019.pdf'],
    ],
  },
  {
    id: 'enz',
    name: 'Enz',
    radweg: 'Enztalradweg',
    rang: 'top', rangText: 'Vorschlag 2',
    color: '#c0392b',
    punkte: [
      { name: 'Bad Wildbad (Bahnhof), hinauf zur Enzquelle', rolle: 'Start', ll: [48.7505, 8.5507] },
      { name: 'Pforzheim', rolle: 'Etappenort', ll: [48.892, 8.705] },
      { name: 'Walheim (Mündung in den Neckar)', rolle: 'Ziel', ll: [49.0147, 9.1513] },
    ],
    strecke: 'Bad Wildbad → Enzquelle → Pforzheim → Walheim (Mündung)',
    gesamt: 'Enzklösterle–Walheim 104,6 km; „über 100 km“',
    etappen: [
      { text: 'Bad Wildbad → Enzquelle → Pforzheim', km: '60,1 km {u}aus einem Suchergebnis-Auszug{/u}' },
      { text: 'Pforzheim → Walheim', km: '59,4 km' },
    ],
    etappenHinweis: 'Ab Enzklösterle wäre Tag 1 nur 45,2 km; darum Start in Bad Wildbad (mit Bahnhof) und erst hinauf zur Quelle.',
    hm: 'Enzklösterle–Pforzheim ↑796 / ↓1.215 m, Pforzheim–Walheim ↑667 / ↓739 m; der Anstieg von Bad Wildbad zur Quelle kommt dazu {u}unbekannt{/u}',
    belag: 'keine Angabe gefunden',
    anreise: 'Bahn: Offenburg–Karlsruhe–Pforzheim, dann S 6 nach Bad Wildbad, ca. 2 h, 2 Umstiege {g}geschätzt{/g} · Caddy 80 min',
    rueck: 'Bahn ab Walheim über Bietigheim, Mühlacker, Karlsruhe ca. 2:15 h, 2–3 Umstiege {g}geschätzt{/g} · Caddy 107 min',
    fortsetzung: 'Passt genau: zwei Tage von der Quelle bis zur Mündung. Danach Neckar-Etappen ab Walheim möglich.',
    text: 'Von der Enzquelle bei Enzklösterle durch Bad Wildbad, Calmbach, Neuenbürg, Birkenfeld und Pforzheim, dann über Niefern, Mühlacker, Vaihingen an der Enz, Bietigheim-Bissingen und Besigheim bis zur Mündung in den Neckar bei Walheim. Für 60 km am ersten Tag beginnt die Tour am Bahnhof Bad Wildbad und führt erst hinauf zur Quelle.',
    pro: ['Quelle bis Mündung in genau 2 Tagen, beide fast genau 60 km', 'Bahnhof an Start (S 6) und Ziel (Frankenbahn)', 'Danach Neckar-Etappen möglich'],
    contra: ['Tag 1 beginnt mit dem Anstieg zur Quelle, Höhenmeter {u}unbekannt{/u}', 'Die 60,1 km für Tag 1 stammen nur aus einem Suchergebnis-Auszug {u}unsicher{/u}', 'Hin und zurück je 2–3 Umstiege {g}geschätzt{/g}'],
    april: 'Keine Angaben gefunden.',
    logistik: {
      empfehlung: '(b) Caddy nach Walheim',
      text: 'Sa mit dem Caddy nach Walheim und mit dem Zug nach Bad Wildbad; am So steht der Caddy nach 60 km direkt am Ziel, ohne Sonntagstakt und Umstiege. Ohne Auto: (c) mit je ca. 2 h und 2–3 Umstiegen {g}geschätzt{/g}.',
      varianten: [
        ['(a) Caddy zum Start, Bahn zurück', 'Sa Caddy nach Bad Wildbad (80 min), So ab Walheim über Bietigheim und Pforzheim mit der S 6 zurück, ca. 1:45 h, 2 Umstiege {g}geschätzt{/g}, Sonntagstakt {u}unsicher{/u}; Räder 0 €; Parken Bad Wildbad {u}nicht gefunden{/u}'],
        ['(b) Caddy zum Ziel, Bahn zum Start', 'Sa Caddy nach Walheim (107 min), Zug nach Bad Wildbad ca. 1:45 h, 2 Umstiege {g}geschätzt{/g}; Räder 0 € (Sa); Bahnhof Walheim hat Pkw-Stellplätze, Preis und Nachtregel {u}nicht gefunden{/u}'],
        ['(c) ohne Caddy', 'Sa hin ca. 2 h, 2 Umstiege; So zurück ca. 2:15 h, 2–3 Umstiege {g}geschätzt{/g}, Sonntagstakt {u}unsicher{/u}; Räder 0 € über Regionalzüge'],
        ['(d) Vorschlag: Fr abends mit dem Caddy zum Start', 'Passt zu (a): Fr nach der Anreise Caddy nach Bad Wildbad, dort übernachten, Sa früh und ausgeruht zur Quelle hinauf. Aufwand: Nacht in Bad Wildbad extra ({u}nicht recherchiert{/u}), Parken 2 Nächte ({u}Regeln unbekannt{/u}), am So ca. 1:45 h Zug zurück zum Caddy {g}geschätzt{/g}'],
      ],
    },
    unterkunft: [
      { name: 'Hotel Hasenmayer', ort: 'Pforzheim, nördlicher Stadtrand, Bett+Bike laut Eigenangabe', preis: 'Preis nicht gefunden', url: 'https://www.schwarzwald-tourismus.info/unterkuenfte/hotel-hasenmayer-restaurant-f4a6296ea7' },
      { name: 'Hotel-Restaurant Goll', ort: 'Niefern-Öschelbronn, ca. 0,3 km vom Enztalradweg, am Weg von Tag 2', preis: 'Preis nicht gefunden', url: 'https://www.biroto.eu/en/accommodation-at-cycle-route/germany/hotel-restaurant-goll/a000409711' },
      { name: 'Parkhotel Pforzheim', ort: 'Pforzheim', preis: 'Preis nicht gefunden', url: 'https://booking.com/hotel/de/parkhotel-pforzheim.en-gb.html' },
    ],
    quellen: [
      ['wildganz.com: Enztal-Radweg (104,6 km, 2 Etappen)', 'https://www.wildganz.com/radfernweg/enztal-radweg'],
      ['komoot: Von Bad Wildbad über die Enzquelle nach Pforzheim (60,1 km)', 'https://blog.komoot.it/smarttour/e30381847/von-bad-wildbad-nach-pforzheim-ueber-die-enzquelle-radfahren-im-schwarzwald'],
      ['Wikipedia: Enztalbahn (S 6)', 'https://en.wikipedia.org/wiki/Enz_Valley_Railway'],
      ['bahnhof.de: Walheim (Württ)', 'https://www.bahnhof.de/walheim-wuertt'],
      ['Schwarzwald Tourismus: Enztal-Radweg', 'https://www.schwarzwald-tourismus.info/touren/enztal-radweg-0a6837e1ad'],
      ['Bietigheim-Bissingen: Karte Enztal-Radweg (2013/14)', 'https://buecherei.bietigheim-bissingen.de/fileadmin/user_upload_stadtverwaltung/seitenstruktur/stadt-tourismus/tourist-information-stadtfuehrung/enztal-radweg.pdf'],
      ['bikemap: Enztal-Radweg Quelle–Pforzheim', 'https://www.bikemap.net/en/r/264'],
      ['bikemap: Enztalradweg Pforzheim–Besigheim', 'https://www.bikemap.net/en/r/3222239'],
    ],
  },
  {
    id: 'neckar',
    name: 'Neckar',
    radweg: 'Neckartal-Radweg',
    rang: 'top', rangText: 'Vorschlag 3',
    color: '#b5651d',
    punkte: [
      { name: 'Villingen-Schwenningen (Neckarquelle)', rolle: 'Start', ll: [48.0587, 8.4605] },
      { name: 'Sulz am Neckar', rolle: 'Etappenort', ll: [48.3623, 8.6316] },
      { name: 'Tübingen', rolle: 'Ziel', ll: [48.516, 9.056] },
    ],
    strecke: 'Villingen-Schwenningen → Sulz → Tübingen',
    gesamt: '350–380 km bis Mannheim; VS–Tübingen ca. 110 km',
    etappen: [
      { text: 'Villingen-Schwenningen → Sulz am Neckar', km: '54,6 km' },
      { text: 'Sulz → Tübingen', km: '55,5 km' },
    ],
    etappenHinweis: 'Beide Etappen knapp unter 60 km. Mit Etappenort Horb wäre Tag 1 ca. 75 km und Tag 2 nur 35,6 km; eine Aufteilung mit 2 × 60–70 km bis Tübingen gibt es nicht. Die frühere Kurzvariante „nur bis Horb“ (2 × ca. 39 km) entfällt.',
    hm: 'Schwenningen–Rottweil ↑211 / ↓315 m, Rottweil–Horb ↑455 / ↓671 m; Sulz–Tübingen {u}unbekannt{/u}. Bei Rottweil kurze steile Anstiege, danach von ca. 630 m auf 330 m (Tübingen)',
    belag: '„weit mehr als die Hälfte asphaltiert, Schotterstrecken sind die Ausnahme“',
    anreise: 'Bahn: RE 2 direkt bis Villingen, ca. 1:05 h {g}geschätzt{/g} · Caddy 84 min',
    rueck: 'Bahn ab Tübingen ca. 2:30 h, 2 Umstiege {g}geschätzt{/g} · Caddy ab Tübingen 106 min',
    fortsetzung: 'Ja, Quellstart. Der Radweg führt weiter über Stuttgart, Heilbronn und Heidelberg bis Mannheim (Mündung in den Rhein), in 6–8 weiteren Etappen.',
    text: 'Von der Neckarquelle im Schwenninger Moos (Moorsteg nur zu Fuß; die „offizielle“ Quelle ist ein Brunnen im Park der Landesgartenschau 2010) durch Rottweil (Altstadt, Testturm), Oberndorf, Sulz, Horb (Fachwerk, Stadtmauer) und Rottenburg (Dom) nach Tübingen (Schlossberg-Radtunnel). Bahn und Landstraße begleiten den Neckar, die Gäubahn Stuttgart–Zürich läuft parallel.',
    pro: [
      'Quellstart mit Direktzug',
      'Abwechslungsreiche Städte: Rottweil, Horb, Tübingen',
      'Spätere Etappen bis Mannheim möglich',
    ],
    contra: [
      'Rückweg mit 2 Umstiegen {g}geschätzt{/g}',
      'Etappen knapp unter 60 km (54,6 + 55,5)',
      'In Sulz kein bestätigter Bett+Bike-Betrieb',
    ],
    april: 'Keine Angaben zu Wetter, Sperrungen oder Hochwasser in den Quellen.',
    logistik: {
      empfehlung: '(a) Caddy nach Villingen',
      text: 'Günstiges Parken direkt am Bahnhof Villingen (6 €/Tag), Rückweg nur mit Regionalzügen (Räder gratis). Am Sonntag nicht auf eine lange Bahnfahrt mit zwei Umstiegen bis Offenburg angewiesen. Ohne Auto: (c) mit Rückfahrt ab Tübingen über Horb und Freudenstadt.',
      varianten: [
        ['(a) Caddy zum Start, Bahn zurück', 'Sa Caddy hin, So zurück. Caddy 2 × 84 min; So Tübingen → Villingen ca. 1:45 h, 1–2 Umstiege {g}geschätzt{/g}, Sonntagstakt {u}unsicher{/u}; nur RE nehmen (Gäubahn-IC braucht Rad-Reservierung); Parken Villingen Bf: Contipark, 48 Plätze, 6 €/Tag, max. 2 Wochen (Nacht aus dem Tagestarif geschlossen {u}nicht ausdrücklich belegt{/u})'],
        ['(b) Caddy zum Ziel, Bahn zum Start', 'Sa Caddy nach Tübingen, Zug zum Start. Caddy 2 × 106 min; Bahn ca. 1:45 h {g}geschätzt{/g}; Räder 0 € (Sa); Parken Tübingen Hbf: Contipark, 16 €/Tag, max. 1 Woche'],
        ['(c) ohne Caddy', 'Sa hin ca. 1:05 h, 0 Umstiege; So zurück ca. 2:30 h, 2 Umstiege {g}geschätzt{/g}, Sonntagstakt {u}unsicher{/u}; Räder über Regionalzüge 0 €, über Stuttgart/Karlsruhe im IC/ICE 7,99–14,99 € pro Rad'],
        ['(d) Vorschlag: Fr abends mit dem Caddy zum Start', 'Passt gut zu (a): Fr nach der Anreise Caddy nach Villingen, dort übernachten, Sa früh losradeln, So wie (a) zurück. Beide Tage (je ca. 55 km) werden entspannter. Aufwand: Nacht in Villingen extra ({u}nicht recherchiert{/u}), Parken ca. 3 × 6 € = 18 € statt 12 € {u}aus dem Tagestarif gerechnet{/u}'],
      ],
    },
    unterkunft: [
      { name: 'Gasthof Hecht', ort: 'Sulz am Neckar', preis: 'ab 72 €/Nacht {u}Portal, unsicher{/u}', url: 'https://www.momondo.de/hotels/sulz' },
      { name: 'Pension zur Freystatt am Wasserschloss', ort: 'Sulz am Neckar', preis: 'Preis nicht gefunden', url: 'https://uk.hotels.com/de378303/hotels-sulz-am-neckar-germany' },
      { name: 'Gasthaus Greifen', ort: 'Horb am Neckar, ADFC Bett+Bike (nur falls Tag 1 bis Horb, ca. 75 km)', preis: 'Preis nicht gefunden', url: 'https://www.neckartalradweg-bw.de/en/poi/detail/gasthaus-greifen-8e73257731' },
    ],
    unterkunftHinweis: { text: 'Unterkünfte am Neckartal-Radweg mit Ortsfilter', url: 'https://www.neckartalradweg-bw.de/en/accomodation/hosts/overview-accomodation' },
    quellen: [
      ['Wikivoyage: Neckartal-Radweg', 'https://de.wikivoyage.org/wiki/Neckartal-Radweg'],
      ['bikemap: Neckartal-Radweg in Etappen', 'https://www.bikemap.net/de/c/494400/'],
      ['bikemap: Neckartal-Radweg in 7 Etappen', 'https://www.bikemap.net/en/c/424001/'],
      ['wildganz.com: Neckartal-Radweg Etappe 1', 'https://www.wildganz.com/radfernweg/neckartal-radweg-etappe-1'],
      ['wildganz.com: Neckartal-Radweg Etappe 2', 'https://www.wildganz.com/radfernweg/neckartal-radweg-etappe-2'],
      ['db.info: Parken Villingen', 'https://db.info/villingen-schwarzw/parkplaetze'],
      ['db.info: Parken Tübingen Hbf', 'https://db.info/tuebingen-hbf/parkplaetze'],
    ],
  },
  {
    id: 'kinzig',
    name: 'Kinzig',
    radweg: 'Kinzigtal-Radweg',
    rang: 'ersatz', rangText: 'Ersatz',
    color: '#2f8a4e',
    punkte: [
      { name: 'Freudenstadt (Zubringer zur Quelle bei Loßburg)', rolle: 'Start', ll: [48.4635, 8.4118] },
      { name: 'Hausach', rolle: 'Etappenort', ll: [48.2836, 8.1755] },
      { name: 'Kehl (Mündung in den Rhein), über Offenburg', rolle: 'Ziel', ll: [48.5735, 7.8155] },
    ],
    strecke: 'Freudenstadt → Offenburg → Mündung bei Kehl',
    gesamt: '89,9 km bzw. „etwa 95 km“; Offenburg–Kehl +19 km, also höchstens ca. 109–114 km',
    etappen: [
      { text: 'Freudenstadt → Hausach', km: '48,9 km' },
      { text: 'Hausach → Offenburg → Kehl', km: 'ca. 60 km (40,9 + 19)' },
    ],
    etappenHinweis: '60–70 km an beiden Tagen gehen nicht: Die Kinzig ist dafür zu kurz, Tag 1 bleibt bei ca. 49 km. Darum nur noch Ersatz.',
    hm: 'Etappe 1: ↑1.009 / ↓1.512 m · Etappe 2: ↑304 / ↓380 m {u}unsicher{/u}: eine andere Quelle nennt gesamt nur ↑313 / ↓815 m',
    belag: 'keine Angabe gefunden',
    anreise: 'Bahn: RS 1 Offenburg → Freudenstadt, direkt, stündlich, ca. 1:30 h {g}geschätzt{/g} · Caddy 51 min',
    rueck: 'Von Kehl 19 km zurück nach Offenburg radeln, oder Zug {u}nicht recherchiert{/u}; ohne Kehl entfällt der Rückweg',
    fortsetzung: 'Quelle bis Mündung komplett fahrbar (Quelle bei Loßburg, Mündung bei Kehl-Auenheim). Danach ist die Kinzig „fertig“; höchstens der Rhein-Radweg ab Kehl.',
    text: 'Durch das Kinzigtal im mittleren Schwarzwald: Freudenstadts großer Marktplatz, das Kloster in Alpirsbach, Glashütte und Flößermuseum in Wolfach, die Burgruine Hohengeroldseck, Schloss Ortenberg. Auf den ersten rund 25 km ordentliches Gefälle, danach ein ruhigeres Tal; 14 Bahnhöfe entlang der Strecke, Schwierigkeit „mittel“. Loßburg-Rodt nahe der Quelle wird seit Dezember 2024 kaum noch bedient, darum Start in Freudenstadt.',
    pro: [
      'Einfachste Logistik: hin mit dem Direktzug, das Ziel ist der Ausgangspunkt Offenburg',
      'Kein Caddy, kein Parken, kaum Rückfahrt',
      'Quelle bis Mündung lässt sich komplett fahren (bis Kehl)',
    ],
    contra: [
      'Zu kurz für 60–70 km an beiden Tagen: Tag 1 nur 48,9 km',
      'Höhenmeter der ersten Etappe unklar, die Quellen widersprechen sich stark',
      'Nach der Tour keine Fortsetzung am Fluss',
    ],
    april: 'Zu Wetter, Sperrungen oder Hochwasser keine Angaben gefunden. Am Start (höchster Punkt 829 m) kann es Ende April noch kühl sein {u}Einschätzung, ohne Quelle{/u}.',
    logistik: {
      empfehlung: '(c) ohne Caddy',
      text: 'Sa mit dem RS 1 direkt nach Freudenstadt, So zurück nach Offenburg radeln (bis zur Mündung in Kehl und zurück kommen 2 × 19 km dazu). Von allen Routen und Varianten die mit dem wenigsten Aufwand. Bei Zugausfall ist der Caddy Plan B (51 min nach Freudenstadt).',
      varianten: [
        ['(a) Caddy zum Start, Bahn zurück', 'Ergibt keinen Sinn: Der Caddy stünde in Freudenstadt und müsste am So nach der Tour geholt werden (Bahn ca. 1:30 h {g}geschätzt{/g} + 51 min Auto)'],
        ['(b) Caddy zum Ziel', 'Gleich wie (c): Das Ziel ist Offenburg, der Caddy bleibt in Offenburg'],
        ['(c) ohne Caddy', 'Sa hin ca. 1:30 h, 0 Umstiege {g}geschätzt{/g}, Feiertagstakt {u}unsicher{/u}; zurück entfällt; Räder 0 € (Sa)'],
        ['(d) Vorschlag: Fr abends mit dem Caddy zum Start', 'Lohnt kaum: Der Caddy müsste am So aus Freudenstadt geholt werden (ca. 1:30 h Zug {g}geschätzt{/g} + 51 min). Einziger Nutzen: Start am Sa ohne volles Radabteil {u}Einschätzung{/u}'],
      ],
    },
    unterkunft: [
      { name: 'Hotel-Gasthaus zur Eiche', ort: 'Hausach, ADFC Bett+Bike {u}Eintrag von 2018{/u}', preis: 'ab 72 € {u}Portal, unsicher{/u}', url: 'https://www.biroto.eu/en/accommodation-at-cycle-route/germany/gasthaus-zur-eiche/a000282119' },
      { name: 'Blume Hausach, Hotel & Restaurant', ort: 'Hausach, Radpakete im Kinzigtal', preis: 'ca. 109 $/Nacht {u}Portal, unsicher{/u}', url: 'https://www.hotels.com/ho4047260832' },
      { name: 'Kirnbacher Hof', ort: 'Wolfach, „Radfahrer-/Bikerhotel“', preis: 'Preis nicht gefunden', url: 'https://www.preiswert-uebernachten.de/hotels/wolfach/4640' },
    ],
    quellen: [
      ['wildganz.com: Kinzigtal-Radweg', 'https://www.wildganz.com/radfernweg/kinzigtal-radweg'],
      ['Schwarzwald Tourismus: Kinzigtal-Radweg', 'https://www.schwarzwald-tourismus.info/touren/kinzigtal-radweg-von-freudenstadt-bis-offenburg-043285f341'],
      ['Schwarzwald Tourismus: Kinzig-Schutter-Rhein (Offenburg–Kehl)', 'https://www.schwarzwald-tourismus.info/touren/kinzig-schutter-rhein-radtour-6164e139ae'],
      ['Wikipedia: Bahnstrecke Hausach–Schiltach (RS 1)', 'https://de.wikipedia.org/wiki/Bahnstrecke_Hausach%E2%80%93Schiltach'],
    ],
  },
  {
    id: 'murg',
    name: 'Murg',
    radweg: 'Tour de Murg',
    rang: 'schwach', rangText: 'schwächer',
    color: '#7a4fa3',
    punkte: [
      { name: 'Ruhestein (nahe der Quelle; oder Freudenstadt)', rolle: 'Start', ll: [48.5583, 8.2294] },
      { name: 'Forbach', rolle: 'Etappenort', ll: [48.6822, 8.3564] },
      { name: 'Rastatt (optional weiter zur Mündung)', rolle: 'Ziel', ll: [48.858, 8.205] },
    ],
    strecke: 'Ruhestein (oder Freudenstadt) → Rastatt → Murgmündung',
    gesamt: 'Freudenstadt–Rastatt 67 km; Ruhestein–Rastatt 77 km; Ruhestein–Mündung „rund 85 bis 90 km“',
    etappen: [
      { text: 'Ruhestein → Forbach', km: 'ca. 40 km {g}Aufteilung geschätzt{/g}' },
      { text: 'Forbach → Rastatt → Murgmündung', km: 'ca. 47 km {g}Aufteilung geschätzt{/g}' },
    ],
    etappenHinweis: '60–70 km gehen nicht: Quelle bis Mündung sind höchstens ca. 90 km, eine lange Tagestour statt zwei Tage. Darum nur noch „schwächer“.',
    hm: 'Baiersbronn–Rastatt ↑379 / ↓794 m; Freudenstadt–Rastatt ca. 500 m Gefälle; pro Etappe {u}unbekannt{/u}',
    belag: '„zu 90 % asphaltiert“, ca. 3 km Schotter mit Hügel zwischen Forbach und Gernsbach',
    anreise: 'Bahn: RS 1 bis Freudenstadt, ca. 1:30 h {g}geschätzt{/g}; Ruhestein nur per Bus/Rad {u}unsicher{/u} · Caddy bis Freudenstadt/Baiersbronn 51–60 min, bis Ruhestein 48 min',
    rueck: 'Bahn: Rastatt → Offenburg direkt, ca. 0:30 h {g}geschätzt{/g} · Caddy 40 min',
    fortsetzung: 'Passt, aber nur knapp zwei kurze Tage. Die Mündung ist „unspektakulär“ (Sackgasse an einer Kiesgrube). Danach Anschluss an den Rhein-Radweg ab Rastatt.',
    text: 'Durch das Murgtal im Nordschwarzwald: das enge Schönmünzachtal mit Felswänden, die Holzbrücke in Forbach, Schloss Eberstein, ein Felstunnel bei Kirschbaumwasen, Magnolien und Kastanien im unteren Tal. Weitgehend eben bis bergab, außerorts meist ohne Autoverkehr; Familienroute, Schwierigkeit „leicht“. Die Murgtalbahn fährt die ganze Strecke mit, ein Abbruch ist überall möglich.',
    pro: ['Sehr leicht', 'Kurze Wege zurück nach Offenburg', 'Bahn immer in der Nähe'],
    contra: ['Zu kurz für 2 × 60–70 km (höchstens ca. 90 km)', 'Am Ruhestein (über 900 m) kann Ende April noch Schnee liegen {u}Einschätzung, ohne Quelle{/u}'],
    april: 'Aktuelle Wegsperrungen stehen auf murgtal.org.',
    quellen: [
      ['Wikivoyage: Tour de Murg', 'https://de.wikivoyage.org/wiki/Tour_de_Murg'],
      ['Schwarzwald Tourismus: Tour de Murg', 'https://www.schwarzwald-tourismus.info/touren/tour-de-murg-von-baiersbronn-nach-rastatt-e8199642fa'],
      ['Wikipedia: Murgtalbahn', 'https://de.wikipedia.org/wiki/Murgtalbahn'],
    ],
  },
  {
    id: 'wutach',
    name: 'Wutach',
    radweg: 'Südschwarzwald-Radweg / DreiWelten-Radweg',
    rang: 'schwach', rangText: 'schwächer',
    color: '#6b7378',
    punkte: [
      { name: 'Hinterzarten / Titisee', rolle: 'Start', ll: [47.9036, 8.1063] },
      { name: 'Stühlingen', rolle: 'Etappenort', ll: [47.745, 8.445] },
      { name: 'Waldshut-Tiengen (Hochrhein)', rolle: 'Ziel', ll: [47.623, 8.214] },
    ],
    strecke: 'Hinterzarten/Titisee → Stühlingen → Waldshut-Tiengen',
    gesamt: 'kein durchgehender Wutach-Radweg gefunden; Hinterzarten–Stühlingen 60,1 km',
    etappen: [
      { text: 'Hinterzarten → Stühlingen', km: '60,1 km' },
      { text: 'Stühlingen → Waldshut-Tiengen', km: 'ca. 25–30 km {u}unsicher{/u}' },
    ],
    etappenHinweis: 'Tag 2 ist für 60–70 km zu kurz; verlängern ginge nur am Hochrhein flussabwärts Richtung Bad Säckingen, Länge {u}nicht gefunden{/u}.',
    hm: 'keine belastbaren Werte {u}unbekannt{/u}; die Wutachschlucht ist nicht befahrbar, die Route weicht über die Höhe aus {u}Einschätzung{/u}',
    belag: 'keine Angabe gefunden',
    anreise: 'Bahn: Offenburg–Freiburg, dann Höllentalbahn, ca. 1:20 h, 1 Umstieg {g}geschätzt{/g} · Caddy bis Titisee 74 min, bis Hinterzarten 72 min',
    rueck: 'Bahn: Hochrheinbahn bis Basel Bad Bf, dann Rheintal, ca. 2:30 h, 1 Umstieg {g}geschätzt{/g} · Caddy 118 min',
    fortsetzung: 'Nur eingeschränkt, weil die Route nicht dem Fluss folgt. Später ist der Hochrhein-Radweg möglich.',
    text: 'Vom Feldberggebiet über Titisee zum Hochrhein bei Waldshut-Tiengen; am Unterlauf Stühlingen, Eggingen und Wutöschingen. Die Wutachschlucht ist ein Wanderweg, kein Radweg; einen durchgehenden „Wutach-Radweg“ gibt es nicht, die Tour wird aus Etappen anderer Radwege zusammengesetzt.',
    pro: ['Gute Bahnverbindung zum Start'],
    contra: ['Tag 2 zu kurz für 60–70 km', 'Folgt nicht dem Fluss', 'Höhenmeter abseits des Flusses zu erwarten {u}Einschätzung{/u}', 'Lange Rückfahrt'],
    april: 'Keine Angaben gefunden. Hinterzarten/Titisee liegt um 850–900 m {u}Einschätzung, ohne Quelle{/u}.',
    quellen: [
      ['komoot: Südschwarzwald-Radweg Etappe 1', 'https://www.komoot.com/smarttour/24079561'],
      ['wildganz.com: DreiWelten-Radweg Etappe 5', 'https://www.wildganz.com/radfernweg/dreiwelten-radweg-etappe-5'],
      ['Wikivoyage: Wutachschlucht', 'https://de.wikivoyage.org/wiki/Wutachschlucht'],
      ['Wikipedia: Höllentalbahn', 'https://de.wikipedia.org/wiki/H%C3%B6llentalbahn_(Schwarzwald)'],
    ],
  },
];

export const radmitnahme = [
  ['Regionalzüge in BW (RE, RB, S, RS)', 'kostenlos Mo–Fr vor 6 und ab 9 Uhr, Sa/So/Feiertag ganztägig; sonst bwFAHRRAD 6 € pro Rad und Tag'],
  ['IC auf der Gäubahn (Stuttgart–Horb–Rottweil)', 'nur mit kostenpflichtiger Reservierung; die RE dort sind frei'],
  ['Fernverkehr (IC/EC, ausgewählte ICE)', 'Fahrradkarte mit Stellplatzreservierung 7,99–14,99 €'],
];

export const radmitnahmeQuellen = [
  ['bwegt Fahrradmitnahmekarte BW (2025)', 'https://ostalbmobil.de/wp-content/uploads/2025/01/bwegt_Fahrradmitnahmekarte_BW_07-01-2025_barrierefrei.pdf'],
  ['bahn.de: Fahrrad BW', 'https://bahn.de/angebot/zusatzticket/fahrrad/bw'],
  ['bahn.de: Fahrradkarte Fernverkehr', 'https://www.bahn.de/angebot/zusatzticket/fahrrad/fahrradkarte-fernverkehr'],
];

// Idee 0003: Begleitfahrzeug (Road Assistance). Inhalte aus docs/recherche/begleitfahrzeug.md
// (Autozeiten per OSRM, verlinkt; Öffnungszeiten aus Suchergebnis-Auszügen, 2027 unsicher).
// ADR 0004: Der Caddy bleibt das Fahrzeug, jetzt als Begleitfahrzeug; die Bahnvarianten bleiben die Alternative.
const osrm = (a, b) => `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${a}%3B${b}`;
const LL = {
  offenburg: '48.4761%2C7.9448',
  donaueschingen: '47.9530%2C8.4970', tuttlingen: '47.9850%2C8.8180', beuron: '48.0503%2C8.9706',
  sigmaringen: '48.0870%2C9.2170', riedlingen: '48.1527%2C9.4735',
  wildbad: '48.7505%2C8.5507', pforzheim: '48.8920%2C8.7050', maulbronn: '49.0003%2C8.8117',
  vaihingen: '48.9320%2C8.9570', walheim: '49.0147%2C9.1513',
  villingen: '48.0587%2C8.4605', rottweil: '48.1680%2C8.6280', sulz: '48.3623%2C8.6316',
  horb: '48.4450%2C8.6900', tuebingen: '48.5160%2C9.0560',
  freudenstadt: '48.4635%2C8.4118', alpirsbach: '48.3450%2C8.4030', hausach: '48.2836%2C8.1755',
  gengenbach: '48.4040%2C8.0140', kehl: '48.5735%2C7.8155',
  ruhestein: '48.5583%2C8.2294', forbach: '48.6822%2C8.3564', rastatt: '48.8580%2C8.2050',
  hinterzarten: '47.9036%2C8.1063', stuehlingen: '47.7450%2C8.4450', waldshut: '47.6230%2C8.2140',
};
const f = (wann, text, min, a, b) => ({ wann, text, min, url: osrm(LL[a], LL[b]) });

// Pro Route: passt (Kurzurteil), fahrten (Ablauf mit Autozeiten), orte (2–3 Ideen je Ort), treffen.
// Ideen: [Text mit {g}/{u}-Markierung, Link]. Zeiten gelten nach Angaben von 2024–2026 für Sa 1.5. (Feiertag) / So 2.5.2027.
export const begleit = {
  donau: {
    passt: 'Sehr gut. Das Begleitfahrzeug nimmt der Donau die lange Bahn-Rückfahrt (ca. 3:15 h mit Umstieg); im Auto ca. 2:35 h. Eigene Wege des Begleitfahrzeugs: ca. 1 h pro Tag.',
    fahrten: [
      f('Sa früh', 'Offenburg → Donaueschingen, alle drei', 95, 'offenburg', 'donaueschingen'),
      f('Sa mittags', 'Donaueschingen → Tuttlingen (Treffpunkt, ca. km 36)', 28, 'donaueschingen', 'tuttlingen'),
      f('Sa nachm.', 'Tuttlingen → Beuron', 28, 'tuttlingen', 'beuron'),
      f('So mittags', 'Beuron → Sigmaringen (Treffpunkt, ca. km 30 {g}geschätzt{/g})', 25, 'beuron', 'sigmaringen'),
      f('So nachm.', 'Sigmaringen → Riedlingen', 28, 'sigmaringen', 'riedlingen'),
      f('So abends', 'Riedlingen → Offenburg, alle drei', 154, 'riedlingen', 'offenburg'),
    ],
    orte: [
      { wann: 'Start · Sa Vormittag', ort: 'Donaueschingen', ideen: [
        ['Donauquelle und Schlosspark: frei zugänglich, Abschied am Start', 'https://www.schwarzwald-tourismus.info/schwarzwald/staedte/der-perfekte-tag/donaueschingen'],
        ['Museum Art.Plus: Fr–So und Feiertag 11–17 Uhr, Eintritt frei → Sa und So offen', 'https://www.museum-art-plus.com/en/your-visit/'],
        ['Fürstenberg Bräustüble: täglich 11–23 Uhr; Brauereiführung, Termine {u}nicht gefunden{/u}', 'https://www.fuerstenberg-beer.com/brewing-and-beer-culture/braeustueble'],
      ] },
      { wann: 'Mitte · Sa Nachmittag, So Vormittag', ort: 'Beuron, Fridingen, Sigmaringen', ideen: [
        ['Knopfmacherfelsen: Aussicht ins Durchbruchstal, großer Parkplatz, Berghaus-Café; 14 min ab Beuron', 'https://lgrbwissen.lgrb-bw.de/printpdf/24702'],
        ['Erzabtei Beuron: Klosterkirche und Gnadenkapelle; laut ADAC täglich 5–20 Uhr {u}unsicher{/u}', 'https://maps.adac.de/poi/erzabtei-beuron-beuron'],
        ['Schloss Sigmaringen (So Vormittag): 2026 ab 10.3. täglich 9:30–17:30 Uhr → So wahrscheinlich offen {u}2027 unsicher{/u}', 'https://www.hohenzollern-schloss.de/en/information-for-visitors'],
      ] },
      { wann: 'Ziel · So Nachmittag', ort: 'Riedlingen', ideen: [
        ['Heuneburg – Keltenstadt Pyrene (15 min): 2026 Di–So und Feiertag 10–17 Uhr ab 1.4. → So wahrscheinlich offen {u}2027 unsicher{/u}', 'https://www.heuneburg-pyrene.de/fileadmin/Broschueren/Veranstaltungen_2026/Heuneburg_SSG_WB_Jahresprogramm_2026_260225_Web_geschuetzt.pdf'],
        ['Altstadt und Museum „Schöne Stiege“: So 14–17 Uhr, „vorübergehend geschlossen“ gemeldet {u}unsicher{/u}', 'https://whichmuseum.com/museum/museum-beautiful-staircase-riedlingen-31584/opening-hours'],
        ['Wimsener Höhle bei Zwiefalten: laut ADAC täglich 10–18 Uhr {u}unsicher{/u}', 'https://maps.adac.de/poi/wimsener-hoehle-reutlingen'],
      ] },
    ],
    treffen: 'Sa Mittag in Tuttlingen (an der Donau), So Mittag in Sigmaringen unter dem Schloss. Parkplätze nah am Radweg {u}nicht recherchiert{/u}. Vom Knopfmacherfelsen sieht die Begleitung das Tal von oben; wir fahren unten vorbei.',
  },
  enz: {
    passt: 'Gut. Kurze Wege (ca. 30–90 min Fahrt pro Tag), viel Angebot; das Begleitfahrzeug spart hin und zurück je 2–3 Umstiege.',
    fahrten: [
      f('Sa früh', 'Offenburg → Bad Wildbad, alle drei', 80, 'offenburg', 'wildbad'),
      f('Sa nachm.', 'Bad Wildbad → Pforzheim (vormittags bleibt das Begleitfahrzeug in Bad Wildbad)', 31, 'wildbad', 'pforzheim'),
      f('So vorm.', 'Pforzheim → Kloster Maulbronn', 25, 'pforzheim', 'maulbronn'),
      f('So mittags', 'Maulbronn → Vaihingen an der Enz (Treffpunkt, ca. km 30 {g}geschätzt{/g})', 16, 'maulbronn', 'vaihingen'),
      f('So nachm.', 'Vaihingen → Walheim', 29, 'vaihingen', 'walheim'),
      f('So abends', 'Walheim → Offenburg, alle drei', 109, 'walheim', 'offenburg'),
    ],
    orte: [
      { wann: 'Start · Sa Vormittag', ort: 'Bad Wildbad', ideen: [
        ['Baumwipfelpfad Schwarzwald: Mai–Okt ca. 9:30–18 Uhr {u}Quellen widersprechen sich{/u} → Sa wahrscheinlich offen', 'https://treetop-walks.com/schwarzwald/en/treetop-walk/visitor-information/'],
        ['Sommerbergbahn ab Uhlandplatz, unter 10 min hinauf; Fahrplan {u}nicht gefunden{/u}', 'https://www.bad-wildbad.de/en/sommerberg-funicular-railway'],
        ['Palais Thermal: Feiertag 10–22 Uhr laut Verzeichnis → Sa wahrscheinlich offen; ab 12 Jahren', 'https://bad-wildbad.de/en/palais-thermal'],
      ] },
      { wann: 'Mitte · Sa Nachmittag, So Vormittag', ort: 'Pforzheim, Maulbronn', ideen: [
        ['Gasometer Pforzheim (360°-Panorama): täglich 10–18 Uhr, auch Feiertage → Sa und So offen', 'https://www.museum.de/museen/gasometer-pforzheim'],
        ['Schmuckmuseum Pforzheim: nur Mi–So {u}Feiertag unsicher{/u}', 'https://www.schmuckmuseum.de/en'],
        ['Kloster Maulbronn (UNESCO): März–Okt täglich 9:30–17:30 Uhr → So offen', 'https://tourispo.de/sehenswuerdigkeit/kloster-maulbronn_preise-und-oeffnungszeiten.html'],
      ] },
      { wann: 'Ziel · So Nachmittag', ort: 'Walheim, Besigheim', ideen: [
        ['Altstadt Besigheim an der Enzmündung, Weinkanzel am Niedernberg: frei zugänglich', 'https://www.ich-geh-wandern.de/die-enz-muendung-und-die-weinkanzel-am-niedernberg-besigheim'],
        ['Hessigheimer Felsengärten („Schwäbische Dolomiten“), Weinstuben: frei zugänglich', 'https://de.wikivoyage.org/wiki/Hessigheim'],
      ] },
    ],
    treffen: 'Sa in Bad Wildbad zweimal: am Start und wenn wir von der Quelle zurück durchkommen (wann, {u}unsicher{/u}). So Mittag in Vaihingen an der Enz. Parkplätze am Radweg {u}nicht recherchiert{/u}.',
  },
  neckar: {
    passt: 'Gut. Die kürzesten Autowege der Top 3 (ca. 1 h Fahrt pro Tag), Tübingen ist als Ziel für die Begleitung am attraktivsten.',
    fahrten: [
      f('Sa früh', 'Offenburg → Villingen, alle drei', 84, 'offenburg', 'villingen'),
      f('Sa mittags', 'Villingen → Rottweil (Treffpunkt, ca. km 27–29)', 27, 'villingen', 'rottweil'),
      f('Sa nachm.', 'Rottweil → Sulz', 25, 'rottweil', 'sulz'),
      f('So vorm.', 'Sulz → Horb (Kaffee, ca. km 20 {g}geschätzt{/g})', 17, 'sulz', 'horb'),
      f('So mittags', 'Horb → Tübingen', 32, 'horb', 'tuebingen'),
      f('So abends', 'Tübingen → Offenburg, alle drei', 107, 'tuebingen', 'offenburg'),
    ],
    orte: [
      { wann: 'Start · Sa Vormittag', ort: 'Villingen-Schwenningen', ideen: [
        ['Schwenninger Moos mit Neckarursprung: rund um die Uhr frei, Rundweg 3,5 km', 'https://www.villingen-schwenningen.de/en/tourism-experience/experience-vs/places-of-interest/city-district-schwenningen/'],
        ['Franziskanermuseum Villingen: So und Feiertag 11–17 Uhr, Sa 13–17 Uhr → Sa offen, ab wann {u}unsicher{/u}', 'https://www.museum.de/en/museen/franziskanermuseum'],
      ] },
      { wann: 'Mitte · Sa Nachmittag, So Vormittag', ort: 'Rottweil, Sulz, Horb', ideen: [
        ['Testturm Rottweil, Aussichtsplattform: Fr–So und Feiertag 10–18 Uhr {u}nicht vom Betreiber bestätigt{/u}', 'https://testturm.tkelevator.com/global-en/your-visit/'],
        ['Wasserschloss Glatt: April–Okt Sa, So, Feiertag 11–18 Uhr → Sa und So offen', 'https://whichmuseum.com/museum/wasserschloss-glatt-sulz-am-neckar-28608/opening-hours'],
        ['Horb am Neckar: Fachwerk und Stadtmauer, frei zugänglich', 'https://de.wikivoyage.org/wiki/Neckartal-Radweg'],
      ] },
      { wann: 'Ziel · So Nachmittag', ort: 'Tübingen', ideen: [
        ['Museum Alte Kulturen im Schloss Hohentübingen: Mi–So 10–17 Uhr → So offen', 'https://www.unimuseum.uni-tuebingen.de/de/meta/besuchen'],
        ['Stocherkahnfahrt: öffentlich Mai–September; ob schon am 2.5. {u}unsicher{/u}', 'https://www.mvp.de/tuebingen/entdecken/stocherkahnfahrten-in-tuebingen/'],
        ['Kloster Bebenhausen (15 min): Kloster ohne Führung, Führungen So 14 und 15 Uhr → So offen', 'https://kloster-bebenhausen.de/en/visitor-information'],
      ] },
    ],
    treffen: 'Sa Mittag in Rottweil (Altstadt über dem Tal, Radweg unten), So in Horb (Kaffee) oder Rottenburg (Mittag, ca. km 42 {g}geschätzt{/g}). Parkplätze am Radweg {u}nicht recherchiert{/u}.',
  },
  kinzig: {
    passt: 'Bringt wenig: Die Kinzig braucht ohnehin keinen Caddy, das Ziel ist der Ausgangspunkt Offenburg. Das Begleitfahrzeug wäre vor allem Gesellschaft.',
    fahrten: [
      f('Sa früh', 'Offenburg → Freudenstadt, alle drei', 51, 'offenburg', 'freudenstadt'),
      f('Sa mittags', 'Freudenstadt → Alpirsbach', 20, 'freudenstadt', 'alpirsbach'),
      f('Sa nachm.', 'Alpirsbach → Hausach', 30, 'alpirsbach', 'hausach'),
      f('So mittags', 'Hausach → Gengenbach', 26, 'hausach', 'gengenbach'),
      f('So nachm.', 'Kehl → Offenburg', 19, 'kehl', 'offenburg'),
    ],
    orte: [
      { wann: 'Start · Sa Vormittag', ort: 'Freudenstadt, Alpirsbach', ideen: [
        ['Großer Marktplatz Freudenstadt', 'https://www.wildganz.com/radfernweg/kinzigtal-radweg'],
        ['Kloster Alpirsbach: April–Okt, So/Feiertag ab 11 Uhr {u}Quellen widersprechen sich{/u}', 'https://www.kloster-alpirsbach.de/en/visitor-information'],
      ] },
      { wann: 'Mitte · Sa Nachmittag, So Vormittag', ort: 'Hausach, Wolfach', ideen: [
        ['Dorotheenhütte Wolfach (Glashütte, Glasmuseum, Café): Mi–So und Feiertag 10–16 Uhr → Sa und So offen', 'https://www.dorotheenhuette.info/en/praktische-infos/oeffnungszeiten'],
        ['Freilichtmuseum Vogtsbauernhof Gutach: 2026 täglich 9–18 Uhr (22.3.–1.11.) → Sa und So wahrscheinlich offen {u}2027 unsicher{/u}', 'https://microsites.bahn.de/regional-de/regionen/baden-wuerttemberg/ausflugstipps/kultur/freilichtmuseum_vogtsbauernhof'],
      ] },
      { wann: 'Ziel · So Nachmittag', ort: 'Gengenbach, Kehl', ideen: [
        ['Altstadt Gengenbach an der Strecke', 'https://de.wikipedia.org/wiki/Gengenbach'],
        ['Kehl: über die Rheinbrücke nach Straßburg {u}Einschätzung, ohne Quelle{/u}', 'https://de.wikipedia.org/wiki/Kehl'],
      ] },
    ],
    treffen: 'Unterwegs liegen 14 Bahnhöfe und viele Orte an der Strecke; Treffpunkte {u}nicht recherchiert{/u}.',
  },
  murg: {
    passt: 'Geht, mit kurzen Wegen für das Begleitfahrzeug, aber die Tour bleibt zu kurz für 2 × 60–70 km.',
    fahrten: [
      f('Sa früh', 'Offenburg → Ruhestein, alle drei', 48, 'offenburg', 'ruhestein'),
      f('Sa nachm.', 'Ruhestein → Forbach', 45, 'ruhestein', 'forbach'),
      f('So nachm.', 'Forbach → Rastatt', 37, 'forbach', 'rastatt'),
      f('So abends', 'Rastatt → Offenburg, alle drei', 42, 'rastatt', 'offenburg'),
    ],
    orte: [
      { wann: 'Start · Sa Vormittag', ort: 'Ruhestein', ideen: [
        ['Nationalparkzentrum Ruhestein: Di–So und Feiertag 10–18 Uhr {u}Quellen widersprechen sich{/u}', 'https://www.schwarzwald-tourismus.info/attraktionen/nationalparkzentrum-ruhestein-6df3b9881e'],
        ['Spaziergang zum Wildsee; im Winter teils gesperrt, Ende April {u}unsicher{/u}', 'https://www.ich-geh-wandern.de/vom-nationalparkzentrum-ruhestein-zum-wildsee-nationalpark-schwarzwald'],
      ] },
      { wann: 'Mitte · Sa Nachmittag, So Vormittag', ort: 'Forbach, Gernsbach', ideen: [
        ['Holzbrücke Forbach, frei zugänglich', 'https://de.wikivoyage.org/wiki/Tour_de_Murg'],
        ['Schloss Eberstein über Gernsbach; Zeiten {u}nicht recherchiert{/u}', 'https://de.wikivoyage.org/wiki/Tour_de_Murg'],
      ] },
      { wann: 'Ziel · So Nachmittag', ort: 'Rastatt', ideen: [
        ['Schloss Favorite: Saison ab Mitte März, nur mit Führung, Zeiten {u}unsicher{/u}; Garten frei', 'https://www.schloss-favorite-rastatt.de/en/visitor-information'],
        ['Residenzschloss Rastatt: Führungen April–Okt Do–So und Feiertag 14, 15, 16 Uhr {u}Quellen widersprechen sich{/u}', 'https://tourispo.de/schloss-burg/residenzschloss-rastatt_preise-und-oeffnungszeiten.html'],
      ] },
    ],
    treffen: 'Die Murgtalbahn begleitet die ganze Strecke; Treffpunkte {u}nicht recherchiert{/u}.',
  },
  wutach: {
    passt: 'Geht, mit gutem Angebot am Start, aber Tag 2 bleibt zu kurz und die Route folgt nicht dem Fluss.',
    fahrten: [
      f('Sa früh', 'Offenburg → Hinterzarten, alle drei', 72, 'offenburg', 'hinterzarten'),
      f('Sa nachm.', 'Hinterzarten → Stühlingen', 47, 'hinterzarten', 'stuehlingen'),
      f('So mittags', 'Stühlingen → Waldshut', 27, 'stuehlingen', 'waldshut'),
      f('So abends', 'Waldshut → Offenburg, alle drei', 116, 'waldshut', 'offenburg'),
    ],
    orte: [
      { wann: 'Start · Sa Vormittag', ort: 'Hinterzarten, Titisee', ideen: [
        ['Schwarzwälder Skimuseum: Feiertag 12–17 Uhr laut Verzeichnis {u}unsicher{/u}', 'https://whichmuseum.com/museum/schwarzwalder-skimuseum-im-hugenhof-hinterzarten-32335/opening-hours'],
        ['Titisee: Rundfahrt (25 min) oder Boot mieten; Saisonbeginn {u}nicht gefunden{/u}', 'https://www.hochschwarzwald.de/attraktionen/bootsvermietung-rundfahrten-titisee-f15475eacc'],
      ] },
      { wann: 'Mitte · Sa Nachmittag, So Vormittag', ort: 'Stühlingen, Blumberg', ideen: [
        ['Sauschwänzlebahn: Saison 2026 ab 25.4.; 2027 {u}unsicher{/u}', 'https://www.festivalsindeutschland.de/festival/sauschwaenzlebahn-blumberg'],
        ['Unterlauf der Wutach mit Stühlingen, Eggingen, Wutöschingen; Ideen vor Ort {u}nicht recherchiert{/u}', 'https://wikipedia.com/wiki/Wutach_River'],
      ] },
      { wann: 'Ziel · So Nachmittag', ort: 'Waldshut-Tiengen', ideen: [
        ['Altstadt Waldshut mit Kaiserstraße: frei zugänglich', 'https://de.wikivoyage.org/wiki/Waldshut'],
        ['Tiengen: Storchenturm, Schloss, Altstadt jederzeit frei zugänglich', 'https://familienausflug.info/ausflugsziel/historische-altstadt-tiengen'],
      ] },
    ],
    treffen: 'Treffpunkte {u}nicht recherchiert{/u}.',
  },
};

export const begleitVorschlag = 'Mit Begleitfahrzeug passt die Donau am besten: Die Autowege sind kurz, das Angebot an Start, Mitte und Ziel ist das stärkste, und die lange Bahn-Rückfahrt entfällt. Knapp dahinter Neckar (kürzeste Autowege, Tübingen) und Enz (Maulbronn, Gasometer, Therme). Die Top 3 ändern sich nicht.';

// Idee 0012: Caddy-Variante je Route für die Gesamt-Autostrecke (aus docs/recherche/logistik.md).
// bei: 'start' = Caddy hin und zurück zum Start (2 × Offenburg → Start), 'ziel' = 2 × Offenburg → Ziel.
// Murg und Wutach haben keine Logistik-Recherche: dort wie im Beispiel der Idee 2 × Start.
export const caddyVariante = {
  donau: { bei: 'start', text: '(a) Caddy zum Start, Bahn zurück (Plan B; Vorschlag ist ohne Caddy)' },
  enz: { bei: 'ziel', text: '(b) Caddy zum Ziel, Bahn zum Start' },
  neckar: { bei: 'start', text: '(a) Caddy zum Start, Bahn zurück' },
  kinzig: { bei: 'start', text: 'Caddy als Plan B zum Start (Vorschlag ist ohne Caddy)' },
  murg: { bei: 'start', text: 'Caddy zum Start, Bahn zurück {u}nicht in logistik.md{/u}' },
  wutach: { bei: 'start', text: 'Caddy zum Start, Bahn zurück {u}nicht in logistik.md{/u}' },
};
