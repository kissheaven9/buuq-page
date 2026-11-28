/* Landhotel Postwirt — Inhalte: Zimmerdaten, UI-Texte (DE/EN), englische Übersetzung der Seite.
   Deutsch steht direkt im HTML (SEO), Englisch wird über data-i18n eingesetzt. */
(function () {
  'use strict';

  /* Preisliste hotel-postwirt.de/de/hotel/preisliste.html (Stand November 2026): pro Person und Nacht
     inkl. Genussfrühstück, Flasche Wasser, Leihbademantel, Vitaloase, WLAN, Igelbus/Waldbahn,
     Wander- und Loipenkarten. Zzgl. Kurtaxe (3 € pro Erwachsenem und Tag).
     price = 2026, price27 = ab 2027. Halbpension (4-Gang-Wahlmenü): +38 € pro Person/Nacht,
     ab 2027 +39 € (Kinder 4–9: +15 €, 10–14: +21 €).
     Kinder: bis 3 Jahre kostenfrei, 4–9 Jahre 21 €, 10–14 Jahre 27 € pro Nacht inkl. Frühstück.
     single = Zuschlag zur Einzelnutzung (Doppelzimmer 35 €, Suite 50 €).
     suiteRabatt = Suite mit 3–4 Erwachsenen: 10 € Abzug pro Person/Tag. Hund: 10 € pro Tag.
     busy = Demo-Auslastung (nur für die simulierte Verfügbarkeit). */
  var ROOMS = [
    {
      id: 'ez', price: 94.00, price27: 99.00, size: 12, minP: 1, maxP: 1, busy: 2,
      imgs: ['einzel', 'einzel-2', 'einzel-3'],
      de: {
        name: 'Einzelzimmer',
        cap: '1 Person',
        short: 'Kompakt und gemütlich: Queensize-Bett 140 × 200, Dusche/WC – Frühstücksbuffet inklusive.',
        text: 'Gemütliches Einzelzimmer mit Queensize-Bett 140 × 200, Badezimmer mit Dusche und WC, Föhn, ' +
          'Telefon, TV, Radio und kostenlosem WLAN. Nicht direkt mit dem Aufzug anfahrbar.',
        alts: ['Einzelzimmer mit Holzbett, roter Wand und Spiegel', 'Schreibtisch mit Zimmersafe, Hocker und Stehlampe', 'Zimmer mit Doppelbett vor roter Wand und Vorhängen']
      },
      en: {
        name: 'Single room',
        cap: '1 guest',
        short: 'Compact and cosy: 140 × 200 queen-size bed, shower/WC – breakfast buffet included.',
        text: 'Cosy single room with a 140 × 200 queen-size bed, bathroom with shower and WC, hairdryer, ' +
          'phone, TV, radio and free Wi-Fi. Not directly reachable by lift.',
        alts: ['Single room with wooden bed, red wall and mirror', 'Desk with room safe, stool and floor lamp', 'Room with double bed in front of a red wall and curtains']
      }
    },
    {
      id: 'tanne', price: 80.00, price27: 86.00, size: 26, minP: 1, maxP: 2, busy: 3, single: 35,
      imgs: ['tanne', 'tanne-2', 'tanne-bad'],
      de: {
        name: 'Standard-Doppelzimmer „Tanne“',
        cap: '1–2 Personen',
        short: 'Junge, moderne Zimmer mit Holzboden und gemütlicher Sitzecke.',
        text: 'Helle Zimmer mit Holzboden, Doppelbett 180 × 200, Dusche oder Bad/WC, Föhn, LCD-Fernseher, ' +
          'Radio und gemütlicher Sitzecke. Teilweise mit dem Aufzug anfahrbar. ' +
          'Einzelnutzung: zuzüglich 35 € pro Nacht.',
        alts: ['Doppelzimmer „Tanne“ mit Holzboden, Boxspringbett und rotem Stuhl am Schreibtisch', 'Sitzbereich mit Stehlampe, Fernseher und Obstteller', 'Bad mit Dusche, Waschtisch und dunklen Fliesen']
      },
      en: {
        name: 'Standard double room “Tanne”',
        cap: '1–2 guests',
        short: 'Young, modern rooms with wooden floors and a cosy seating corner.',
        text: 'Bright rooms with wooden floor, 180 × 200 double bed, shower or bath/WC, hairdryer, LCD TV, ' +
          'radio and a cosy seating corner. Partly reachable by lift. Single use: plus €35 per night.',
        alts: ['Double room “Tanne” with wooden floor, box-spring bed and red desk chair', 'Seating area with floor lamp, TV and fruit plate', 'Bathroom with shower, washbasin and dark tiles']
      }
    },
    {
      id: 'tanneb', price: 83.00, price27: 89.00, size: 26, minP: 2, maxP: 2, busy: 2,
      imgs: ['tanneb', 'tanneb-2', 'tanneb-3'],
      de: {
        name: 'Standard-Doppelzimmer „Tanne“ mit Balkon',
        cap: '2 Personen',
        short: 'Wie die „Tanne“, dazu der eigene Balkon über dem Garten.',
        text: 'Junge, moderne Zimmer mit Holzboden, Doppelbett 180 × 200, Dusche oder Bad/WC, Föhn, ' +
          'LCD-Fernseher, Radio, gemütlicher Sitzecke und Balkon. Teilweise mit dem Aufzug anfahrbar.',
        alts: ['Doppelzimmer „Tanne“ mit Balkon: helles Holz, Schreibtisch und Fensterfront', 'Stehlampe, Fernseher und Sessel im Zimmer mit Balkon', 'Bett vor heller Holzwand mit Hirschmotiv']
      },
      en: {
        name: 'Standard double room “Tanne” with balcony',
        cap: '2 guests',
        short: 'Like the “Tanne”, plus your own balcony above the garden.',
        text: 'Young, modern rooms with wooden floor, 180 × 200 double bed, shower or bath/WC, hairdryer, ' +
          'LCD TV, radio, a cosy seating corner and a balcony. Partly reachable by lift.',
        alts: ['Double room “Tanne” with balcony: light wood, desk and window front', 'Floor lamp, TV and armchair in the room with balcony', 'Bed in front of a light wooden wall with a deer motif']
      }
    },
    {
      id: 'erle', price: 88.00, price27: 95.00, size: 30, minP: 2, maxP: 3, busy: 2,
      imgs: ['erle', 'erle-2', 'erle-3'],
      de: {
        name: 'Komfort-Doppelzimmer „Erle“',
        cap: '2–3 Personen',
        short: 'Große, ruhige Zimmer – teilweise mit Balkon und kleiner Schlafcouch.',
        text: 'Große, gemütliche Zimmer mit Doppelbett 180 × 210, Dusche oder Bad/WC, Föhn, LCD-Fernseher, ' +
          'Radio und Sitzecke. Teilweise mit Balkon und kleiner Schlafcouch (80 × 190) für die dritte Person.',
        alts: ['Komfortzimmer „Erle“ mit warmem Licht am Bett', 'Zimmer „Erle“ mit Schreibtisch, Sessel und Fenster zum Garten', 'Sitzecke mit Spiegel, Sessel und Beistelltisch']
      },
      en: {
        name: 'Comfort double room “Erle”',
        cap: '2–3 guests',
        short: 'Large, quiet rooms – some with balcony and a small sofa bed.',
        text: 'Large, cosy rooms with a 180 × 210 double bed, shower or bath/WC, hairdryer, LCD TV, radio ' +
          'and seating corner. Some with balcony and a small sofa bed (80 × 190) for a third guest.',
        alts: ['Comfort room “Erle” with warm light beside the bed', 'Room “Erle” with desk, armchair and window to the garden', 'Seating corner with mirror, armchair and side table']
      }
    },
    {
      id: 'buche', price: 93.00, price27: 99.00, size: 25, minP: 2, maxP: 2, busy: 2,
      imgs: ['buche', 'buche-2', 'buche-bad'],
      de: {
        name: 'Design-Doppelzimmer „Buche“',
        cap: '2 Personen',
        short: 'Viel Holz, starke Farben und Designklassiker neben alten Möbelstücken.',
        text: 'Zimmer mit viel Holz, in Kombination mit Designklassikern in starken Farben und gewohnten ' +
          'alten Möbelstücken. Boxspringbett 180 × 200, Badezimmer mit Dusche und WC, Föhn, SAT-TV, ' +
          'Radio und kostenloses WLAN. 20–25 Quadratmeter.',
        alts: ['Design-Doppelzimmer „Buche“ mit Holzwand, Hirschmotiv und weißen Kissen', 'Bemalter Bauernschrank und Leselampe neben dem Bett', 'Waschtisch mit heller Holzplatte und weißem Aufsatzbecken']
      },
      en: {
        name: 'Design double room “Buche”',
        cap: '2 guests',
        short: 'Lots of wood, strong colours and design classics next to old furniture.',
        text: 'Rooms with plenty of wood combined with design classics in strong colours and familiar ' +
          'old furniture. 180 × 200 box-spring bed, bathroom with shower and WC, hairdryer, satellite TV, ' +
          'radio and free Wi-Fi. 20–25 square metres.',
        alts: ['Design double room “Buche” with wooden wall, deer motif and white pillows', 'Painted farmhouse cupboard and reading lamp next to the bed', 'Washbasin with light wooden top and white countertop bowl']
      }
    },
    {
      id: 'juniorsuite', price: 108.00, price27: 115.00, size: 40, minP: 2, maxP: 4, busy: 2, suiteRabatt: true, single: 50,
      imgs: ['suite', 'suite-2', 'suite-bad'],
      de: {
        name: 'Landlust-Juniorsuite „Buche“',
        cap: '2–4 Personen',
        short: 'Wohn- und Schlafbereich auf rund 40 Quadratmetern – auch als Familienzimmer.',
        text: 'Gemütlicher Wohn- und Schlafbereich mit Boxspringbett 180 × 200, teilweise mit Schlafcouch ' +
          '(160 × 200) und Balkon. Badezimmer mit Dusche und WC, teilweise mit Badewanne. Auch als ' +
          'Familienzimmer für bis zu 4 Personen geeignet. Nicht mit dem Aufzug anfahrbar.',
        alts: ['Juniorsuite „Buche“ mit Holzwand, Hirschmotiv und Fellteppich', 'Schlafbereich mit Doppelbett, Schreibtisch und Balkontür', 'Bad der Suite mit Badewanne und Dusche']
      },
      en: {
        name: 'Country junior suite “Buche”',
        cap: '2–4 guests',
        short: 'Living and sleeping area on around 40 square metres – also a family room.',
        text: 'Cosy living and sleeping area with a 180 × 200 box-spring bed, partly with a sofa bed ' +
          '(160 × 200) and balcony. Bathroom with shower and WC, partly with bathtub. Also suitable as ' +
          'a family room for up to 4 guests. Not reachable by lift.',
        alts: ['Junior suite “Buche” with wooden wall, deer motif and fur rug', 'Sleeping area with double bed, desk and balcony door', 'Suite bathroom with bathtub and shower']
      }
    },
    {
      id: 'giebel', price: 111.00, price27: 119.00, size: 0, minP: 2, maxP: 4, busy: 3, suiteRabatt: true, single: 50,
      imgs: ['giebel', 'giebel-2', 'giebel-3'],
      de: {
        name: 'Design-Giebelsuite „Buche“',
        cap: '2–4 Personen',
        short: 'Unter dem Giebel: Designklassiker, starke Farben und Badewanne.',
        text: 'Alte Möbelstücke, starke Farben und Designklassiker in Kombination mit viel Holz geben der ' +
          'Suite unter dem Giebel ihr Flair. Boxspringbett 200 × 210, Schlafcouch 2,00 m breit, Badezimmer ' +
          'mit Badewanne und WC, Föhn, SAT-TV, Radio und kostenloses WLAN.',
        alts: ['Giebelsuite mit Dachschräge, roter Sitzschale und Esstisch', 'Heller Wohnbereich der Giebelsuite mit Sessel und Schreibtisch', 'Bemaltes Kopfteil mit Herz über dem Bett']
      },
      en: {
        name: 'Design gable suite “Buche”',
        cap: '2–4 guests',
        short: 'Under the gable: design classics, strong colours and a bathtub.',
        text: 'Old furniture, strong colours and design classics combined with plenty of wood give this ' +
          'suite under the gable its character. 200 × 210 box-spring bed, 2.00 m wide sofa bed, bathroom ' +
          'with bathtub and WC, hairdryer, satellite TV, radio and free Wi-Fi.',
        alts: ['Gable suite with sloping ceiling, red shell chair and dining table', 'Bright living area of the gable suite with armchair and desk', 'Painted headboard with a heart above the bed']
      }
    },
    {
      id: 'superior', price: 114.00, price27: 125.00, size: 42, minP: 1, maxP: 4, busy: 2, suiteRabatt: true, single: 50,
      imgs: ['superior', 'superior-2', 'superior-3'],
      de: {
        name: 'Superior-Suite „Tanne“',
        cap: '1–4 Personen',
        short: 'Separates Schlafzimmer, Wohnzimmer mit Couch und Balkon – rund 42 Quadratmeter.',
        text: 'Wohnzimmer mit Couch, teilweise mit Schlafcouch (180 × 200), separates Schlafzimmer mit ' +
          'Doppelbett 180 × 200, Badezimmer mit Dusche und WC, Föhn, Balkon, LCD-Fernseher, Radio und ' +
          'kostenloses WLAN. Auch als Familienzimmer bis 4 Personen. Nicht direkt mit dem Aufzug anfahrbar.',
        alts: ['Wohnzimmer der Superior-Suite mit Sofa, Fell und Stehlampe', 'Separates Schlafzimmer der Superior-Suite mit Holzkopfteil', 'Bad der Superior-Suite mit Doppelwaschtisch und Dusche']
      },
      en: {
        name: 'Superior suite “Tanne”',
        cap: '1–4 guests',
        short: 'Separate bedroom, living room with couch and balcony – around 42 square metres.',
        text: 'Living room with couch, partly with sofa bed (180 × 200), separate bedroom with a ' +
          '180 × 200 double bed, bathroom with shower and WC, hairdryer, balcony, LCD TV, radio and free ' +
          'Wi-Fi. Also a family room for up to 4 guests. Not directly reachable by lift.',
        alts: ['Living room of the superior suite with sofa, fur and floor lamp', 'Separate bedroom of the superior suite with wooden headboard', 'Superior suite bathroom with double washbasin and shower']
      }
    }
  ];

  var UI = {
    de: {
      'bw.in': 'Anreise', 'bw.out': 'Abreise', 'bw.guests': 'Gäste', 'bw.pick': 'Datum wählen',
      'bw.btn': 'Verfügbarkeit prüfen',
      adult1: 'Erwachsener', adultN: 'Erwachsene', kid1: 'Kind', kidN: 'Kinder', pet: 'Hund', hp: 'Halbpension',
      night1: 'Nacht', nightN: 'Nächte',
      'room.pn': 'pro Person und Nacht, inkl. Frühstück', 'room.from27': 'ab 2027: {p}', 'room.details': 'Details',
      'room.book': 'Buchen',
      'room.bookThis': 'Dieses Zimmer buchen', 'room.equip': 'Im Preis enthalten',
      'room.equipList': ['Genussfrühstück vom Buffet', 'Vitaloase: Pool & 3 Saunen', 'WLAN kostenlos', 'Leihbademantel', 'Flasche Wasser am Zimmer', 'Igelbus & Waldbahn ab Hotel'],
      'room.priceNote': 'zzgl. Kurtaxe: 3 € pro Erwachsenem und Tag · Halbpension zubuchbar: +38 € pro Person und Nacht (ab 2027: 39 €)',
      'room.m2': 'm²', 'room.photo': 'Foto', 'gal.prev': 'Vorheriges Foto', 'gal.next': 'Nächstes Foto',
      'cal.prev': 'Vorheriger Monat', 'cal.next': 'Nächster Monat',
      'cal.free': 'frei', 'cal.busy': 'belegt', 'cal.sel': 'Ihre Auswahl',
      'cal.hintIn': 'Bitte wählen Sie Ihren Anreisetag.', 'cal.hintOut': 'Jetzt den Abreisetag wählen.',
      'cal.reset': 'Auswahl zurücksetzen',
      'bk.guests': 'Gäste', 'bk.adults': 'Erwachsene', 'bk.kids': 'Kinder (bis 14 Jahre)',
      'bk.age': 'Alter Kind', 'bk.less': 'weniger', 'bk.more': 'mehr',
      'bk.pet': 'Mit Hund (10 € pro Tag, ohne Verpflegung)',
      'bk.hp': 'Mit Halbpension: 4-Gang-Wahlmenü (+38 € pro Person und Nacht, ab 2027: 39 €; Kinder ermäßigt)',
      'bk.kidNote': 'Kinder: bis 3 Jahre kostenfrei, 4–9 Jahre 21 €, 10–14 Jahre 27 € pro Nacht inkl. Frühstück. Ab 15 Jahren gilt der Erwachsenenpreis.',
      'bk.rooms': 'Verfügbare Zimmer', 'bk.pickDates': 'Wählen Sie An- und Abreise – dann sehen Sie Preis und Verfügbarkeit.',
      'bk.select': 'Auswählen', 'bk.busy': 'In diesem Zeitraum belegt', 'bk.small': 'Für diese Gästezahl nicht buchbar',
      'bk.total': 'gesamt', 'bk.incl': 'Alle Preise pro Person inkl. Frühstücksbuffet, Vitaloase, Leihbademantel und WLAN.',
      'bk.short': 'Zzgl. Kurtaxe der Stadt Grafenau: 3 € pro Erwachsenem und Tag, Kinder ermäßigt. Stornierung bis 14 Tage vor Anreise kostenlos.',
      'bk.none': 'Für diese Kombination ist leider kein Zimmer frei. Bitte ändern Sie Zeitraum oder Gästezahl – ' +
        'oder rufen Sie uns an: +49 8552 96450.',
      'bk.back': 'Zurück', 'bk.summary': 'Ihre Buchung', 'bk.stay': 'Zeitraum', 'bk.room': 'Zimmer',
      'bk.price': 'Gesamtpreis', 'bk.pay': 'Check-in ab 14 Uhr, Check-out bis 11 Uhr. Zahlung bar, mit EC-, Visa- oder Mastercard.',
      'bk.calcRoom': 'Übernachtung', 'bk.calcHp': 'Halbpension', 'bk.calcSingle': 'Einzelnutzung', 'bk.calcPet': 'Hund',
      'f.name': 'Vor- und Nachname', 'f.email': 'E-Mail-Adresse', 'f.phone': 'Telefon',
      'f.msg': 'Wünsche oder Fragen (optional)',
      'f.consent': 'Ich habe die <a href="datenschutz.html" target="_blank" rel="noopener noreferrer">' +
        'Datenschutzerklärung</a> gelesen und bin mit der Verarbeitung meiner Angaben zur Abwicklung der Buchung einverstanden.',
      'f.submit': 'Verbindlich buchen',
      'e.name': 'Bitte geben Sie Ihren Vor- und Nachnamen an.', 'e.email': 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
      'e.phone': 'Bitte geben Sie eine Telefonnummer an, unter der wir Sie erreichen.',
      'e.consent': 'Bitte stimmen Sie der Datenschutzerklärung zu.',
      'ok.title': 'Vielen Dank, {name}!', 'ok.text': 'Ihre Buchung ist bestätigt. Die Bestätigung geht an {email}.',
      'ok.no': 'Buchungsnummer', 'ok.demo': 'Dies ist eine Beta-Vorschau: Es wurde keine echte Buchung ausgelöst ' +
        'und keine E-Mail versendet.',
      'ok.close': 'Schließen', close: 'Schließen', menu: 'Menü',
      'map.link': 'In OpenStreetMap öffnen'
    },
    en: {
      'bw.in': 'Arrival', 'bw.out': 'Departure', 'bw.guests': 'Guests', 'bw.pick': 'Select date',
      'bw.btn': 'Check availability',
      adult1: 'adult', adultN: 'adults', kid1: 'child', kidN: 'children', pet: 'dog', hp: 'half board',
      night1: 'night', nightN: 'nights',
      'room.pn': 'per person and night, incl. breakfast', 'room.from27': 'from 2027: {p}', 'room.details': 'Details',
      'room.book': 'Book',
      'room.bookThis': 'Book this room', 'room.equip': 'Included in the price',
      'room.equipList': ['Breakfast buffet', 'Spa: pool & 3 saunas', 'Free Wi-Fi', 'Bathrobe to borrow', 'Bottle of water in the room', 'Free Igelbus & Waldbahn'],
      'room.priceNote': 'plus visitor’s tax: €3 per adult and day · half board available: +€38 per person and night (from 2027: €39)',
      'room.m2': 'm²', 'room.photo': 'Photo', 'gal.prev': 'Previous photo', 'gal.next': 'Next photo',
      'cal.prev': 'Previous month', 'cal.next': 'Next month',
      'cal.free': 'available', 'cal.busy': 'booked', 'cal.sel': 'your selection',
      'cal.hintIn': 'Please choose your arrival date.', 'cal.hintOut': 'Now choose your departure date.',
      'cal.reset': 'Reset selection',
      'bk.guests': 'Guests', 'bk.adults': 'Adults', 'bk.kids': 'Children (up to 14)',
      'bk.age': 'Age of child', 'bk.less': 'fewer', 'bk.more': 'more',
      'bk.pet': 'With a dog (€10 per day, food not included)',
      'bk.hp': 'With half board: 4-course menu (+€38 per person and night, from 2027: €39; reduced for children)',
      'bk.kidNote': 'Children: up to 3 years free, 4–9 years €21, 10–14 years €27 per night incl. breakfast. From 15 the adult rate applies.',
      'bk.rooms': 'Available rooms', 'bk.pickDates': 'Choose arrival and departure to see prices and availability.',
      'bk.select': 'Select', 'bk.busy': 'Booked for these dates', 'bk.small': 'Not bookable for this number of guests',
      'bk.total': 'total', 'bk.incl': 'All prices per person incl. breakfast buffet, spa, bathrobe and Wi-Fi.',
      'bk.short': 'Plus visitor’s tax of the town of Grafenau: €3 per adult and day, reduced for children. Free cancellation up to 14 days before arrival.',
      'bk.none': 'Unfortunately no room is available for this combination. Please change the dates or number of ' +
        'guests – or call us: +49 8552 96450.',
      'bk.back': 'Back', 'bk.summary': 'Your booking', 'bk.stay': 'Dates', 'bk.room': 'Room',
      'bk.price': 'Total price', 'bk.pay': 'Check-in from 2 pm, check-out by 11 am. Payment in cash or by EC, Visa or Mastercard.',
      'bk.calcRoom': 'Accommodation', 'bk.calcHp': 'Half board', 'bk.calcSingle': 'Single use', 'bk.calcPet': 'Dog',
      'f.name': 'First and last name', 'f.email': 'Email address', 'f.phone': 'Phone',
      'f.msg': 'Requests or questions (optional)',
      'f.consent': 'I have read the <a href="datenschutz.html" target="_blank" rel="noopener noreferrer">' +
        'privacy policy</a> and agree to my details being processed in order to handle the booking.',
      'f.submit': 'Book now',
      'e.name': 'Please enter your first and last name.', 'e.email': 'Please enter a valid email address.',
      'e.phone': 'Please enter a phone number where we can reach you.',
      'e.consent': 'Please agree to the privacy policy.',
      'ok.title': 'Thank you, {name}!', 'ok.text': 'Your booking is confirmed. The confirmation will be sent to {email}.',
      'ok.no': 'Booking number', 'ok.demo': 'This is a beta preview: no real booking was made and no email was sent.',
      'ok.close': 'Close', close: 'Close', menu: 'Menu',
      'map.link': 'Open in OpenStreetMap'
    }
  };

  /* Englische Fassung der statischen Seitentexte (Schlüssel = data-i18n im HTML). */
  var EN = {
    beta: 'Beta preview — not a final design',
    menu: 'Menu', close: 'Close',
    'nav.house': 'The house', 'nav.rooms': 'Rooms', 'nav.food': 'Tavern', 'nav.spa': 'Spa',
    'nav.park': 'National park', 'nav.arrival': 'Getting here',
    'cta.book': 'Book',
    'hero.alt': 'The Landhotel Postwirt in summer: wooden facade, inn sign and the path through the beer garden',
    'hero.line': 'Tavern and country hotel of the Beck family · in Rosenau near Grafenau since 1890',

    'f.1': 'Inn, post office and today a country hotel – held by the Beck family throughout',
    'f.2': 'room categories from the single room to the superior suite, all with breakfast buffet',
    'f.3': 'out of 6 points · 99% recommendation rate on HolidayCheck, as of November 2026',
    'f.4': 'kilometres of signposted hiking trails in the Bavarian Forest National Park, plus some 170 km of ski tracks',

    'house.title': 'The house in Rosenau',
    'house.lead': 'Two kilometres before Grafenau, salt carters used to change horses here before heading up into the forest. The Beck family has run the house on this spot since 1890: first an inn and post station, today a 3-star-superior country hotel with its own tavern.',
    'house.text': 'Eight room categories from the single room to the suite, all with shower or bath, bathrobe to borrow and free Wi-Fi, many with a balcony. Mornings start with the breakfast buffet, evenings bring the 4-course menu of your choice in the Genussreich or the à la carte menu in the parlour. Add the indoor pool and three saunas, free parking with an EV charging point, our own tennis court – and the Igelbus and town bus stop right across from the front door.',
    'house.t1': 'National park partner', 'house.t2': 'Gold medal “Bavarian Cuisine” 2010',
    'house.t3': 'Igelbus &amp; Waldbahn included', 'house.t4': 'Dogs welcome',
    'house.alt1': 'The Landhotel Postwirt on a winter evening, warmly lit in the snow',
    'house.cap1': 'The Postwirt in winter – the trail of the Rosenau cross-country centre starts at the door.',
    'house.alt2': 'A pewter jug with dried grasses and thistles on a wooden table in the tavern',
    'house.cap2': 'Dried grasses from the garden – tables at the Postwirt are set without catalogue decoration.',

    'band1.alt': 'The terrace of the Postwirt under the red awning with the lettering POSTWIRT',
    'band1.t': 'In front of the house',
    'band1.s': 'Terrace and beer garden under the old trees – the Igelbus stop is right across the road.',

    'rooms.title': 'Rooms &amp; rates',
    'rooms.text': 'Rates per person and night, including the breakfast buffet, a bottle of water in the room, bathrobe to borrow, spa, Wi-Fi and free Igelbus and Waldbahn from the hotel. Plus visitor’s tax. Free cancellation up to 14 days before arrival.',

    'cond.title': 'Terms',
    'cond.text': 'Everything that usually only turns up in the confirmation email – surcharges, children’s rates, visitor’s tax and payment.',
    'c.t1': 'Half board: 4-course menu', 'c.d1': '+ €38 (from 2027: €39)',
    'c.t2': 'Children up to 3 years', 'c.d2': 'free · cot €20',
    'c.t3': 'Children 4–9 years, per night', 'c.d3': '€21 · with half board €36',
    'c.t4': 'Children 10–14 years, per night', 'c.d4': '€27 · with half board €48',
    'c.t5': 'Double room for single use', 'c.d5': '+ €35 per night',
    'c.t6': 'Suite for single use', 'c.d6': '+ €50 per night',
    'c.t7': 'Suite with 3–4 adults', 'c.d7': '− €10 per person and day',
    'c.t8': 'Dog, per day', 'c.d8': '€10, food not included',
    'c.t9': 'Visitor’s tax Grafenau', 'c.d9': '€3 per adult and day',
    'c.t10': 'Cancellation', 'c.d10': 'free up to 14 days before',
    'c.t11': 'Payment', 'c.d11': 'cash, EC, Visa, Mastercard',
    'c.t12': 'Country apartments, 200 m', 'c.d12': 'on request',
    'times.t1': 'Arrival', 'times.d1': 'Check-in from 2 pm',
    'times.t2': 'Breakfast', 'times.d2': 'Mon–Fri 6.30–10 am · Sat, Sun &amp; holidays 7.30–10 am',
    'times.t3': 'Departure', 'times.d3': 'Check-out by 11 am',
    'times.t4': 'Reception', 'times.d4': 'Mon–Fri 7.30 am–8 pm · Sat, Sun &amp; holidays 8 am–8 pm',

    'food.title': 'Tavern &amp; kitchen',
    'food.text': 'Please reserve a table in advance on +49 8552 96450. For house guests on half board the table is reserved and the menu card is waiting at the breakfast place in the morning.',
    'food.lead': 'The parlour is the heart of the house: regulars and holiday guests on the same evening. The kitchen cooks regionally and seasonally – in 2010 it won the gold medal in the “Bavarian Cuisine” competition.',
    'food.text2': 'In the evening there is the 4-course menu of your choice in the Genussreich, or the à la carte menu in the parlour, the winter garden and – as soon as the weather allows – the beer garden. From June to September, grilled Steckerlfisch sizzles over the embers on Wednesdays in good weather. If you prefer it quieter, reserve the Vinothek for ten people.',
    'h.t1': 'Genussreich', 'h.d1': 'up to 100 seats',
    'h.t2': 'Beer garden', 'h.d2': 'up to 80 seats',
    'h.t3': 'Tavern &amp; parlour', 'h.d3': 'up to 50 seats',
    'h.t4': 'Winter garden', 'h.d4': 'up to 30 seats',
    'h.t5': 'Vinothek', 'h.d5': 'up to 10 seats',
    'h.t6': 'Catering &amp; party service', 'h.d6': 'on request',
    'o.t1': 'Restaurant', 'o.d1': 'Tue–Sat from 3 pm · Sun, Mon &amp; holidays from 11.30 am',
    'o.t2': 'Kitchen', 'o.d2': 'daily 5.30–9 pm · Sun, Mon &amp; holidays also 11.30 am–2 pm',
    'o.t3': 'Closing days 2026', 'o.d3': '25 Nov · 30 Nov · 16 Dec',
    'o.t4': 'January to 14 March 2027', 'o.d4': 'closed on Thursdays',
    'food.alt1': 'The parlour with wooden ceiling, winter garden and laid tables',
    'food.cap1': 'Parlour and winter garden – the heart of the house, with a view into the green.',
    'food.alt2': 'A plated dish with fried fish and edible flowers from the Postwirt kitchen',
    'food.cap2': 'Four courses to choose from – seasonal, regional, without frills.',
    'food.alt3': 'The Vinothek with red chairs, wine rack and a laid table',
    'food.cap3': 'The Vinothek: ten seats among the wines, with its own menu on request.',
    'food.alt4': 'Steckerlfisch over the embers in the beer garden of the Postwirt',
    'food.cap4': 'Wednesdays from June to September: grilled Steckerlfisch in the beer garden, weather permitting.',

    'band2.alt': 'Two guests toasting with sparkling wine by candlelight in the tavern',
    'band2.t': 'Tavern crime night &amp; variety',
    'band2.s': 'In the culinary calendar: tavern crime night on 6 February and 19 November 2027, tavern variety show on 6 March – 7 to 11 pm, €119 including the menu.',

    'vital.alt1': 'The indoor pool of the spa with warm light and wooden loungers',
    'vital.title': 'The spa',
    'vital.side': 'For house guests, use is included in the room rate. Please request treatments when booking – then we will find an appointment.',
    'vital.lead': 'After a day in the national park, swim a few laps, take a hot break in one of the three saunas or treat yourself to a treatment – that is what the small but fine spa is for.',
    'vital.text': 'Indoor pool, Finnish sauna, bio sauna and steam bath, plus a relaxation room and drinks station. Bathrobe and sauna towels are ready in your room. Classic massages and Charlotte Meentzen natural cosmetics are available by appointment; day guests come with the “Little Break” from 10 am to 8 pm.',
    'vd.t1': 'Open', 'vd.d1': 'daily 8 am – 9 pm',
    'vd.t2': 'Saunas', 'vd.d2': 'Finnish · bio · steam bath',
    'vd.t3': 'Day spa “Little Break”', 'vd.d3': '€35 per person',
    'vd.t4': 'Back deluxe, 25 min', 'vd.t5': 'Full-body relax massage, 60 min',
    'vd.t6': 'Foot reflexology, 60 min', 'vd.t7': 'Lymphatic drainage, 45 min',
    'vd.t8': 'Natural cosmetics, facial care', 'vd.d8': 'from €68',
    'vital.alt2': 'A curved wooden lounger at the edge of the lit indoor pool',
    'vital.cap2': 'Wooden lounger at the pool edge – the pool is open from 8 am to 9 pm.',
    'vital.alt3': 'The sauna cabins of the spa: Finnish and bio sauna with wooden fronts',
    'vital.cap3': 'Three cabins: Finnish sauna, bio sauna and steam bath.',
    'vital.alt4': 'The relaxation room with loungers, towels and soft light',
    'vital.cap4': 'Relaxation room with drinks station – towels come from your room.',

    'chron.title': 'From horse station to country hotel',
    'chron.text': 'The dates come from the Beck family’s house chronicle.',
    'chron.1': 'Johann and Katharina Beck buy the Rosenau inn with its horse shelter.',
    'chron.2': 'On 16 May the house is entrusted with the Rosenau auxiliary post office – until 1914 the mail is pulled seven kilometres to Neuschönau in a handcart every day.',
    'chron.3': 'Josef and Mathilde Beck take over; the inn has twelve guest beds.',
    'chron.4': 'A new wing with 70 beds, indoor pool and sauna.',
    'chron.5': 'The apartment house next to the tennis court is added.',
    'chron.6': 'Bath and sauna become the Vitaloase with steam bath and bio sauna.',
    'chron.7b': 'today',
    'chron.7': 'Josef Beck is in the kitchen, Katharina and Josef carry the house on.',

    'q1.text': '“Whether you are spending a few days’ holiday in the Bavarian Forest, eating well with us or celebrating with family, friends or colleagues: the Beck family and all the Postwirt crew bid you a warm welcome.”',
    'q1.src': 'The Beck family · hotel-postwirt.de',
    'wald.title': 'The national park',
    'wald.side': 'We lay out hiking and trail maps for you, and tips are available at reception – we grew up here ourselves.',
    'wald.lead': 'The Postwirt sits on the route into Germany’s first national park: around 320 kilometres of signposted hiking trails, about 170 kilometres of ski tracks and 25 kilometres of shared border with the Czech Šumava.',
    'wald.text': 'As a house guest you travel free of charge with the Igelbus and the Waldbahn from the hotel; the guest card reduces the treetop walk, guided tours and the museums in Grafenau. In winter the trail of the Rosenau cross-country centre starts in the village; in summer, cycling, motorbike and Nordic walking tours start from here. As a national park partner we pass on what we know ourselves.',
    'dist.t1': 'Igelbus &amp; town bus', 'dist.d1': 'right opposite',
    'dist.t2': 'Waldbahn stop Rosenau', 'dist.d2': '10 minutes on foot',
    'dist.t3': 'Grafenau town centre',
    'dist.t4': 'Golf course at the national park, 18 holes',
    'dist.t5': 'Neuschönau: treetop walk &amp; wildlife enclosure',
    'dist.t6': 'The hotel’s tennis court', 'dist.d6': '500 m, free of charge',
    'dist.t7': 'Rachel 1453 m, Lusen 1373 m', 'dist.d7': 'local peaks',
    'dist.t8': 'Green-fee discount', 'dist.d8': '25 % on 15 courses',

    'rat.title': 'What guests say',
    'rat.of': 'out of 6',
    'rat.src': 'Overall score and recommendation rate on HolidayCheck, as of November 2026. The individual reviews are on the portal – here we only show the overall score and what we promise ourselves.',
    'rat.text': '“We look forward to your visit and will gladly keep a nice little spot free for you here at the Postwirt.” – that is what our page has said for years, and that is how we keep it.',
    'rat.alt': 'A waitress in a dirndl brings drinks to two guests in the beer garden of the Postwirt',
    'rat.cap': 'In the beer garden – on summer evenings the most sought-after spot in the house.',

    'arr.title': 'Getting here',
    'arr.1t': 'By car',
    'arr.1': 'From Nuremberg or Passau on the A3 to the Hengersberg exit, then follow the signs via the B533 towards Grafenau. From Munich take the A92 towards Deggendorf, at the Deggendorf interchange join the A3 towards Passau, exit Hengersberg. Parking at the house is free and an EV charging point is available in the hotel car park. There is a covered space for motorbikes and a lockable one for bicycles – please ask at reception.',
    'arr.2t': 'By train and bus',
    'arr.2': 'Take the Waldbahn to Grafenau (station approx. 2 km) – we will gladly pick you up with our shuttle service. Or get off at the request stop “Rosenau”, about ten minutes’ walk through the village. The Igelbus and the town bus stop right opposite the hotel; for house guests both are free with the guest card.',
    'arr.3t': 'Arrival',
    'arr.3': 'Rooms are ready from 2 pm; reception is staffed until 8 pm. If you arrive later, please call ahead: +49 8552 96450.',
    'map.text': 'The map is loaded from OpenStreetMap. Your IP address is transmitted to the servers of the OpenStreetMap Foundation.',
    'map.btn': 'Load map', 'map.more': 'More in our privacy policy',
    'foot.privacy': 'Privacy', 'foot.photos': 'Photos: Landhotel Postwirt (hotel-postwirt.de)',
    'foot.beta': 'Beta preview – concept &amp; build: Olga Tikhomirova',
    'bk.title': 'Book', 'bk.step1': 'Dates &amp; room', 'bk.step2': 'Your details', 'bk.step3': 'Confirmation'
  };

  window.POSTWIRT = { ROOMS: ROOMS, UI: UI, EN: EN };
})();
