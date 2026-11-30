/* Gasthaus Post, Muotathal — Inhalte: Zimmer, Preise, UI-Texte (DE/EN), Übersetzungen der Seite.
   Deutsch steht direkt im HTML (SEO), Englisch wird über data-i18n eingesetzt.
   Alle Preise aus der Preisliste des Hauses: gasthaus-post.ch/pdf/preislistezimmer2026.pdf (Stand 30.11.2026). */
(function () {
  'use strict';

  /* Zuschläge laut Preisliste 2026. Frühstück, Bedienung, WLAN und MWST sind im Zimmerpreis enthalten. */
  var RULES = {
    halfBoard: 36,   /* CHF pro Person und Nacht */
    tax: 3,          /* Ortstaxe CHF pro Person und Nacht */
    dog: 15,         /* CHF einmalig, Endreinigung, ohne Futter */
    breakfastFrom: '07:30',
    breakfastTo: '10:30',
    checkout: '11:00',
    holidayFrom: '2026-12-07',
    holidayTo: '2026-12-16'
  };

  /* Acht Zimmer: 6 Doppelzimmer (2 × Kategorie A mit Balkon, 4 × Kategorie B) und 2 Einzelzimmer.
     Preis pro Zimmer und Nacht, inklusive Frühstück. big = Breite des grossen Bildes je Foto. */
  var ROOMS = [
    {
      id: 'a', price: 190, count: 2, max: 2, balcony: true,
      imgs: ['zimmer-a-1', 'zimmer-a-2'], big: [1600, 1600],
      de: {
        name: 'Kategorie A · Doppelzimmer mit Balkon', cap: '1–2 Personen',
        short: 'Doppelzimmer mit eigenem Balkon über der Hauptstrasse, Blick auf das Tal und die Wälder.',
        text: 'Unsere beiden Zimmer der Kategorie A haben einen eigenen Balkon mit Geranienkasten. ' +
          'Morgens steht man dort mit dem Kaffee und schaut ins Tal hinaus, wo die Säumer einst mit der Post ' +
          'durchzogen. Dusche und WC im Zimmer, Föhn, Fernseher und Telefon. Frühstück ist im Preis enthalten.',
        alts: ['Doppelzimmer mit grossem Fenster, Bett und Sitzecke',
          'Balkontür mit Blick auf den Balkon des Gasthauses']
      },
      en: {
        name: 'Category A · double room with balcony', cap: '1–2 guests',
        short: 'Double room with its own balcony above the main street, looking out over the valley and the forests.',
        text: 'Our two category A rooms have their own balcony with a geranium box. In the morning you stand ' +
          'there with your coffee and look down the valley, where the pack drivers once carried the mail. ' +
          'Shower and WC in the room, hairdryer, television and telephone. Breakfast is included.',
        alts: ['Double room with large window, bed and seating corner',
          'Balcony door with a view onto the balcony of the inn']
      }
    },
    {
      id: 'b', price: 170, count: 4, max: 2, balcony: false,
      imgs: ['zimmer-b-1', 'bad'], big: [1600, 800],
      de: {
        name: 'Kategorie B · Doppelzimmer', cap: '1–2 Personen',
        short: 'Ruhiges Doppelzimmer im Haus, hell, einfach und sauber – wie ein Gasthaus sein soll.',
        text: 'Vier Doppelzimmer der Kategorie B liegen im ersten und zweiten Stock. Hell, ruhig und ohne ' +
          'Schnörkel: Doppelbett, eigenes Bad mit Dusche und WC, Föhn, Fernseher und Telefon. ' +
          'Frühstück von 07.30 bis 10.30 Uhr ist im Preis enthalten.',
        alts: ['Doppelzimmer mit Bett, Waschtisch und Fenster',
          'Eigenes Bad mit Dusche, Waschbecken und Spiegel']
      },
      en: {
        name: 'Category B · double room', cap: '1–2 guests',
        short: 'A quiet double room in the house: bright, simple and clean – the way an inn should be.',
        text: 'Four category B double rooms are on the first and second floor. Bright, quiet and without ' +
          'frills: double bed, private bathroom with shower and WC, hairdryer, television and telephone. ' +
          'Breakfast from 7.30 to 10.30 is included.',
        alts: ['Double room with bed, washstand and window',
          'Private bathroom with shower, basin and mirror']
      }
    },
    {
      id: 'e', price: 105, count: 2, max: 1, balcony: false,
      imgs: ['zimmer-e-1', 'zimmer-e-2'], big: [1600, 800],
      de: {
        name: 'Einzelzimmer', cap: '1 Person',
        short: 'Für eine Person, mit eigenem Bad – oft gebucht von Handwerkern und Wanderern.',
        text: 'Zwei Einzelzimmer, schlicht eingerichtet, mit eigenem Bad, Föhn, Fernseher und Telefon. ' +
          'Wer früh auf die Pragel oder ins Hölloch will, bekommt sein Frühstück ab 07.30 Uhr – ' +
          'es ist im Zimmerpreis enthalten.',
        alts: ['Einzelzimmer mit Bett, Fenster und Heizkörper',
          'Schrank mit Bademantel, dahinter der Waschbereich']
      },
      en: {
        name: 'Single room', cap: '1 guest',
        short: 'For one person, with a private bathroom – often booked by tradespeople and hikers.',
        text: 'Two single rooms, plainly furnished, with private bathroom, hairdryer, television and ' +
          'telephone. If you want to set off early for the Pragel pass or the Hölloch cave, breakfast ' +
          'starts at 7.30 – and it is included in the room rate.',
        alts: ['Single room with bed, window and radiator',
          'Wardrobe with bathrobe, washing area behind it']
      }
    }
  ];

  var UI = {
    de: {
      'adult1': 'Gast', 'adultN': 'Gäste', 'night1': 'Nacht', 'nightN': 'Nächte',
      'bw.in': 'Anreise', 'bw.out': 'Abreise', 'bw.guests': 'Gäste', 'bw.pick': 'TT.MM.JJJJ',
      'bw.btn': 'Verfügbarkeit prüfen',
      'room.from': '', 'room.unit': 'pro Zimmer und Nacht, mit Frühstück', 'room.details': 'Details',
      'room.book': 'Anfragen', 'room.bookThis': 'Dieses Zimmer anfragen', 'room.equip': 'Ausstattung',
      'room.equipList': ['Dusche und WC im Zimmer', 'Föhn', 'Fernseher und Telefon', 'Kostenloses WLAN',
        'Frühstück inbegriffen'],
      'room.balcony': 'Balkon', 'room.count': 'Zimmer dieser Kategorie',
      'room.priceNote': 'Preis pro Zimmer und Nacht, inklusive Frühstück, Bedienung, WLAN und MWST. ' +
        'Dazu Ortstaxe CHF 3.– pro Person und Nacht. Halbpension CHF 36.– pro Person und Nacht (ausser montags und dienstags).',
      'room.photo': 'Foto', 'gal.prev': 'Vorheriges Foto', 'gal.next': 'Nächstes Foto',
      'cal.prev': 'Vorheriger Monat', 'cal.next': 'Nächster Monat',
      'cal.hintIn': 'Bitte wählen Sie den Anreisetag.', 'cal.hintOut': 'Bitte wählen Sie den Abreisetag.',
      'cal.reset': 'Zurücksetzen', 'cal.free': 'frei', 'cal.busy': 'belegt oder Betriebsferien', 'cal.sel': 'Ihre Auswahl',
      'bk.guests': 'Gäste', 'bk.adults': 'Personen', 'bk.less': 'weniger', 'bk.more': 'mehr',
      'bk.dog': 'Hund', 'bk.dogP': 'CHF 15.– einmalig für die Endreinigung, ohne Futter',
      'bk.board': 'Verpflegung', 'bk.b0': 'Zimmer mit Frühstück', 'bk.b1': 'Mit Halbpension',
      'bk.b1p': '+ CHF 36.– pro Person und Nacht', 'bk.b1off': 'Montag und Dienstag ist Ruhetag – an diesen Abenden bleibt die Küche kalt',
      'bk.rooms': 'Zimmer wählen', 'bk.pickDates': 'Wählen Sie An- und Abreise, um Preise für Ihren Zeitraum zu sehen.',
      'bk.small': 'nur für eine Person', 'bk.busy': 'in diesem Zeitraum belegt', 'bk.total': 'gesamt',
      'bk.select': 'Auswählen', 'bk.left1': 'Nur noch 1 Zimmer frei', 'bk.leftN': 'Noch {n} Zimmer frei',
      'bk.none': 'In diesem Zeitraum ist leider kein passendes Zimmer frei. Bitte wählen Sie andere Tage oder rufen Sie uns an: 041 830 11 62.',
      'bk.holiday': 'Betriebsferien vom 7. bis und mit 16. Dezember 2026 – an diesen Tagen bleibt das Haus geschlossen.',
      'bk.incl': 'Gesamtpreis inklusive Frühstück und Ortstaxe',
      'bk.family': 'Für Familien, Gruppen und den Saal rufen Sie uns bitte an – das machen wir persönlich ab.',
      'bk.summary': 'Ihre Anfrage', 'bk.room': 'Zimmer', 'bk.stay': 'Zeitraum', 'bk.price': 'Gesamtpreis',
      'bk.l.room': 'Zimmer mit Frühstück', 'bk.l.board': 'Halbpension', 'bk.l.tax': 'Ortstaxe', 'bk.l.dog': 'Hund',
      'rd.hb': 'Halbpension pro Person und Nacht', 'rd.tax': 'Ortstaxe pro Person und Nacht',
      'bk.pay': 'Bezahlt wird vor Ort. Eine Anzahlung verlangen wir nicht.',
      'bk.back': 'Zurück',
      'f.name': 'Vor- und Nachname', 'f.email': 'E-Mail-Adresse', 'f.phone': 'Telefon',
      'f.msg': 'Nachricht an die Gastgeber (optional)',
      'f.consent': 'Ich habe die <a href="datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a> gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage einverstanden.',
      'f.submit': 'Anfrage senden',
      'e.name': 'Bitte geben Sie Vor- und Nachnamen an.', 'e.email': 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
      'e.phone': 'Bitte geben Sie eine Telefonnummer an.', 'e.consent': 'Bitte stimmen Sie der Datenschutzerklärung zu.',
      'ok.title': 'Vielen Dank, {name}!', 'ok.text': 'Die Bestätigung würden wir jetzt an {email} senden – in der Regel antworten wir am selben Tag.',
      'ok.no': 'Anfragenummer',
      'ok.demo': 'Dies ist eine Beta-Vorschau: Es wurde nichts gebucht und es wurden keine Daten übertragen. Die Verfügbarkeit ist simuliert, die Preise stammen aus der Preisliste des Hauses für 2026.',
      'ok.close': 'Schliessen',
      'map.link': 'In OpenStreetMap öffnen', 'map.pop': 'Hauptstrasse 29, 6436 Muotathal'
    },
    en: {
      'adult1': 'guest', 'adultN': 'guests', 'night1': 'night', 'nightN': 'nights',
      'bw.in': 'Arrival', 'bw.out': 'Departure', 'bw.guests': 'Guests', 'bw.pick': 'DD.MM.YYYY',
      'bw.btn': 'Check availability',
      'room.from': '', 'room.unit': 'per room per night, breakfast included', 'room.details': 'Details',
      'room.book': 'Enquire', 'room.bookThis': 'Enquire about this room', 'room.equip': 'Amenities',
      'room.equipList': ['Shower and WC in the room', 'Hairdryer', 'Television and telephone', 'Free Wi-Fi',
        'Breakfast included'],
      'room.balcony': 'Balcony', 'room.count': 'rooms in this category',
      'room.priceNote': 'Per room per night, including breakfast, service, Wi-Fi and VAT. Plus a local tax ' +
        'of CHF 3 per person per night. Half board CHF 36 per person per night (except Mondays and Tuesdays).',
      'room.photo': 'Photo', 'gal.prev': 'Previous photo', 'gal.next': 'Next photo',
      'cal.prev': 'Previous month', 'cal.next': 'Next month',
      'cal.hintIn': 'Please select your arrival date.', 'cal.hintOut': 'Please select your departure date.',
      'cal.reset': 'Reset', 'cal.free': 'available', 'cal.busy': 'booked or closed', 'cal.sel': 'your selection',
      'bk.guests': 'Guests', 'bk.adults': 'People', 'bk.less': 'fewer', 'bk.more': 'more',
      'bk.dog': 'Dog', 'bk.dogP': 'CHF 15 once for the final cleaning, food not included',
      'bk.board': 'Meals', 'bk.b0': 'Room with breakfast', 'bk.b1': 'With half board',
      'bk.b1p': '+ CHF 36 per person per night', 'bk.b1off': 'Monday and Tuesday are rest days – the kitchen stays cold on those evenings',
      'bk.rooms': 'Choose your room', 'bk.pickDates': 'Select arrival and departure to see prices for your stay.',
      'bk.small': 'for one person only', 'bk.busy': 'not available for these dates', 'bk.total': 'total',
      'bk.select': 'Select', 'bk.left1': 'Only 1 room left', 'bk.leftN': '{n} rooms left',
      'bk.none': 'Unfortunately no suitable room is available for these dates. Please choose other days or call us: +41 41 830 11 62.',
      'bk.holiday': 'The house is closed from 7 to 16 December 2026 inclusive.',
      'bk.incl': 'Total price including breakfast and local tax',
      'bk.family': 'For families, groups and the hall, please give us a call – we arrange that personally.',
      'bk.summary': 'Your enquiry', 'bk.room': 'Room', 'bk.stay': 'Dates', 'bk.price': 'Total price',
      'bk.l.room': 'Room with breakfast', 'bk.l.board': 'Half board', 'bk.l.tax': 'Local tax', 'bk.l.dog': 'Dog',
      'rd.hb': 'Half board per person per night', 'rd.tax': 'Local tax per person per night',
      'bk.pay': 'Payment on site. We do not ask for a deposit.',
      'bk.back': 'Back',
      'f.name': 'First and last name', 'f.email': 'Email address', 'f.phone': 'Phone',
      'f.msg': 'Message to your hosts (optional)',
      'f.consent': 'I have read the <a href="datenschutz.html" target="_blank" rel="noopener">privacy policy</a> and agree to my details being processed to handle this enquiry.',
      'f.submit': 'Send enquiry',
      'e.name': 'Please enter your first and last name.', 'e.email': 'Please enter a valid email address.',
      'e.phone': 'Please enter a phone number.', 'e.consent': 'Please agree to the privacy policy.',
      'ok.title': 'Thank you, {name}!', 'ok.text': 'We would now send the confirmation to {email} – we usually reply the same day.',
      'ok.no': 'Enquiry number',
      'ok.demo': 'This is a beta preview: nothing has been booked and no data has been sent. Availability is simulated; the rates come from the house’s own 2026 price list.',
      'ok.close': 'Close',
      'map.link': 'Open in OpenStreetMap', 'map.pop': 'Hauptstrasse 29, 6436 Muotathal'
    }
  };

  var META = {
    en: {
      title: 'Gasthaus Post Muotathal · Inn with 8 rooms, restaurant and the Suworow hall',
      desc: 'Village inn in Muotathal (canton Schwyz) since 1872: eight rooms from CHF 105 with breakfast, ' +
        'a kitchen whose dishes carry the names of 1799, and a hall for up to 80 guests. Enquire direct.'
    }
  };

  var T = {};
  T.en = {
    'beta': 'Beta preview — not a final design',
    'menu': 'Menu', 'close': 'Close',
    'brand.aria': 'Gasthaus Post Muotathal – home', 'brand.top': 'Gasthaus Post Muotathal – back to top',
    'nav.haus': 'The house', 'nav.saal': 'The hall', 'nav.kueche': 'Kitchen', 'nav.zimmer': 'Rooms & rates',
    'nav.tal': 'The valley', 'nav.anreise': 'Getting here',
    'cta.book': 'Check availability', 'cta.bookShort': 'Enquire',
    'hero.since': 'The post house of the valley since',
    'hero.title': 'Eight rooms above the taproom where the valley has gathered since 1872.',
    'hero.sub': 'André Gwerder and Claudia Eberhard run the Post in the middle of Muotathal: a restaurant, a hall for 80 guests and eight rooms with breakfast, from CHF 105.',
    'hero.alt': 'View from a room balcony with geraniums over the village of Muotathal towards the mountains',
    'hero.cap': 'View from the balcony of a category A room',
    'hero.note': 'Rooms from CHF 105 (single) and CHF 170 (double), breakfast included. Enquiry without obligation – no deposit.',
    'hours.aria': 'Opening hours',
    'hours.1t': 'Kitchen and restaurant', 'hours.1': 'Wed–Sat 10.30–23.00', 'hours.1s': 'Sunday 10.30–16.00',
    'hours.2t': 'Rest days', 'hours.2': 'Monday and Tuesday', 'hours.2s': 'Rooms on request by telephone',
    'hours.3t': 'Breakfast', 'hours.3': '07.30–10.30', 'hours.3s': 'Rooms to be vacated by 11.00',
    'hours.4t': 'Closed', 'hours.4': '7–16 December 2026', 'hours.4s': 'Company holidays',
    'haus.label': 'The house', 'haus.title': 'First the mail, then the inn',
    'haus.text1': 'In 1872 Franz-Domini Gwerder, from a family of pack drivers, became the first postmaster of the Muotathal. In the house on the Allmeind he set up his post office, a bakery, a general store and the inn “zur Post”; in the stable next door stood the post horses, the coaches and the sledges.',
    'haus.text2': 'Everything that followed stayed in the family. The names below are the ones the house names itself, in the words of its own history page.',
    'haus.drawAlt': 'Pen drawing of the Gasthaus Post',
    'haus.imgAlt': 'Facade of the Gasthaus Post on the main street of Muotathal with the sign “Gasthaus Post – Suworowsaal”',
    'haus.imgCap': 'The house on the main street. The second line of the sign names the hall: Suworowsaal.',
    'c1': 'Franz-Domini Gwerder, pack driver’s son, becomes the first postmaster of the valley. Post office, bakery, general store and the inn “zur Post”.',
    'c2': 'His sons Franz-Domini and Alois carry on the business.',
    'c3': 'Son-in-law Peter, “ds Wichlers”, takes over the inn and sets up a saddlery and upholstery workshop in the annexe.',
    'c4': 'The annexe is pulled down and the new “Hotel zur Post” is built in its place.',
    'c5': 'Rudolf and Regina Gwerder run the house. The 1984 renovation is dedicated to the Russian and French years in the valley.',
    'c6': 'Andreas (André) Gwerder and Claudia Eberhard take over – and still cook, pour and welcome guests today.',
    'h3a': 'The reception desk of the Gasthaus Post in dark wood', 'h3ac': 'The reception – the same dark wood as in the hall.',
    'h3b': 'Stairwell with a carved figure and flowers', 'h3bc': 'The stairs up to the rooms.',
    'h3c': 'Long table in the dining room with windows onto the street', 'h3cc': 'The long table in the dining room.',
    'strip1.t': 'The hall, laid for 80', 'strip1': 'Two long tables, carved panelling, the Suworow portrait on the end wall. The hall is used for weddings, birthdays and the village’s own festivities.',
    'saal.label': 'The hall', 'saal.title': 'The Suworowsaal, for up to 80 guests',
    'saal.text': 'In autumn 1799 the Russian army under Suworow came over the Kinzig pass into the Muotathal, fought here on 30 September and 1 October and left over the Pragel pass. The valley has not forgotten it: the hall carries the general’s name, his portrait hangs between sabre and musket – and the menu still lists Postillion, Korsakoff and Orloff.',
    'saal.f1t': 'Seats', 'saal.f1': 'up to 80', 'saal.f2t': 'For', 'saal.f2': 'weddings, birthdays, clubs',
    'saal.f3t': 'Banquet menus', 'saal.f3': 'from CHF 76.50', 'saal.f4t': 'Set-up', 'saal.f4': 'arranged for each occasion',
    'saal.cta': 'Ask about the hall: 041 830 11 62',
    'saal.alt1': 'The Suworowsaal with a portrait of General Suworow between sabre and musket',
    'saal.cap1': 'The end wall of the hall: Suworow, sabre, musket and powder flask.',
    'saal.alt2': 'The hall of the Gasthaus Post with long tables laid for a banquet',
    'saal.alt3': 'View along the length of the hall over the laid tables',
    'saal.cap3': 'The hall lengthwise – 80 seats at two tables.',
    'saal.cap2': 'Laid for a wedding – two long tables the length of the room.',
    'saal.theaterT': 'During the theatre season',
    'saal.theater': 'From 24 October to 6 December 2026 the Theater Muotathal plays a few minutes away, at Wil 17. On those evenings we cook from the theatre menu, and a table should be reserved in advance.',
    'kueche.label': 'Kitchen', 'kueche.title': 'A menu that reads like a chronicle',
    'kueche.text': 'The dishes carry the names of the year 1799 and of the pack drivers who once brought the mail over the pass. Meat is Swiss, from the two butchers in the village; the trout and char come from the Brüggli fish farm in Sattel, half an hour away. Wednesday to Saturday there are three lunch menus, on Sunday a menu of its own.',
    'kueche.tblT': 'From the winter menu',
    'kueche.th1': 'Dish', 'kueche.th2': 'CHF',
    'k1': 'Rib of beef from the grill, herb and pepper sauce', 'k1n': 'Entrecôte «Postillion»',
    'k2': 'Strips of beef fillet in a paprika sauce with peppers, mushrooms and gherkins', 'k2n': 'Rindsfiletstreifen «Korsakoff»',
    'k3': 'Medallion of beef fillet with house-made herb butter', 'k3n': 'Rindsfiletmedaillon «Orloff»',
    'k4': 'Veal steak in a fine morel cream sauce', 'k4n': 'Kalbssteak «Irina»',
    'k5': 'Char fillets in butter with pine nuts, lemon and orange', 'k5n': 'Bachsaiblingfilets «Alexander»',
    'k6': 'Poached trout fillets, herb and white wine sauce', 'k6n': 'Forellenfilets «Säumer»',
    'k7': 'Breaded pork escalope filled with alpine cheese and Muota raw ham', 'k7n': 'Cordon bleu «Claudia»',
    'k8': 'Dried meat, Suworow salami and raw ham from the valley', 'k8n': 'Muotathaler Trockenfleischteller',
    'kueche.src': 'Prices from the house’s own winter menu 2026, VAT 8.1% included. Suppliers named on the menu: Heinzer Metzgerei and Muota Metzg Mettler (meat), Brüggliforellenzucht Sattel SZ (trout and char), Romer’s Hausbäckerei (bread).',
    'kueche.alt1': 'Dining room of the Gasthaus Post with wood panelling and curtained windows',
    'kueche.cap1': 'The dining room on the ground floor.',
    'kueche.alt2': 'Restaurant with tables laid in white and a carpeted floor',
    'kueche.cap2': 'The restaurant, laid for the evening.',
    'zf1t': 'Rooms', 'zf1': '8', 'zf2t': 'Of which double', 'zf2': '6', 'zf3t': 'From', 'zf3': 'CHF 105', 'zf4t': 'Breakfast', 'zf4': 'included',
    'zimmer.label': 'Rooms & rates', 'zimmer.title': 'Eight rooms, three prices, breakfast included',
    'zimmer.text': 'Six double rooms and two single rooms on three floors. Two of the double rooms have a balcony – those are category A. Every room has shower, WC, hairdryer, television and telephone, and the price includes breakfast, service, Wi-Fi and VAT.',
    'price.t1': 'In the room price', 'price.t2': 'Additional',
    'p1': 'Breakfast 07.30–10.30', 'p1v': 'included', 'p2': 'Service and Wi-Fi', 'p2v': 'included',
    'p3': 'VAT', 'p3v': 'included', 'p4': 'Shower, WC, hairdryer, TV, telephone', 'p4v': 'in every room',
    'p5': 'Rooms to be vacated', 'p5v': 'by 11.00', 'p6': 'Arrival', 'p6v': 'by arrangement',
    'p7': 'Half board per person and night', 'p7v': 'CHF 36.–', 'p8': 'Local tax per person and night', 'p8v': 'CHF 3.–',
    'p9': 'Dog, once, final cleaning', 'p9v': 'CHF 15.–', 'p10': 'Deposit', 'p10v': 'none',
    'p11': 'Banquet menu in the hall', 'p11v': 'from CHF 76.50', 'p12': 'Half board on Mondays and Tuesdays', 'p12v': 'rest day',
    'zimmer.src': 'Rates from the house’s own price list for 2026 (gasthaus-post.ch, “Zur Preisliste”), checked on 30 November 2026. Half board is not available on Mondays and Tuesdays, the rest days.',
    'strip2.t': 'In front of the house', 'strip2': 'When the sun is on the main street, the tables with the red parasols are outside – the garden restaurant of the Post.',
    'terrasse.alt': 'Terrace of the Gasthaus Post with red parasols and tables on the main street',
    'tal.label': 'The valley', 'tal.title': 'Muotathal, in four numbers',
    'tal.text': 'The Post stands in the middle of the village. Everything the valley is known for starts within a few minutes.',
    't1t': 'Hölloch cave', 't1': 'Explored length of the cave system at the end of the valley – the largest cave in Switzerland and in Europe.',
    't2t': 'Stoos funicular', 't2': 'Gradient of the steepest funicular railway in the world. The house reckons seven minutes by bus to the valley station.',
    't3t': 'Suworow in the valley', 't3': 'The battle in the Muotatal, 30 September and 1 October. The army left over the Pragel pass on 6 and 7 October.',
    't4t': 'Seats in the hall', 't4': 'Weddings, birthdays, club evenings – and during the theatre season the dinner before the play.',
    'tal.more': 'Also from the front door: the cross-country ski trail, snowshoe and husky tours, the “Wetterfrosch” and joke hiking trails, walks towards Illgau, Pragel, Bisisthal, Lipplisbüel and Stoos, plus bike and motorbike routes over the pass.',
    'tal.alt1': 'The village of Muotathal in summer below the Grosser Mythen',
    'tal.cap1': 'The village below the mountains, seen from the house.',
    'tal.alt2': 'Mountain lake on the Glattalp above Muotathal',
    'tal.cap2': 'The Glattalp above the valley.',
    'anreise.label': 'Getting here', 'anreise.title': 'In the middle of the village, Hauptstrasse 29',
    'a1t': 'By car', 'a1': 'Motorway A4 to the Seewen exit, then via Schlattli into the Muotathal. The Post is on the main street in the centre of the village; parking spaces are around the house.',
    'a2t': 'By train and bus', 'a2': 'By train to Schwyz, then by postbus into the Muotathal. The stop is in the village centre, a few steps from the house.',
    'a3t': 'Arrival and departure', 'a3': 'Arrival by arrangement – please tell us your time when you enquire. Rooms are to be vacated by 11.00, breakfast is served from 07.30.',
    'a4t': 'Rest days and holidays', 'a4': 'Monday and Tuesday are rest days. The house is closed from 7 to 16 December 2026.',
    'map.text': 'The map is loaded from OpenStreetMap. Your IP address is transmitted to the servers of the OpenStreetMap Foundation.',
    'map.btn': 'Load map', 'map.more': 'More in the privacy policy (in German)',
    'final.label': 'Enquire direct', 'final.title': 'Ask us – we answer ourselves',
    'final.text': 'No portal, no deposit, no booking fee. You write to André Gwerder and Claudia Eberhard, and they answer.',
    'final.or': 'Or simply call:',
    'foot.country': 'Switzerland', 'foot.legal': 'Legal', 'foot.imprint': 'Legal notice', 'foot.privacy': 'Privacy',
    'foot.photos': 'Photos: Gasthaus Post Muotathal',
    'foot.beta': 'Beta preview – concept &amp; implementation: Olga Tikhomirova',
    'bk.title': 'Enquire direct', 'bk.step1': 'Dates &amp; room', 'bk.step2': 'Your details', 'bk.step3': 'Confirmation'
  };

  window.POST = { RULES: RULES, ROOMS: ROOMS, UI: UI, T: T, META: META };
})();
