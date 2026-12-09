/* Daten der vier Häuser. Öffnungszeiten je Wochentag, Index 0 = Sonntag.
   Quelle: Unternehmensprofil v4 und die Vorschauen der einzelnen Häuser (Stand 04.12.2026). */
window.GR = {
  HOUSES: [
    {
      id: 'az', nom: 'das Azsteakas', gen: 'des Azsteakas', name: 'Azsteakas', ort: 'Augsburg-Innenstadt', city: 'Augsburg',
      street: 'Ludwigstraße 19', zip: '86152 Augsburg',
      phone: '0821 420 70 936', phoneHref: 'tel:+4982142070936', mail: 'info@azsteakas.de',
      url: '../azsteakas-lmxbdm/', geo: [48.3706, 10.8947],
      line: 'Argentinisches Angus & Salatbuffet',
      hoursText: 'Täglich 11:30–21:00 Uhr, Freitag und Samstag bis 22:00 Uhr',
      hours: [[['11:30', '21:00']], [['11:30', '21:00']], [['11:30', '21:00']], [['11:30', '21:00']], [['11:30', '21:00']], [['11:30', '22:00']], [['11:30', '22:00']]],
      sameDayUntil: '17:00'
    },
    {
      id: 'sw', nom: 'das SPIESSWERK', gen: 'des SPIESSWERK', name: 'SPIESSWERK', ort: 'Augsburg-Innenstadt', city: 'Augsburg',
      street: 'Ludwigstraße 21', zip: '86152 Augsburg',
      phone: '0821 780 88 802', phoneHref: 'tel:+4982178088802', mail: 'food@spiesswerk.de',
      url: '../spiesswerk-iemwgo/', geo: [48.3707, 10.8931],
      line: 'Hängende Lavastein-Spieße & Cocktailbar',
      hoursText: 'Mo–Fr 11:30–14:30 und ab 17:00 Uhr · Sa 11:30–22:00 · So 11:30–21:00 Uhr',
      hours: [[['11:30', '21:00']], [['11:30', '14:30'], ['17:00', '21:00']], [['11:30', '14:30'], ['17:00', '21:00']], [['11:30', '14:30'], ['17:00', '21:00']], [['11:30', '14:30'], ['17:00', '21:00']], [['11:30', '14:30'], ['17:00', '22:00']], [['11:30', '22:00']]],
      sameDayUntil: '17:00'
    },
    {
      id: 'sm', nom: 'die SteakManufaktur', gen: 'der SteakManufaktur', name: 'SteakManufaktur', ort: 'Augsburg-Hochfeld', city: 'Augsburg',
      street: 'Schertlinstraße 23', zip: '86159 Augsburg',
      phone: '0821 780 88 800', phoneHref: 'tel:+4982178088800', mail: 'info@steakmanufaktur.com',
      url: '../steakmanufaktur-xfcokr/', geo: [48.3532, 10.8958],
      line: 'Kobe, Wagyu & Dry Aged im Palais',
      hoursText: 'Mo–Fr ab 17:30 Uhr, Sa und So ab 17:00 Uhr, Küche bis 21:30 Uhr',
      hours: [[['17:00', '21:30']], [['17:30', '21:30']], [['17:30', '21:30']], [['17:30', '21:30']], [['17:30', '21:30']], [['17:30', '21:30']], [['17:00', '21:30']]],
      sameDayUntil: '14:00'
    },
    {
      id: 'lm', nom: 'die Lounge Méditerranée', gen: 'der Lounge Méditerranée', name: 'Lounge Méditerranée', ort: 'Königsbrunn', city: 'Königsbrunn',
      street: 'Rathausstraße 2', zip: '86343 Königsbrunn',
      phone: '08231 957 46 75', phoneHref: 'tel:+4982319574675', mail: 'info@lounge-mediterranee.de',
      url: '../lounge-mediterranee-wkvkkl/', geo: [48.2675, 10.8880],
      line: 'Steak & Seafood im Süden von Augsburg',
      hoursText: 'Täglich 17:30–22:30 Uhr',
      hours: [[['17:30', '22:30']], [['17:30', '22:30']], [['17:30', '22:30']], [['17:30', '22:30']], [['17:30', '22:30']], [['17:30', '22:30']], [['17:30', '22:30']]],
      sameDayUntil: '17:00'
    }
  ]
};
