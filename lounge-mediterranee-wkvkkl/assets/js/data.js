/* Lounge Méditerranée — Speisekarte, Öffnungszeiten.
   Quelle: lounge-mediterranee.de (Speisenkarte als Bildergalerie + Startseite), abgerufen 04.12.2026.
   Preise in Euro inkl. Service und MwSt. Kennzeichen: veg = vegetarisch, vegan, scharf. */
window.SM = {
  /* Geöffnet täglich 17:30–22:30 (laut lounge-mediterranee.de). 0 = Sonntag … 6 = Samstag */
  HOURS: [
    { open: '17:30', close: '22:30' },
    { open: '17:30', close: '22:30' },
    { open: '17:30', close: '22:30' },
    { open: '17:30', close: '22:30' },
    { open: '17:30', close: '22:30' },
    { open: '17:30', close: '22:30' },
    { open: '17:30', close: '22:30' }
  ],
  STATUS_WORD: 'Geöffnet',
  /* Online-Reservierung für denselben Abend bis 17:00 Uhr (laut /reservierung/) */
  SAME_DAY_UNTIL: '17:00',
  LAST_SLOT_BEFORE_CLOSE: 90,
  PHONE: '08231 957 46 75',
  PHONE_HREF: 'tel:+4982319574675',

  /* „Auserlesene Kreationen unserer Chefköchin“ + Grill-Specials „aus unserer Werbung“ */
  FAVS: [
    { n: 'Oktopus, Dorade, Garnele', p: '34,80', d: 'Mit Oliven, Tomaten und Steinpilzen in Tomatensauce, dazu Rosmarinkartoffeln.', tab: 'fleisch', k: 'Kreation der Chefköchin' },
    { n: 'Pastrami Carpaccio New York Style', p: '12,50', d: 'Hausgemachte geräucherte Rinderbrust mit Coleslaw und eingelegter Zwiebel.', tab: 'vorspeisen', k: 'Kreation der Chefköchin' },
    { n: 'Feinste Ravioli', p: '18,20', d: 'Mit Ziegenkäse und Zitrone in Salbeibutter.', tab: 'vorspeisen', k: 'Kreation der Chefköchin' },
    { n: 'Frittiertes Sesam-Hühnchen', p: '17,80', d: 'Mit BBQ-Glasur.', tab: 'vorspeisen', k: 'Kreation der Chefköchin' },
    { n: 'Gaucho Barbecue', p: '28,00', d: '400 g Prime US Angus Rindernacken aus dem Azsteakas, mit bester Marmorierung – dazu Kräuterbaguette mit Olivenöl und Fleur de sel, Kräuterbutter.', tab: 'steaks', k: 'Vom Grill' },
    { n: 'Australisches Angus Wagyu', p: 'ab 31,50', d: 'Zarter Schmelz, mager, buttrig, nussiges Aroma – 180 g oder 240 g.', tab: 'steaks', k: 'Vom Grill' }
  ],

  /* Hauptkategorien für die Speisekarte auf dem Telefon (karte-m.js) */
  MOBILE_CATS: [
    { label: 'Vorspeisen', ch: 'vorspeisen' },
    { label: 'Suppen', ch: 'suppen', g: [0] },
    { label: 'Salate', ch: 'salate' },
    { label: 'Gordion Specials', ch: 'specials' },
    { label: 'Fleisch', ch: 'fleisch', g: [0] },
    { label: 'Fisch', ch: 'fleisch', g: [1] },
    { label: 'Steaks', ch: 'steaks', g: [0, 1] },
    { label: 'Beilagen & Saucen', ch: 'steaks', g: [2, 3, 4] },
    { label: 'Vegetarisch & vegan', ch: 'suppen', g: [1] },
    { label: 'Dessert', ch: 'dessert', g: [0] },
    { label: 'Kinder', ch: 'dessert', g: [1] }
  ],
  MOBILE_TAGS: { veg: 'vegetarisch', vegan: 'vegan', scharf: 'pikant' },
  MENU: [
    {
      id: 'vorspeisen', tab: 'Vorspeisen', title: 'Vorspeisen',
      groups: [
        { h: 'Kreationen unserer Chefköchin', items: [
          { n: 'Pastrami Carpaccio New York Style', d: 'hausgemachte geräucherte Rinderbrust mit Coleslaw und eingelegter Zwiebel', p: 12.5 },
          { n: 'Feinste Ravioli', d: 'mit Ziegenkäse und Zitrone in Salbeibutter', p: 18.2, t: ['veg'] },
          { n: 'Frittiertes Sesam-Hühnchen', d: 'mit BBQ-Glasur', p: 17.8 }
        ] },
        { h: 'Kalte Vorspeisen', items: [
          { n: 'Dreierlei vom Griechen', d: 'Zitronen-Oliven, Tsatsiki und Tarama – auch einzeln als Dip je 4,90', p: 11.5 },
          { n: 'Geflammter Schafskäse auf Wildkräutersalat', d: 'mit Spitzpaprika, Walnüssen, Beeren und Honig-Senf-Sauce', p: 12.8, t: ['veg'] },
          { n: 'Oktopus-Carpaccio', d: 'mit Limetten-Vinaigrette, Rucola und Balsamico-bianco-Tomate', p: 16.5 },
          { n: 'Carpaccio vom Black-Angus-Filet', d: 'gebratene Austernpilze, Rucola, Parmesan, Balsamico – auf Wunsch mit Trüffelöl und frischem schwarzen Trüffel', w: [['klassisch', 14.9], ['mit Trüffel', 17.9]] },
          { n: 'Gemischter Vorspeisenteller', d: 'pro Person', p: 17.5 }
        ] },
        { h: 'Warme Vorspeisen', items: [
          { n: 'Manti', d: 'mit Hackfleisch gefüllte Teigtaschen auf Knoblauchjoghurt mit Tomatensauce und getrockneter Minze', p: 9.5 },
          { n: 'Gambas al Ajillo', d: 'in brutzelndem Olivenöl, dazu Baguette – leicht pikant', p: 14.8, t: ['scharf'] }
        ] }
      ]
    },
    {
      id: 'suppen', tab: 'Suppen & Veggie', title: 'Suppen, vegetarisch & vegan',
      groups: [
        { h: 'Mediterrane Suppen', note: 'Jeweils mit Weißbrot serviert', items: [
          { n: 'Hummercremesuppe', d: 'mit Crevetten', p: 12.5 },
          { n: 'Bouillabaisse', d: 'kräftige provenzalische Fischsuppe mit Safran, Tomaten, Fenchel, geröstetem Knoblauch-Rouille und Baguette', p: 14.5 }
        ] },
        { h: 'Vegetarisch & vegan', items: [
          { n: 'Curry-Mango-Suppe', d: 'mit veganer Sahnehaube und Chilifäden', p: 8.8, t: ['vegan'] },
          { n: 'Geröstete Tomatencremesuppe', d: 'mit Croutons und Mandelblättchen', p: 9.5, t: ['vegan'] },
          { n: 'Antipasti-Salat', d: 'mit Pfannengemüse', p: 16.5, t: ['vegan'] },
          { n: 'Salat Falafel', d: 'gebackene Falafel-Bällchen mit Knoblauchdip', p: 16.3, t: ['vegan'] },
          { n: 'Patatas Bravas', d: 'mit provenzalischem Gemüse und Salsa Rosso – pikant', p: 14.8, t: ['vegan', 'scharf'] },
          { n: 'Tagliolini al Tartufo', d: 'feine dünne Bandnudeln in Trüffel-Parmesan-Creme-Sauce, vollendet mit frischem Trüffel', p: 19.5, t: ['veg'] },
          { n: 'Penne', d: 'mit Tomatensauce und kleinem Salat', p: 14.5, t: ['veg'] }
        ] }
      ]
    },
    {
      id: 'salate', tab: 'Salate', title: 'Salate',
      intro: 'Eine große Portion mediterraner Salate, dazu unser Kräuter-Baguette mit Olivenöl und Fleur de sel.',
      groups: [
        { h: 'Salate', items: [
          { n: 'Gemischter Salat', d: 'klein oder groß', w: [['klein', 6.2], ['groß', 11.5]], t: ['veg'] },
          { n: 'Caesar’s Salad', d: 'Romanasalat mit Parmesandressing und Croutons – auf Wunsch mit gegrillten Putenbruststreifen', w: [['klassisch', 12.8], ['mit Pute', 17.8]] },
          { n: 'Salat Steak & Sea', d: 'mit Rinderfiletspitzen und Garnelen', p: 25.8 },
          { n: 'Kalt-warm-Salat', d: 'mit Edelfischen und Hummersauce', p: 25.5 }
        ] },
        { h: 'Dressings', note: 'Tarragon-Dressing (Hausdressing) · dunkle Balsamico-Vinaigrette (vegan) · Honig-Senf-Dressing · Kürbiskernöl-Dressing (vegan) · Essig und Öl auf Anfrage', items: [] }
      ]
    },
    {
      id: 'specials', tab: 'Gordion Specials', title: 'Gordion Specials',
      intro: 'Die Klassiker aus der Zeit, als wir noch Gordion hießen.',
      groups: [
        { h: 'Specials', items: [
          { n: 'Putenbruststreifen', d: 'in gelber Thai-Curry-Sauce auf Gemüse und Basmatireis', p: 18.9 },
          { n: 'Gordion Burger', d: 'Black Angus oder Chicken, mit Salat, Tomaten, Gurken, Zwiebeln und Burgersauce, dazu Pommes frites – mit Burning Cheese + 3,00', p: 17.2 },
          { n: 'Salat Knusperhähnchen', d: 'knusprige Hähnchenbrust mit Parmesan und hausgemachtem Knoblauchbrot', p: 18.8 },
          { n: 'Salat Gordion', d: 'mit gegrillten Rinderfiletspitzen und hausgemachtem Knoblauchbrot', p: 22.5 },
          { n: 'Rinderfiletspitzen', d: 'an Cognac-Pfeffersauce, dazu Röstinchen und Gemüse', p: 23.2 },
          { n: 'Zwiebelrostbraten nach Gordion-Art', d: 'Rinderhüfte an kräftiger Rotweinjus mit Kässpatzen und hausgemachten Röstzwiebeln', w: [['180 g', 28.9], ['260 g', 34.9]] }
        ] }
      ]
    },
    {
      id: 'fleisch', tab: 'Fleisch & Fisch', title: 'Mediterrane Fleisch- und Fischspezialitäten',
      groups: [
        { h: 'Fleisch', items: [
          { n: 'Geschmorte Lammhaxe „Sous-Vide“', d: 'in Portwein-Rosmarin-Jus auf cremigem Kartoffel-Wurzelgemüse-Püree und Marktgemüse', p: 29.5 },
          { n: 'Tagliata di Manzo', d: 'Entrecôte tranchiert auf Rucola-Beet, mit Parmesanflocken und Ofenkartoffel mit Sour Cream', p: 29.9 }
        ] },
        { h: 'Fisch', items: [
          { n: 'Oktopus, Dorade, Garnele', d: 'Kreation unserer Chefköchin – mit Oliven, Tomaten und Steinpilzen in Tomatensauce mit Rosmarinkartoffeln', p: 34.8 },
          { n: 'Calamari vom Grill', d: 'in Kräuter-Zitronen-Marinade, Sauce Remoulade, Gremolata und Brot', p: 19.0 },
          { n: 'Fisch „Soté“', d: 'Pot au Feu: verschiedene Fische, Tintenfische und Scampi im Feuertopf mit Knoblauch, Zwiebeln und Spitzpaprika', p: 25.5 },
          { n: 'Lachsfilet an Hummersauce', d: 'mit Saisongemüse und Rosmarinkartoffeln', p: 27.6 }
        ] }
      ]
    },
    {
      id: 'steaks', tab: 'Steaks', title: 'Unsere Steaks',
      intro: 'Von ganzjährig freilaufenden Rindern aus den besten Gegenden Südamerikas. Dazu hausgemachtes Kräuter-Baguette mit Olivenöl und Fleur de sel und unsere Kräuterbutter. Ab medium-well schneiden wir das Fleisch Butterfly.',
      groups: [
        { h: 'Vom Grill', items: [
          { n: 'Black Angus Hüftsteak', d: 'zart und mager', w: [['180 g', 21.7], ['260 g', 26.8]] },
          { n: 'Black Angus Rib-Eye-Steak', d: 'schön durchzogen mit Fettkern', w: [['220 g', 26.5], ['320 g', 35.8]] },
          { n: 'Black Angus Filet', d: 'das Beste des Rindes, sehr zart', w: [['160 g', 31.7], ['220 g', 42.0]] },
          { n: 'Putensteak mit Zitronenpfeffer', d: 'ca. 200 g', p: 19.5 }
        ] },
        { h: 'Specials vom Grill', items: [
          { n: 'Gaucho Barbecue', d: '400 g Prime US Angus Rindernacken aus dem Azsteakas, beste Marmorierung, mit Kräuterbaguette und Kräuterbutter', p: 28.0 },
          { n: 'Australisches Angus Wagyu', d: 'zarter Schmelz, mager, buttrig, nussiges Aroma', w: [['180 g', 31.5], ['240 g', 41.7]] }
        ] },
        { h: 'Beilagen', items: [
          { n: 'Patatas Bravas', p: 6.8, t: ['vegan'] }, { n: 'Rosmarin-Babykartoffeln', p: 6.6, t: ['vegan'] },
          { n: 'Ofenkartoffel mit Sour Cream', p: 6.2, t: ['veg'] }, { n: 'Pommes frites', p: 5.0, t: ['vegan'] },
          { n: 'Süßkartoffel-Pommes mit Sour Cream', p: 6.8, t: ['veg'] }, { n: 'Kräuter-Baguette mit Kräuterbutter', p: 2.5, t: ['veg'] },
          { n: 'Gebratene Pimientos mit Sour Cream', p: 6.8, t: ['veg'] }
        ] },
        { h: 'Gemüse', items: [
          { n: 'Grüne Bohnen im Speckmantel', p: 6.5 }, { n: 'Provenzalisches Pfannengemüse', p: 6.2, t: ['vegan'] },
          { n: 'Dreierlei gebratene Pilze', p: 6.8, t: ['veg'] }
        ] },
        { h: 'Saucen', items: [
          { n: 'Kräuterbutter', p: 2.5, t: ['veg'] }, { n: 'Grüne Pfeffersauce', p: 3.8 }, { n: 'Portweinsauce', p: 3.8 },
          { n: 'Aioli hausgemacht', p: 3.8, t: ['vegan'] }, { n: 'Salsa Rosso', p: 3.8 }, { n: 'Sauce Béarnaise', p: 3.8, t: ['veg'] }
        ] }
      ]
    },
    {
      id: 'dessert', tab: 'Dessert & Kinder', title: 'Dessert & für Kinder',
      groups: [
        { h: 'Dessert', items: [
          { n: 'Panna Cotta', d: 'mit Fruchtsauce', p: 7.5, t: ['veg'] },
          { n: 'Chocolate Lava Cake', d: 'mit Vanilleeis und Sahne', p: 9.6, t: ['veg'] },
          { n: 'Tiramisu', p: 8.5, t: ['veg'] },
          { n: 'Vanille-Crème-brûlée', d: 'mit heißen Himbeeren', p: 8.7, t: ['veg'] },
          { n: 'Cheesecake Spezial von Gülden', d: 'San Sebastián an dunkler, fluffiger Schokoladenmousse', p: 9.5, t: ['veg'] },
          { n: 'Kürbis-Crème-brûlée', d: 'im Baby-Kürbis, mit Vanilleeis, Kürbiskernen und Öl', p: 10.5, t: ['veg'] }
        ] },
        { h: 'Für unsere kleinen Gäste', note: 'Diese Portionen bieten wir nur für Kinder an – danke für Ihr Verständnis.', items: [
          { n: 'Portion Pommes', p: 5.0, t: ['vegan'] },
          { n: 'Penne mit Tomatensauce', p: 5.5, t: ['veg'] },
          { n: 'Paniertes Steak vom Hähnchenfilet', d: 'Kinderportion mit Pommes', p: 8.9 }
        ] }
      ],
      foot: 'Alle Preise in Euro inkl. Service und MwSt. Die Allergenliste zeigen wir Ihnen gern im Restaurant.'
    }
  ]
};
