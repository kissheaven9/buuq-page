/* SteakManufaktur — Speisekarte, Bar, offene Weine, Öffnungszeiten.
   Quelle: steakmanufaktur.com (/karte/, /karte/drinks/, /karte/wein/), abgerufen 04.12.2026.
   Preise in Euro inkl. MwSt. und Bedienung. Kennzeichen: veg = vegetarisch, vegan. */
window.SM = {
  /* Öffnung: Mo–Do ab 17:30, Fr–So ab 17:00, Küche bis 21:30 (laut steakmanufaktur.com). 0 = Sonntag … 6 = Samstag */
  HOURS: [
    { open: '17:00', close: '21:30' },
    { open: '17:30', close: '21:30' },
    { open: '17:30', close: '21:30' },
    { open: '17:30', close: '21:30' },
    { open: '17:30', close: '21:30' },
    { open: '17:00', close: '21:30' },
    { open: '17:00', close: '21:30' }
  ],
  /* Online-Reservierung für denselben Abend bis 14:00 Uhr (laut /reservierung/) */
  SAME_DAY_UNTIL: '14:00',
  PHONE: '0821 780 88 800',
  PHONE_HREF: 'tel:+4982178088800',

  /* Vier Herkünfte — wörtlich nach „Fleischqualität“ auf steakmanufaktur.com */
  ORIGINS: [
    { n: 'U.S. Prime', where: 'Nebraska, USA', how: 'dry & wet aged', d: 'Die höchste Qualitätsstufe des US-Landwirtschaftsministeriums – feine Marmorierung, kräftiger Geschmack.' },
    { n: 'Black Angus', where: 'Argentinien', how: 'Rind', d: 'Zart und aromatisch – vom Black Angus kommen Filet, Surf & Turf und der Zwiebelrostbraten.' },
    { n: 'Jungbulle', where: 'Bayern', how: 'dry aged', d: 'Aus der Region, trocken gereift – mit nussigem, konzentriertem Aroma.' },
    { n: 'Kobe Beef', where: 'Japan', how: 'original', d: 'Feinstes Original-Kobe, serviert in der „Premium Choice“ mit Butter vom schwarzen Knoblauch.' }
  ],

  /* Empfehlungen: aus Rezensionen (Restaurant Guru, Google, Dez. 2026) und Karte */
  FAVS: [
    { img: 'steak', n: 'Rib-Eye-Steak', p: 'ab 29,00', d: 'Fein marmoriert, saftig, mit Fettauge – 220 oder 320 g.', tab: 'steaks' },
    { img: 'salz', n: 'Premium Choice', p: '111,00', d: 'Original Kobe, Flanksteak und Black-Angus-Filet, 350 g, Butter vom schwarzen Knoblauch.', tab: 'steaks' },
    { img: 'reifeschrank-q', n: 'U.S. Prime dry aged', p: 'nach Angebot', d: 'Aus dem Reifeschrank im Gastraum – welche Stücke heute bereit sind, sagt Ihnen das Team.', tab: 'steaks', src: 'Foto: Gast auf Restaurant Guru' }
  ],

  /* Hauptkategorien für die Speisekarte auf dem Telefon (karte-m.js) */
  MOBILE_CATS: [
    { label: 'Vorspeisen', ch: 'vorspeisen' },
    { label: 'Salate', ch: 'salate', g: [0] },
    { label: 'Suppen', ch: 'salate', g: [1] },
    { label: 'Steaks', ch: 'steaks' },
    { label: 'Klassiker', ch: 'klassiker' },
    { label: 'Fisch', ch: 'fisch', g: [0] },
    { label: 'Vegetarisch & vegan', ch: 'fisch', g: [1] },
    { label: 'Dessert', ch: 'dessert' }
  ],
  MOBILE_TAGS: { veg: 'vegetarisch', vegan: 'vegan' },
  MENU: [
    {
      id: 'vorspeisen', tab: 'Vorspeisen', title: 'Vorspeisen',
      groups: [
        { h: 'Zum Auftakt', items: [
          { n: 'Vorspeisensalat', d: 'mit Granatapfel- und anderen Kernen, hausgemachtes Johannisbeer-Balsamico-Dressing – gluten- und laktosefrei', p: 6.5, t: ['vegan'] },
          { n: 'Thunfisch-Tatar', d: 'angemacht mit Ponzu, dazu Guacamole, eingelegte Radieschen und Baby-Salat', p: 15.9 },
          { n: 'Garnelen', d: 'in pikantem Knoblauch-Olivenöl mit Kirschtomaten und Petersilie', p: 17.7 },
          { n: 'Tatar vom Rind', d: 'mit Parmesan-Brotchip, gesalzener Butter, Wachtelei und gemischten Salaten an Mango-Vinaigrette', w: [['klein', 16.7], ['groß', 24.6]] },
          { n: 'Getrüffeltes Carpaccio vom U.S. Filet', d: 'handgeklopft, hausgemachtes Trüffelöl, Rucola, Parmesan, geröstete Pinienkerne, gehobelter schwarzer Trüffel', p: 17.8 },
          { n: 'Vorspeisenplatte ab 2 Personen', d: 'Rindertatar, Datteln im Speckmantel, geräucherter Lachs, Falafelbällchen mit Hummus, mit Honig karamellisierter Ziegenkäse – pro Person', p: 17.5 }
        ] }
      ]
    },
    {
      id: 'salate', tab: 'Salate & Suppen', title: 'Salate & Suppen',
      groups: [
        { h: 'Salate', items: [
          { n: 'Caesar Salad', d: 'Romanasalat, gegrillte Hähnchenbrust, hausgemachtes Caesar-Dressing', w: [['Hähnchen', 19.8], ['mit Garnelen', 22.5]] },
          { n: 'Großer gemischter Blattsalat mit Kernen', d: 'mit hausgemachtem Johannisbeer-Balsamico-Dressing (vegan, gluten- und laktosefrei)', w: [['Hähnchenbrust', 19.8], ['Rinderfiletspitzen 170 g', 22.5], ['Garnelen', 22.5], ['Falafel', 18.9]] }
        ] },
        { h: 'Suppen', items: [
          { n: 'Samtsüppchen von Mango, Curry und Zitronengras', d: 'auf Wunsch mit gebratenem Garnelenspieß', w: [['vegan', 8.0], ['mit Garnelen', 10.5]], t: ['vegan'] },
          { n: 'Consommé von der Rinderbrühe', d: 'mit Markklößchen und Flädle', p: 9.0 }
        ] }
      ]
    },
    {
      id: 'steaks', tab: 'Steaks', title: 'Steaks',
      intro: 'Beilagen und frisches Gemüse wählen Sie im Restaurant. Grammangaben vor dem Grillen.',
      groups: [
        { h: 'Vom Grill', items: [
          { n: 'Hüftsteak', d: 'geschmackvolles, mageres Muskelstück', w: [['180 g', 22.9]] },
          { n: 'Rumpsteak', d: 'der Klassiker mit Fettrand', w: [['280 g', 39.0]] },
          { n: 'Rib-Eye-Steak', d: 'fein marmoriert, saftig, mit Fettauge', w: [['220 g', 29.0], ['320 g', 42.0]] },
          { n: 'Filet', d: 'sehr zart und fettfrei', w: [['160 g', 33.5], ['220 g', 46.0], ['300 g', 63.0]] }
        ] },
        { h: 'Premium Choice', note: 'Unser Signature-Teller', items: [
          { n: 'Premium Choice', d: 'Feinstes original Kobe Beef, Flanksteak und zartes Filet vom Black-Angus-Rind. Dazu hausgemachte japanische Butter vom schwarzen Knoblauch und eine Beilage Ihrer Wahl', w: [['350 g', 111.0]] }
        ] }
      ]
    },
    {
      id: 'klassiker', tab: 'Klassiker', title: 'Klassiker',
      groups: [
        { h: 'Aus der Küche', items: [
          { n: 'Gegrillte Hähnchenbrust', d: 'mit Erdnuss-Chili-Sauce, Steakhouse-Fritten und kleinem gemischten Salat', p: 22.0 },
          { n: 'Rinderfilet-Geschnetzeltes', d: 'in grüner Pfeffersauce, Butterspätzle und kleiner gemischter Salat', p: 23.5 },
          { n: 'Zwiebelrostbraten', d: 'vom Black-Angus-Hüftsteak (180 g) an Portweinjus, Kässpätzle, Röstzwiebeln und kleiner gemischter Salat', p: 29.9 },
          { n: 'Lammrücken', d: 'an Portweinjus, Rosmarinkartoffeln und grüne Bohnen mit Speck und Zwiebeln', p: 32.0 },
          { n: 'Surf & Turf „Saint Tropez“', d: 'Filetsteak vom Black-Angus-Rind (220 g), gegrillter Langustenschwanz, Sauce Béarnaise, mediterranes Gemüse und Kartoffelgratin mit würzigem Taleggio', p: 75.0 }
        ] }
      ]
    },
    {
      id: 'fisch', tab: 'Fisch & Veggie', title: 'Fisch, vegetarisch & vegan',
      groups: [
        { h: 'Fisch & Co.', items: [
          { n: 'Frisches Lachsfilet', d: 'mit Rosmarinkartoffeln, mediterranem Gemüse und Sauce Béarnaise', p: 29.0 },
          { n: 'Gegrillter Thunfisch in Sesamkruste', d: 'dazu ein Ragout aus grünem Spargel, Pak Choi und Tomate', p: 35.5 }
        ] },
        { h: 'Vegetarisch & vegan', items: [
          { n: 'Arborio-Risotto', d: 'mit verschiedenen Pilzen', p: 19.0, t: ['veg'] },
          { n: 'Gemüse-Tempura', d: 'wechselndes Gemüse im hausgemachten Tempurateig, Wasabi-Mayo, Ponzu und Beilagensalat', p: 18.5, t: ['vegan'] }
        ] }
      ]
    },
    {
      id: 'dessert', tab: 'Dessert', title: 'Dessert',
      groups: [
        { h: 'Zum Schluss', items: [
          { n: 'Toblerone-Mousse au Chocolat', d: 'mit fruchtigem Kirsch-Ragout', p: 9.5, t: ['veg'] },
          { n: 'Crème brûlée', d: 'der Klassiker mit Bourbon-Vanille', p: 9.9, t: ['veg'] },
          { n: 'Cheesecake', d: 'mit Keksboden und Orangensorbet', p: 8.9, t: ['veg'] },
          { n: 'Schoko-Lava-Küchlein', d: 'mit flüssigem Kern, dazu Bourbon-Vanilleeis', p: 10.0, t: ['veg'] },
          { n: 'Schoko-Pistazien-Küchlein', d: 'mit flüssigem Pistazienkern, dazu Pistazieneis', p: 10.0, t: ['veg'] },
          { n: 'Affogato', d: 'eine Kugel Bourbon-Vanilleeis, übergossen mit Espresso', p: 5.0, t: ['veg'] },
          { n: 'Chocolate & Coffee', d: 'eine Kugel Toblerone-Mousse mit Espresso', p: 5.9, t: ['veg'] },
          { n: 'Kugel Eis oder Sorbet', d: 'Erdbeere, Schokolade, Vanille – mit Fruchtgarnitur', p: 2.9, t: ['veg'] },
          { n: 'Dessertvariation ab 2 Personen', d: 'Schoko-Lava-Küchlein, Cheesecake, Toblerone-Mousse, Erdbeereis und Sorbet – pro Person', p: 12.9, t: ['veg'] }
        ] }
      ]
    }
  ],

  /* Bar: Auswahl aus /karte/drinks/ – Signature und Klassiker */
  BAR: [
    { n: 'Manufaktum', d: 'Bacon-infused Bourbon, Zitrone, Zucker, Eiweiß, Baconscheibe. Unser Signature-Drink – die Abwandlung des Whiskey Sour zum Steak.', p: 12.0, sig: true },
    { n: 'Augsburg Mule', d: 'Augsburger „August Gin“, Limette, Angostura, Ginger Beer – der Moscow Mule mit Heimatgin.', p: 10.0, sig: true },
    { n: 'Himbeer-Rosmarin-Daiquiri', d: 'Havana, Zitrone, Eiweiß und unsere hausgemachte Himbeer-Rosmarin-Reduktion.', p: 12.0 },
    { n: 'Old Fashioned', d: 'Woodford Reserve, Zucker, Bitters.', p: 12.0 },
    { n: 'Negroni', d: 'Tanqueray Gin, Campari, Antica Formula – auch als Green Negroni mit P31.', p: 14.0 },
    { n: 'Espresso Martini', d: 'Vodka, Kahlúa, Zucker, Espresso – das Dessert im Glas.', p: 12.0 },
    { n: 'Maranello Zero', d: 'Hausgemachte Himbeer-Rosmarin-Reduktion, Tonic Water – ohne Alkohol.', p: 7.5 }
  ],

  /* Offene Weine 0,2 l aus /karte/wein/ */
  WINE: [
    { c: 'Weiß', n: 'Riesling', o: 'Weinhaus Büchner, Pfalz', p: 8.0 },
    { c: 'Weiß', n: 'Lugana Donini DOC', o: 'S. Pietro, Venetien', p: 9.0 },
    { c: 'Rosé', n: 'Spätburgunder Weißherbst', o: 'Weinhaus Büchner, Pfalz', p: 8.0 },
    { c: 'Rot', n: 'Primitivo Salento', o: 'Produttori Vini Manduria, Apulien', p: 9.0 },
    { c: 'Rot', n: 'Rioja Alavesa', o: 'Eguren Ugarte, Spanien', p: 10.0 },
    { c: 'Rot', n: 'Merlot', o: 'Alois Lageder, Südtirol', p: 14.0 }
  ]
};
