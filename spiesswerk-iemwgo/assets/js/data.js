/* SPIESSWERK Bar & Grill — Speisekarte, Mittagskarte, Bar, Öffnungszeiten.
   Quelle: spiesswerk.de (Speisen-Unterseiten, Cocktails, Startseite) + spiesswerk.dipago.de (Mittagskarte), abgerufen 04.12.2026.
   Preise in Euro inkl. MwSt. und Bedienung. Kennzeichen: veg = vegetarisch, vegan, scharf. */
window.SM = {
  /* Küche laut Startseite („neue Öffnungszeiten“): Mo–Do 11:30–14:30 + 17–21, Fr 11:30–14:30 + 17–22, Sa 11:30–22, So/Feiertag 11:30–21.
     0 = Sonntag … 6 = Samstag. Zwei Zeitfenster: open/close + open2/close2. */
  HOURS: [
    { open: '11:30', close: '21:00' },
    { open: '11:30', close: '14:30', open2: '17:00', close2: '21:00' },
    { open: '11:30', close: '14:30', open2: '17:00', close2: '21:00' },
    { open: '11:30', close: '14:30', open2: '17:00', close2: '21:00' },
    { open: '11:30', close: '14:30', open2: '17:00', close2: '21:00' },
    { open: '11:30', close: '14:30', open2: '17:00', close2: '22:00' },
    { open: '11:30', close: '22:00' }
  ],
  SAME_DAY_UNTIL: '17:00',
  LAST_SLOT_BEFORE_CLOSE: 60,
  PHONE: '0821 780 88 802',
  PHONE_HREF: 'tel:+4982178088802',

  /* Spieß-Spezialitäten = Bestseller (über Lavastein, ab 17 Uhr, Sa/So/Feiertag ganztags) */
  FAVS: [
    { n: 'Premium Filet Spiess', w: '250 g', p: '34,50', d: 'Rinderfiletspitzen – sehr zart und fast fettfrei.', tab: 'spiesse' },
    { n: 'Rib Eye Spiess', w: '250 g', p: '27,90', d: 'Rib Eye mit schöner Fett-Marmorierung.', tab: 'spiesse' },
    { n: 'Black Angus Hüft Spiess', w: '250 g', p: '26,70', d: 'Reines Black Angus Rind – zart und mager.', tab: 'spiesse' },
    { n: 'Garnelen Spiess', w: 'King Prawns', p: '29,90', d: 'King Prawns vom Lavastein.', tab: 'spiesse' },
    { n: 'Fitness Spiess', w: '250 g', p: '21,20', d: 'Pute – fettfrei und kalorienarm.', tab: 'spiesse' }
  ],

  LUNCH: {
    validFrom: '19.10.2026',
    time: 'Montag bis Freitag, 11:30–14:30 Uhr',
    prices: [
      ['Mittagsburger mit Pommes', '11,50', 'mit Kartoffelecken 12,50 · als Double 13,00'],
      ['Vegetarischer Mittagsburger', '10,50', 'mit Kartoffelecken 11,50'],
      ['Mittagsgericht', '13,50', ''],
      ['Vegetarisch / vegan', '12,50', '']
    ],
    days: [
      { d: 'Montag', burger: 'Cheeseburger mit Bacon – Patty, Cheddar, Bacon, Burgersauce', dish: 'Großer bunter Salat mit gegrilltem Beef-Patty, Balsamico-Dressing und Knoblauchbrot', veg: 'Crispy Soja-Burger „Chicken Style“ mit BBQ-Sauce und Julienne-Pommes', vegTag: 'vegan' },
      { d: 'Dienstag', burger: 'Westernburger – Patty, Röstzwiebeln, BBQ-Sauce', dish: 'Krosse Rinderstreifen vom Grill mit Pfefferrahmsauce und Butterspätzle', veg: 'Kässpätzle mit Röstzwiebeln und kleinem grünen Salat', vegTag: 'veg' },
      { d: 'Mittwoch', burger: 'Cheeseburger mit Champignons – Patty, Cheddar, gebratene Champignons', dish: 'Zarte Medaillons vom Rind mit Kräuterbutter und Ofenkartoffel mit Sauerrahm', veg: 'Double Gemüse-Rösti-Taler mit Salatbouquet und Sweet-Chili-Dip', vegTag: 'vegan' },
      { d: 'Donnerstag', burger: 'Tennessee-Burger – Patty, Onionrings, BBQ-Sauce', dish: 'Putensteak „low carb“ vom Grill mit Kräuterbutter und buntem Pfannengemüse', veg: 'Buntes Pfannengemüse, Basmatireis und Tomatensugo', vegTag: 'vegan' },
      { d: 'Freitag', burger: 'Mozzarella-Onion-Burger – Patty, Mozzarella-Onion-Ring, Sweet-Chili-Sauce', dish: 'Knuspriges Hähnchenbrustschnitzel mit lauwarmem Gurken-Kartoffelsalat', veg: '2 Crispy Soja-Taler mit lauwarmem Gurken-Kartoffelsalat', vegTag: 'vegan' }
    ]
  },

  /* Hauptkategorien für die Speisekarte auf dem Telefon (karte-m.js) */
  MOBILE_CATS: [
    { label: 'Vorspeisen', ch: 'vorspeisen', g: [0] },
    { label: 'Suppen', ch: 'vorspeisen', g: [1] },
    { label: 'Salate', ch: 'vorspeisen', g: [2] },
    { label: 'Hängende Spieße', ch: 'spiesse', g: [0] },
    { label: 'Steaks', ch: 'steaks', g: [0, 1] },
    { label: 'Burger', ch: 'steaks', g: [2] },
    { label: 'Vegetarisch & vegan', ch: 'vegan' },
    { label: 'Beilagen & Saucen', ch: 'spiesse', g: [1] },
    { label: 'Desserts', ch: 'dessert', g: [0] },
    { label: 'Kids', ch: 'dessert', g: [1] }
  ],
  MOBILE_TAGS: { veg: 'vegetarisch', vegan: 'vegan', scharf: 'scharf' },
  MENU: [
    {
      id: 'vorspeisen', tab: 'Vorspeisen & Salate', title: 'Vorspeisen, Suppen & Salate',
      groups: [
        { h: 'Vorspeisen', items: [
          { n: 'Carpaccio', d: 'Rind, Limette, Trüffelöl, Rucola, Champignons, Parmesan, Knoblauchbrot', p: 15.3 },
          { n: 'Garnelenpfännchen', d: 'Garnele, Champignons, Kirschtomate, Knoblauchöl, Chili, Knoblauchbrot', p: 18.7, t: ['scharf'] },
          { n: 'Beeftello Tonnato', d: 'vom Black-Angus-Rind, Thunfischsauce, Kapern', p: 16.7 },
          { n: 'Maiskolben vom Grill', d: 'Kräuterbutter', p: 6.5, t: ['veg'] },
          { n: 'Grüne Oliven', d: 'Knoblauchbrot, Aioli', p: 9.5, t: ['veg'] },
          { n: 'Kleiner Vorspeisensalat', d: 'bunt gemischt, Dressing nach Wahl', p: 6.9, t: ['veg'] }
        ] },
        { h: 'Suppen', items: [
          { n: 'Curry-Chili-Suppe', d: 'Sahnetopping, Riesengarnele', p: 9.7, t: ['scharf'] },
          { n: 'Kartoffel-Trüffelsuppe', p: 9.7, t: ['veg'] },
          { n: 'Rinderkraftbrühe', d: 'mit Kräuterflädle-Einlage', p: 9.7 },
          { n: 'Pikante Tomatensuppe', d: 'mit Parmesanspänen', p: 8.6, t: ['veg', 'scharf'] }
        ] },
        { h: 'Salate', note: 'Große Portion gemischter Salate, frisches Knoblauchbrot, Dressing nach Wahl: Vinaigrette (vegan), Kräuter-Balsamico (vegan), Joghurt-Dressing oder SPIESSWERK-Hausdressing', items: [
          { n: 'Salat Rinderfilet', d: 'gegrillte Rinderfiletspitzen', p: 22.0 },
          { n: 'Salat Scampi', d: 'gegrillte King Prawns', p: 22.8 },
          { n: 'Salat Surf & Turf', d: 'Medaillons von Pute und Rind, gegrillte Riesengarnele', p: 22.0 },
          { n: 'Salat Putenbruststreifen', d: 'gegrillt, mit Waldbeeren', p: 19.5 },
          { n: 'Salat Ziegenkäse', d: 'gebratener Ziegenkäse, Honig, Thymian', p: 19.5, t: ['veg'] },
          { n: 'Salat Knusperhähnchen', d: 'gebackene Hähnchenbrust, Parmesanspäne', p: 19.7 }
        ] }
      ]
    },
    {
      id: 'spiesse', tab: 'Hängende Spiesse', title: 'Hängende Spiesse',
      intro: 'Alle Spieß-Spezialitäten grillen wir über Lavastein in der Garstufe Ihrer Wahl – serviert am hängenden Spieß, mit Kräuterbutter und Knoblauchbrot. Täglich ab 17:00 Uhr, samstags sowie an Sonn- und Feiertagen ganztags.',
      groups: [
        { h: 'Vom Spieß', items: [
          { n: 'Premium Filet Spiess', d: 'Rinderfiletspitzen – sehr zart und fast fettfrei', w: [['250 g', 34.5]] },
          { n: 'Rib Eye Spiess', d: 'Rib Eye, schöne Fett-Marmorierung', w: [['250 g', 27.9]] },
          { n: 'Black Angus Hüft Spiess', d: 'reines Black-Angus-Rind – zart und mager', w: [['250 g', 26.7]] },
          { n: 'Garnelen Spiess', d: 'King Prawns', p: 29.9 },
          { n: 'Fitness Spiess', d: 'Pute – fettfrei und kalorienarm', w: [['250 g', 21.2]] }
        ] },
        { h: 'Beilagen & Saucen', items: [
          { n: 'Ofenkartoffel mit Sour Cream', p: 6.5, t: ['veg'] }, { n: 'Kartoffelgratin, hausgemacht', p: 6.9, t: ['veg'] },
          { n: 'Bratkartoffeln mit Zwiebeln', p: 6.9, t: ['vegan'] }, { n: 'Kartoffelecken mit Sour Cream', p: 6.9, t: ['veg'] },
          { n: 'Süßkartoffel-Sticks mit Sour Cream', p: 6.9, t: ['veg'] }, { n: 'Pommes frites', p: 5.0, t: ['vegan'] },
          { n: 'Maiskolben mit Kräuterbutter', p: 6.5, t: ['veg'] }, { n: 'Champignons in Olivenöl und Knoblauch', p: 8.1, t: ['vegan'] },
          { n: 'Buntes Pfannengemüse', p: 6.9, t: ['vegan'] }, { n: 'Grüne Bohnen', p: 6.5, t: ['vegan'] },
          { n: 'Basmatireis', p: 4.5, t: ['vegan'] }, { n: 'Falafel-Bällchen mit Sweet-Chili-Dip', p: 9.8, t: ['vegan'] },
          { n: '2 King Prawns mit Aioli', p: 10.5 }, { n: 'Kleiner Beilagensalat', p: 6.9, t: ['veg'] },
          { n: 'Knoblauchbrot', p: 2.5, t: ['veg'] }, { n: 'Aioli', p: 3.3, t: ['veg'] },
          { n: 'Sauce Béarnaise', p: 3.8, t: ['veg'] }, { n: 'Portwein-Thymian-Sauce', p: 5.0 },
          { n: 'Cognac-Pfefferrahmsauce', d: 'mit grünem Madagaskar-Pfeffer', p: 5.0 }
        ] }
      ]
    },
    {
      id: 'steaks', tab: 'Steaks & Burger', title: 'Steaks, Spezialitäten & Burger',
      intro: 'Unsere Steaks stammen von ganzjährig freilaufenden Rindern aus den besten Gegenden Südamerikas, gegrillt über Lavastein in der Garstufe Ihrer Wahl, mit hausgemachter Kräuterbutter und Knoblauchbrot. Grammangaben beziehen sich auf das Frischgewicht.',
      groups: [
        { h: 'Steaks', items: [
          { n: 'Hüftsteak', d: 'zart und sehr mager', w: [['180 g', 22.9], ['260 g', 27.9]] },
          { n: 'Rib-Eye-Steak', d: 'schön durchzogen mit Fettkern – 500 g nur auf Vorbestellung', w: [['220 g', 29.0], ['320 g', 42.0], ['500 g', 63.9]] },
          { n: 'Rumpsteak', d: 'mit dem typischen Fettrand', w: [['180 g', 26.0], ['280 g', 39.0]] },
          { n: 'Filetsteak', d: 'sehr zart und nahezu fettfrei', w: [['160 g', 33.5]] },
          { n: 'American Tenderloin', d: 'das beste Stück aus der Mitte des Filets, hoch geschnitten', w: [['220 g', 46.0], ['300 g', 63.0]] }
        ] },
        { h: 'Spezialitäten', items: [
          { n: 'Surf & Turf', d: 'Rinderfilet (ca. 160 g) und 3 King Prawns, Grillgemüse, Kartoffelgratin, Sauce Béarnaise', p: 55.0 },
          { n: 'Lachsfilet vom Grill', d: 'Basmatireis, Tomaten-Basilikum-Sauce', p: 29.0 },
          { n: 'Rinderfiletspitzen', d: 'Cognac-Pfefferrahmsauce mit grünem Madagaskar-Pfeffer, Kartoffelecken mit Sour Cream', p: 28.7 }
        ] },
        { h: 'Burger', note: 'Patties vom täglich frisch gewolften Black-Angus-Rind, im Brioche-Brötchen mit Pommes frites. Wir grillen die Patties medium bis durch.', items: [
          { n: 'Hamburger', d: 'Patty, Salat, Salatgurke, Burgersauce', p: 16.9 },
          { n: 'Cheeseburger', d: 'Patty, Cheddar, Salat, Salatgurke, Burgersauce', p: 17.9 },
          { n: 'New York Burger', d: 'Patty, Blue Cheese, Bacon, Salat, Salatgurke, Burgersauce', p: 18.9 },
          { n: 'Fire Burger', d: 'Patty, Cheddar, Speck, Jalapeños, Salat, Salatgurke, Burgersauce', p: 18.9, t: ['scharf'] },
          { n: 'Spezialburger', d: 'Patty, Cheddar, Speck, Salat, Salatgurke, Burgersauce', p: 18.9 },
          { n: 'Ziegenkäse-Burger', d: 'Patty, gebratener Ziegenkäse, Honig, Salat, Salatgurke, Burgersauce', p: 18.9 },
          { n: 'Low-Carb-Burger', d: 'ohne Brötchen und Pommes – Patty, Salatbouquet, Burgersauce', p: 13.5 }
        ] }
      ]
    },
    {
      id: 'vegan', tab: 'Vegetarisch & vegan', title: 'Vegetarisch & vegan',
      groups: [
        { h: 'Aus der grünen Küche', items: [
          { n: 'Fitness Bowl', d: 'Basmatireis, Kichererbsen, Edamame, Mango, Rucola, vegane Nuggets „Hähnchen Art“, Soja-Dressing, schwarzer Sesam', p: 19.8, t: ['vegan'] },
          { n: 'Veggie Italy Burger', d: 'Gemüsepatty, Cheddar, Basilikumpesto, Salat, Salatgurke, mit Pommes frites', p: 15.5, t: ['veg'] },
          { n: 'Veggie Champignons', d: 'in Olivenöl und Knoblauch, Basmatireis, Tomatensauce, Grillgemüse, Beilagensalat mit veganer Vinaigrette', p: 18.9, t: ['vegan'] },
          { n: 'Veggie Ofenkartoffel', d: 'Sauerrahm, Grillgemüse, Beilagensalat mit veganer Vinaigrette', p: 16.5, t: ['veg'] },
          { n: 'Veganer Mix', d: 'Grillgemüse, Basmatireis, Curry-Chili-Sauce', p: 17.2, t: ['vegan', 'scharf'] },
          { n: 'Salat Falafel', d: 'große Portion gemischter Salate, Falafel-Bällchen, vegane Vinaigrette', p: 17.9, t: ['vegan'] },
          { n: '2 Gemüse-Rösti', d: 'an knackigem Salatbouquet, Sweet-Chili-Sauce', p: 16.3, t: ['vegan'] }
        ] }
      ]
    },
    {
      id: 'dessert', tab: 'Kids & Desserts', title: 'Desserts & für Kids',
      groups: [
        { h: 'Desserts', items: [
          { n: 'Crème brûlée', d: 'Tonkabohne, heiße Himbeeren', p: 11.2, t: ['veg'] },
          { n: 'Dunkle Schokoladenmousse', d: 'mit Jack Daniel’s Tennessee Honey', p: 11.2, t: ['veg'] },
          { n: 'White Manhattan', d: 'weiße Schokolade, Passionsfrucht, Crumble', p: 11.0, t: ['veg'] },
          { n: 'Profiteroles', d: '3 Windbeutel in dunkler und weißer Schokolade, Sahne', p: 10.1, t: ['veg'] },
          { n: 'New York Cheesecake', d: 'Erdbeersauce, Sahne', p: 8.4, t: ['veg'] },
          { n: 'Hot Love', d: '3 Kugeln Vanilleeis, Sahne, heiße Himbeeren', p: 7.8, t: ['veg'] },
          { n: 'Kugel Eis', d: 'Vanille, Schokolade, Erdbeere oder Cassis', p: 1.5, t: ['veg'] }
        ] },
        { h: 'Für Kids bis 12 Jahre', items: [
          { n: 'Chicken Nuggets', d: 'Pommes, Ketchup, Mayo', p: 9.9 },
          { n: 'Kinderburger', d: 'Patty, Salat, Salatgurke, Burgersauce, Pommes', p: 9.8 },
          { n: 'Kindercheeseburger', d: 'mit Cheddar und Pommes', p: 10.9 },
          { n: 'Knusperschnitzel', d: 'gebackenes Hähnchenschnitzel, Pommes, Ketchup, Mayo', p: 9.9 }
        ] }
      ],
      foot: 'Alle Preise in Euro inkl. MwSt. und Bedienung.'
    }
  ],

  /* Bar: Auswahl aus /cocktails-whiskey-gin-co/ (24 cl, Happy Hour 17–18 Uhr minus 1,– €) */
  BAR: [
    { n: 'Touch Down', d: 'Wodka, Apricot Brandy, Grenadine, Maracuja, Zitrone, Lime', p: 8.9 },
    { n: 'Whiskey Sour', d: 'Bulleit Bourbon, Zucker, Zitrone, Eiweiß', p: 7.9 },
    { n: 'Lynchburg Lemonade', d: 'Jack Daniel’s, Triple Sec, Limette, Zitronenlimonade', p: 7.9 },
    { n: 'Negroni', d: 'Campari, roter Martini, Gin', p: 7.9 },
    { n: 'Mojito', d: 'Havana Club, Limette, Minze, Soda', p: 7.9 },
    { n: 'Rhabarber Lover', d: 'alkoholfrei – Ingwer, Limette, Rhabarbersaft, Soda', p: 7.2 }
  ]
};
