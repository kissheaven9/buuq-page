/* Stadthotel Garni Augsburger Hof, Landsberg am Lech — Beta-Vorschau.
   Inhalte: Zimmerkategorien laut stadthotel-landsberg.de/services, Chronik laut
   stadthotel-landsberg.de/geschichte-des-augsburger-hofs (abgerufen 25.11.2026), UI-Texte (DE/EN).
   Deutsch steht direkt im HTML (SEO), Englisch wird über data-i18n eingesetzt.
   Bewusst ohne Preise: Das Haus bucht über die eigene Online-Buchung (SoftTec) mit tagesaktuellen Preisen;
   die Vorschau bestätigt deshalb nur Zeitraum, Zimmer und Gäste und nennt »Preis auf Anfrage«. */
(function () {
  'use strict';

  var ROOMS = [
    {
      id: 'ez', cap: 1, busy: 3, imgs: ['zi-einzel', 'zi-einzel-plus', 'zi-einzelbett', 'zi-fenster'],
      de: {
        name: 'Einzelzimmer', short: 'Kompakt und ruhig, neues Bett mit 1,40 m Breite.',
        text: 'Klein, ruhig und vollständig: Das neue, 1,40 m breite Bett verbindet Komfort mit einer platzsparenden ' +
          'Raumaufteilung. Massivholzmöbel, eigenes Bad – für Alleinreisende, die mehr brauchen als eine Schlafkoje.',
        equip: ['Bett 1,40 × 2,00 m', 'Landhausstil mit Massivholz-Möbeln', 'Eigenes Bad', 'Self-Check-In ab 15 Uhr'],
        alts: ['Einzelzimmer mit Massivholzbett vor grüner Wand und großem Hirsch-Motiv',
          'Einzelzimmer mit Bauernschrank, Ablage und Hirschkopf an der Wand',
          'Einzelbett mit Holzrahmen, grüne Vorhänge und Hirsch-Motiv an der Wand',
          'Einzelbett am Fenster mit heller Gardine und grünen Vorhängen']
      },
      en: {
        name: 'Single room', short: 'Compact and quiet, new bed 1.40 m wide.',
        text: 'Small, quiet and complete: the new 1.40 m wide bed combines comfort with a space-saving layout. Solid ' +
          'wood furniture, private bathroom – for solo travellers who need more than a sleeping berth.',
        equip: ['Bed 1.40 × 2.00 m', 'Country-house style with solid wood furniture', 'Private bathroom', 'Self check-in from 3 pm'],
        alts: ['Single room with solid wood bed in front of a green wall and a large deer motif',
          'Single room with farmhouse wardrobe, shelf and deer head on the wall',
          'Single bed with wooden frame, green curtains and deer motif on the wall',
          'Single bed by the window with a light net curtain and green curtains']
      }
    },
    {
      id: 'dz', cap: 2, busy: 2, imgs: ['zi-doppel', 'zi-doppel-gruen', 'zi-gruen', 'zi-bad', 'zi-bett', 'zi-offen'],
      de: {
        name: 'Doppelzimmer', short: 'Landhausstil, Doppelbett 1,80 × 2,00 m.',
        text: 'Das größte der Standardzimmer: Doppelbett 1,80 × 2,00 m, Bauernschrank, Platz zum Auspacken. ' +
          'Charmanter Landhausstil mit Massivholz – zu zweit oder für Alleinreisende, die länger bleiben.',
        equip: ['Doppelbett 1,80 × 2,00 m', 'Bauernschrank und Ablagefläche', 'Für 1–2 Personen', 'Self-Check-In ab 15 Uhr'],
        alts: ['Doppelzimmer mit Bauernschrank, Fernseher und Massivholzbett',
          'Doppelzimmer mit geschnitztem Massivholzbett vor dunkelgrüner Wand',
          'Doppelzimmer mit grüner Wand, Hirsch-Motiv und offener Tür zum eigenen Bad',
          'Doppelbett vor grüner Wand, daneben die offene Tür zum Bad',
          'Doppelbett aus hellem Holz vor grüner Wand mit Hirsch-Motiv',
          'Doppelzimmer am Morgen, Tageslicht fällt durch das Fenster auf das weiße Bett']
      },
      en: {
        name: 'Double room', short: 'Country-house style, double bed 1.80 × 2.00 m.',
        text: 'The largest of the standard rooms: double bed 1.80 × 2.00 m, farmhouse wardrobe, room to unpack. ' +
          'Charming country-house style in solid wood – for two, or for solo travellers staying longer.',
        equip: ['Double bed 1.80 × 2.00 m', 'Farmhouse wardrobe and storage space', 'For 1–2 guests', 'Self check-in from 3 pm'],
        alts: ['Double room with farmhouse wardrobe, television and solid wood bed',
          'Double room with carved solid wood bed in front of a dark green wall',
          'Double room with green wall, deer motif and open door to the private bathroom',
          'Double bed in front of a green wall, next to it the open bathroom door',
          'Light wooden double bed against a green wall with deer motif',
          'Double room in the morning, daylight falling through the window onto the white bed']
      }
    },
    {
      id: 'zweibett', cap: 2, busy: 2, imgs: ['zi-zweibett', 'zi-schrank', 'zi-tv'],
      de: {
        name: 'Zweibett-Zimmer', short: 'Zwei getrennte Betten, je 1,00 × 2,00 m.',
        text: 'Zwei getrennte Betten zu je 1,00 × 2,00 m, Tisch und Stühle am Fenster. Für Kollegen auf Montage, ' +
          'Freunde und alle, die getrennt schlafen möchten.',
        equip: ['2 Betten, je 1,00 × 2,00 m', 'Tisch und Stühle am Fenster', 'Kleiderschrank', 'Self-Check-In ab 15 Uhr'],
        alts: ['Zweibett-Zimmer mit Holzbett, Schreibtisch und Stuhl am Fenster',
          'Zimmer mit Kleiderschrank, Schreibtisch, Fernseher und grünen Vorhängen',
          'Bett am Fenster mit Fernseher an der Wand und grünen Vorhängen']
      },
      en: {
        name: 'Twin room', short: 'Two separate beds, each 1.00 × 2.00 m.',
        text: 'Two separate beds of 1.00 × 2.00 m each, table and chairs by the window. For colleagues on assignment, ' +
          'friends, and anyone who prefers separate beds.',
        equip: ['2 beds, each 1.00 × 2.00 m', 'Table and chairs by the window', 'Wardrobe', 'Self check-in from 3 pm'],
        alts: ['Twin room with wooden bed, desk and chair by the window',
          'Room with wardrobe, desk, television and green curtains',
          'Bed by the window with television on the wall and green curtains']
      }
    },
    {
      id: 'fam', cap: 4, busy: 2, imgs: ['zi-familie'],
      de: {
        name: 'Familienzimmer', short: 'Doppelbett und Etagenbett, Platz für 4 Personen.',
        text: 'Doppelbett (1,80 × 2,00 m) und Etagenbett (je 0,90 × 2,00 m), getrennt durch eine Holzwand, darüber die ' +
          'alten Deckenbalken. Platz für vier Personen in einem Raum.',
        equip: ['Doppelbett 1,80 × 2,00 m', 'Etagenbett, je 0,90 × 2,00 m', 'Bequem Platz für 4 Personen', 'Self-Check-In ab 15 Uhr'],
        alts: ['Familienzimmer unter Holzbalken mit Doppelbett und Etagenbett hinter einer Holzwand']
      },
      en: {
        name: 'Family room', short: 'Double bed and bunk bed, sleeps 4.',
        text: 'Double bed (1.80 × 2.00 m) and bunk bed (each 0.90 × 2.00 m), separated by a wooden partition, with the ' +
          'old ceiling beams above. Room for four people in one space.',
        equip: ['Double bed 1.80 × 2.00 m', 'Bunk bed, each 0.90 × 2.00 m', 'Comfortably sleeps 4', 'Self check-in from 3 pm'],
        alts: ['Family room under wooden beams with a double bed and a bunk bed behind a wooden partition']
      }
    }
  ];

  /* UI-Texte für den Anfrage-Ablauf und Widgets */
  var UI = {
    de: {
      adult1: 'Erwachsener', adultN: 'Erwachsene', night1: 'Nacht', nightN: 'Nächte',
      kid1: 'Kind', kidN: 'Kinder',
      'bk.title': 'Zimmer anfragen', 'bk.s1': 'Zeitraum, Gäste, Zimmer', 'bk.s2': 'Ihre Daten', 'bk.s3': 'Bestätigung',
      'cal.hintIn': 'Anreisetag wählen', 'cal.hintOut': 'Abreisetag wählen', 'cal.reset': 'zurücksetzen',
      'cal.prev': 'Voriger Monat', 'cal.next': 'Nächster Monat',
      'cal.free': 'frei', 'cal.busy': 'belegt', 'cal.sel': 'gewählt',
      'bk.guests': 'Gäste', 'bk.adults': 'Erwachsene', 'bk.kids': 'Kinder',
      'bk.kidsNote': 'Das Familienzimmer bietet Platz für bis zu 4 Personen. Größere Gruppen, Kinderbett oder das Apartment: bitte anrufen.',
      'bk.less': 'weniger', 'bk.more': 'mehr',
      'bk.rooms': 'Zimmer', 'bk.pickDates': 'Bitte zuerst An- und Abreise wählen.',
      'bk.busy': 'in diesem Zeitraum belegt', 'bk.small': 'für diese Gästezahl zu klein',
      'bk.select': 'Wählen',
      'bk.onRequest': 'auf Anfrage', 'bk.onRequestSub': 'Preis bestätigt das Haus',
      'bk.none': 'Für diesen Zeitraum ist leider kein Zimmer frei. Bitte wählen Sie andere Tage oder rufen Sie uns an: +49 8191 969596.',
      'bk.incl': 'Diese Vorschau nennt bewusst keine Preise: Preis und Verfügbarkeit bestätigt das Haus mit der Antwort auf Ihre Anfrage',
      'bk.summary': 'Ihre Anfrage', 'bk.room': 'Zimmer', 'bk.stay': 'Aufenthalt', 'bk.price': 'Preis',
      'bk.back': 'Zurück',
      'f.name': 'Vor- und Nachname', 'f.email': 'E-Mail', 'f.phone': 'Telefon', 'f.arrival': 'Ankunftszeit (Self-Check-In ab 15 Uhr)',
      'f.msg': 'Bemerkungen (Haustier, Fahrrad, Apartment, Early Check-in …)', 'f.consent': 'Ich habe die Datenschutzerklärung gelesen.',
      'f.submit': 'Unverbindlich anfragen',
      'e.name': 'Bitte Vor- und Nachnamen angeben.', 'e.email': 'Bitte eine gültige E-Mail-Adresse angeben.',
      'e.phone': 'Bitte eine Telefonnummer angeben.', 'e.consent': 'Bitte die Datenschutzerklärung bestätigen.',
      'ok.title': 'Danke, {name}!', 'ok.text': 'Wir melden uns innerhalb von 24 Stunden per E-Mail an {email} mit Preis und Bestätigung.',
      'ok.no': 'Anfragenummer',
      'ok.demo': 'Dies ist eine Vorschau: Es wurde nichts gebucht und keine Daten wurden übermittelt.',
      'ok.close': 'Schließen',
      'room.photo': 'Foto', 'gal.prev': 'Voriges Foto', 'gal.next': 'Nächstes Foto', 'room.equip': 'Ausstattung',
      'room.bookThis': 'Dieses Zimmer anfragen', 'room.onRequest': 'Preis auf Anfrage',
      'room.priceNote': 'Das Haus bestätigt Preis und Verfügbarkeit auf Ihre Anfrage',
      'map.link': 'In OpenStreetMap öffnen', 'menu': 'Menü', 'close': 'Schließen'
    },
    en: {
      adult1: 'adult', adultN: 'adults', night1: 'night', nightN: 'nights',
      kid1: 'child', kidN: 'children',
      'bk.title': 'Request a room', 'bk.s1': 'Dates, guests, room', 'bk.s2': 'Your details', 'bk.s3': 'Confirmation',
      'cal.hintIn': 'Choose arrival day', 'cal.hintOut': 'Choose departure day', 'cal.reset': 'reset',
      'cal.prev': 'Previous month', 'cal.next': 'Next month',
      'cal.free': 'free', 'cal.busy': 'booked', 'cal.sel': 'selected',
      'bk.guests': 'Guests', 'bk.adults': 'Adults', 'bk.kids': 'Children',
      'bk.kidsNote': 'The family room sleeps up to 4. Larger groups, a cot or the apartment: please call us.',
      'bk.less': 'fewer', 'bk.more': 'more',
      'bk.rooms': 'Rooms', 'bk.pickDates': 'Please choose arrival and departure first.',
      'bk.busy': 'booked for these dates', 'bk.small': 'too small for this number of guests',
      'bk.select': 'Select',
      'bk.onRequest': 'on request', 'bk.onRequestSub': 'price confirmed by the hotel',
      'bk.none': 'No room is free for these dates. Please choose other days or call us: +49 8191 969596.',
      'bk.incl': 'This preview deliberately shows no prices: the hotel confirms price and availability in its reply to your request',
      'bk.summary': 'Your request', 'bk.room': 'Room', 'bk.stay': 'Stay', 'bk.price': 'Price',
      'bk.back': 'Back',
      'f.name': 'First and last name', 'f.email': 'E-mail', 'f.phone': 'Phone', 'f.arrival': 'Arrival time (self check-in from 3 pm)',
      'f.msg': 'Remarks (pet, bike, apartment, early check-in …)', 'f.consent': 'I have read the privacy policy.',
      'f.submit': 'Send non-binding request',
      'e.name': 'Please enter first and last name.', 'e.email': 'Please enter a valid e-mail address.',
      'e.phone': 'Please enter a phone number.', 'e.consent': 'Please confirm the privacy policy.',
      'ok.title': 'Thank you, {name}!', 'ok.text': 'We will get back to you within 24 hours by e-mail to {email} with price and confirmation.',
      'ok.no': 'Request number',
      'ok.demo': 'This is a preview: nothing has been booked and no data has been sent.',
      'ok.close': 'Close',
      'room.photo': 'Photo', 'gal.prev': 'Previous photo', 'gal.next': 'Next photo', 'room.equip': 'Amenities',
      'room.bookThis': 'Request this room', 'room.onRequest': 'Price on request',
      'room.priceNote': 'The hotel confirms price and availability in its reply',
      'map.link': 'Open in OpenStreetMap', 'menu': 'Menu', 'close': 'Close'
    }
  };

  /* Englische Fassung der Seite (Schlüssel = data-i18n im HTML) */
  var EN = {
    'beta': 'Beta preview — not a finished design',
    'brand.sub': 'Stadthotel Garni · Landsberg am Lech',
    'nav.house': 'The house', 'nav.rooms': 'Rooms', 'nav.breakfast': 'Breakfast', 'nav.parking': 'Parking',
    'nav.history': 'History', 'nav.arrival': 'Getting here', 'cta.book': 'Request',

    'hero.kicker': 'Stadthotel Garni · Schlossergasse 378 · Landsberg am Lech',
    'hero.title': 'A house from 1632, two lanes from the Hauptplatz.',
    'hero.lead': 'Four room categories in country-house style and an apartment for up to four guests. Breakfast buffet ' +
      'from 6.30 am, self check-in instead of reception hours, lockable bike room. From the front door it is about ' +
      '200 metres to the Hauptplatz.',
    'hero.book': 'Request a room', 'hero.rooms': 'See the rooms',
    'hero.note': 'No prepayment, no portal fee: you ask the house directly.',
    'hero.alt': 'The Augsburger Hof in the Schlossergasse: yellow old-town house with green shutters and flower boxes',
    'hero.cap': 'Schlossergasse 378, Landsberg am Lech.',

    'st.1': '1632', 'st.1s': 'first documented mention of the house',
    'st.2': '200 m', 'st.2s': 'to the Hauptplatz with the town hall',
    'st.3': 'from 3 pm', 'st.3s': 'self check-in, no reception hours',
    'st.4': 'from 6.30 am', 'st.4s': 'breakfast buffet Monday to Friday',

    'band1.alt': 'Facade of the Augsburger Hof with green shutters, flower boxes and the Bavarian flag',
    'band1.t': 'The Schlossergasse in summer',
    'band1.s': 'Shutters, geraniums and the Bavarian flag – the house shows itself as it is.',

    'alt.kick': '01 — The location',
    'alt.title': 'In the middle of the old town, and still quiet',
    'alt.p1': 'The Schlossergasse lies above the Hauptplatz, away from through traffic. Restaurants, cafés and the ' +
      'sights of the old town are within walking distance; the car stays where it is.',
    'alt.d1': 'Hauptplatz with town hall', 'alt.d1v': 'about 200 m',
    'alt.d2': 'Landsberg (Lech) railway station', 'alt.d2v': 'about 750 m',
    'alt.d3': 'Schlossberg car park', 'alt.d3v': 'about 150 m',
    'alt.d4': 'Lockable bike room', 'alt.d4v': 'in the house',
    'alt.fine': 'Certified Bett+Bike host: bicycles are stored free of charge at or inside the hotel.',
    'alt.alt1': 'Double room with dark green wall, deer motif, solid wood bed and open door to the bathroom',
    'alt.cap1': 'Double room with private bathroom.',
    'alt.alt2': 'Cobbled lane next to the hotel, yellow old-town houses with shutters',
    'alt.cap2': 'The lane behind the house.',
    'alt.alt3': 'Wooden room door with a brass handle, behind it the green double room',
    'alt.cap3': 'Old doors, new beds.',

    'rooms.kick': '02 — Rooms',
    'rooms.title': 'Four categories and one apartment',
    'rooms.lead': 'All rooms are furnished in country-house style: solid wood, light walls, dark floors. The hotel ' +
      'confirms prices and availability in its reply to your request – this preview deliberately shows no prices.',
    'rooms.f.bed': 'Bed', 'rooms.f.beds': 'Beds', 'rooms.f.for': 'For', 'rooms.f.price': 'Price', 'rooms.f.req': 'on request',
    'rooms.details': 'Photos and details', 'rooms.book': 'Request',
    'rooms.a.ez': 'Single room: photos and details',
    'rooms.alt.ez': 'Single room with solid wood bed in front of a green wall and a large deer motif',
    'rooms.ez': 'Single room',
    'rooms.ez.t': 'Small, quiet and complete: a new bed 1.40 m wide, solid wood furniture, private bathroom. For solo ' +
      'travellers who need more than a sleeping berth.',
    'rooms.ez.b': '1.40 × 2.00 m', 'rooms.ez.g': '1 guest',
    'rooms.a.dz': 'Double room: photos and details',
    'rooms.alt.dz': 'Double room with farmhouse wardrobe, television and solid wood bed',
    'rooms.dz': 'Double room',
    'rooms.dz.t': 'The largest of the standard rooms: double bed 1.80 × 2.00 m, farmhouse wardrobe, room to unpack. ' +
      'Also for solo travellers staying longer.',
    'rooms.dz.b': '1.80 × 2.00 m', 'rooms.dz.g': '1–2 guests',
    'rooms.a.tw': 'Twin room: photos and details',
    'rooms.alt.tw': 'Twin room with wooden bed, desk and chair by the window',
    'rooms.tw': 'Twin room',
    'rooms.tw.t': 'Two separate beds of 1.00 × 2.00 m each, table and chairs by the window. For colleagues on ' +
      'assignment, friends, and anyone who prefers separate beds.',
    'rooms.tw.b': '2 × 1.00 × 2.00 m', 'rooms.tw.g': '2 guests',
    'rooms.a.fam': 'Family room: photos and details',
    'rooms.alt.fam': 'Family room under wooden beams with a double bed and a bunk bed behind a wooden partition',
    'rooms.fam': 'Family room',
    'rooms.fam.t': 'Double bed and bunk bed, separated by a wooden partition, with the old ceiling beams above. Room ' +
      'for four people in one space.',
    'rooms.fam.b': '1.80 × 2.00 m + bunk bed', 'rooms.fam.g': 'up to 4 guests',
    'apart.title': 'The apartment',
    'apart.t': 'In addition to the rooms, the house lets a spacious apartment with kitchenette for up to four guests – ' +
      'suitable for longer stays and for guests who want to cook for themselves. Photos of the apartment are not ' +
      'available yet; the house will tell you the layout, the amenities and the price on request.',
    'apart.btn': 'Request the apartment',
    'rooms.note': 'Check-in from 3 pm by self check-in, early check-in for a surcharge. Check-out by 10 am on weekdays, ' +
      'by 10.30 am at weekends. Pets by prior arrangement.',

    'gal.kick': '03 — Inside the house',
    'gal.title': 'Wood, green and white beds',
    'gal.lead': 'The rooms differ in size and layout, not in style: solid wood from the region, a green wall behind the ' +
      'bed, the deer motif, dark plank floors.',
    'gal.alt1': 'Double room with carved solid wood bed in front of a dark green wall',
    'gal.alt2': 'Single room with farmhouse wardrobe, shelf and deer head on the wall',
    'gal.alt3': 'Room with wardrobe, desk, television and green curtains',
    'gal.alt4': 'Double bed in front of a green wall, next to it the open door to the private bathroom',
    'gal.alt5': 'Single bed with wooden frame, green curtains and deer motif on the wall',

    'fr.kick': '04 — Breakfast',
    'fr.title': 'The buffet is ready at 6.30 am',
    'fr.p1': 'Anyone who has to be at a client by seven still has a calm breakfast here: from Monday to Friday the ' +
      'buffet is set up from 6.30 am. At the weekend it starts later – and lasts longer.',
    'fr.cap': 'Breakfast times',
    'fr.t1': 'Monday to Friday', 'fr.t1v': '6.30 – 9.30 am',
    'fr.t2': 'Saturday, Sunday, public holidays', 'fr.t2v': '7.30 – 10.30 am',
    'fr.p2': 'The buffet is generous and is put together mostly from regional products supplied by local partners.',
    'fr.alt1': 'Double room in the morning, daylight falling through the window onto the white bed',
    'fr.alt2': 'Bed with a reading lamp in front of a green wall, next to it the bright window',
    'ck.1': 'Self check-in',
    'ck.1t': 'Arrive from 3 pm without waiting at a reception desk. Early check-in is possible for a surcharge, and ' +
      'luggage can be dropped off beforehand by arrangement.',
    'ck.2': 'Check-out',
    'ck.2t': 'By 10 am on weekdays, by 10.30 am at weekends – so the room is ready for the next guest.',
    'ck.3': 'Bike and pet',
    'ck.3t': 'Certified Bett+Bike host with a lockable bike shelter. Pets are welcome by prior arrangement.',

    'band2.alt': 'Wide view into a double room with green wall, deer motif and open bathroom door',
    'band2.t': 'Double room, first floor',
    'band2.s': 'Solid wood bed, private bathroom, window onto the lane.',

    'park.kick': '05 — Arriving',
    'park.title': 'Where do I put the car?',
    'park.lead': 'The old town belongs to pedestrians. There are spaces right at the house subject to availability, and ' +
      'two car parks are a few minutes away – here are all the options with the fees the house quotes.',
    'park.h1': 'Parking', 'park.h2': 'Distance', 'park.h3': 'Fee',
    'park.r1': 'Spaces right at the hotel, subject to availability', 'park.r1d': 'at the house', 'park.r1w': '€ 10.00 per day',
    'park.r2': 'Schlossberg car park, exit “Stadttheater”', 'park.r2d': 'approx. 150 m', 'park.r2w': 'max. € 7.00 per day',
    'park.r3': 'Lechstraße car park, exit “Färbertor”', 'park.r3d': 'approx. 300 m', 'park.r3w': 'max. € 7.00 per day',
    'park.r4': 'Waitzinger Wiese car park, motorhomes too', 'park.r4d': 'approx. 850 m', 'park.r4w': 'max. € 2.30 per day',
    'park.r5': 'Schlüsselanger car park (Bossewiese)', 'park.r5d': 'approx. 1.2 km', 'park.r5w': 'free of charge',
    'park.r6': 'Motorbikes: Spitalplatz, Infanterieplatz', 'park.r6d': '150 – 300 m', 'park.r6w': 'free of charge',
    'park.src': 'Details as published by the hotel, November 2026. Current fees are published by the town of Landsberg am Lech.',
    'park.alt': 'Cobbled lane next to the hotel – a few steps from here to the front door',
    'park.c1': 'Public parking in the town centre is free of charge from midnight to 9 am, on Sundays until noon. During ' +
      'the day a 2-hour limit applies, € 0.60 per 20 minutes.',
    'park.c2': 'Motorhomes stay at the Waitzinger Wiese for at most € 10.00 per day, coaches at the Papierfleck ' +
      '(approx. 900 m) free of charge.',

    'hist.kick': '06 — The chronicle',
    'hist.title': 'From tannery to town hotel',
    'hist.p1': 'Almost four hundred years in eight lines: what is a hotel today was a workshop, a coffee house and an ' +
      'inn. A large part of the historic roof structure probably still dates from the baroque period.',
    'hist.alt': 'House entrance with the lettering Hotel Augsburger Hof on the yellow facade',
    'hist.cap': 'The lettering on the facade, Schlossergasse 378.',
    'tl.1': 'First documented mention as the home and workshop of the tawer Melchior Lechner.',
    'tl.2y': 'until 1705', 'tl.2': 'The property serves as a tannery for several generations; the tanning trade ends in 1705.',
    'tl.3y': 'around 1700', 'tl.3': 'Extensive baroque remodelling of the building. A large part of the historic roof ' +
      'structure probably dates from this period.',
    'tl.4': 'The property belongs to the innkeeper Philipp Käs – the earliest sign of use as a hostelry.',
    'tl.5': 'Karl Pflugheber opens a Landsberg coffee house here, which his successor continues.',
    'tl.6y': 'around 1900', 'tl.6': 'The innkeeper Georg Heilmaier takes over the house and has the ground floor ' +
      'converted into an inn.',
    'tl.7': 'The neighbouring building, Schlossergasse 379, is attached to the inn as an outbuilding.',
    'tl.8': 'Larger conversions create a spacious parlour and new access to the upper floors; in 1927 the established ' +
      'inn passes to the Aktienbrauerei Kaufbeuren.',
    'hist.src': 'Source: house chronicle of the Augsburger Hof. Today Christian Karner runs the family-managed Stadthotel Garni.',

    'rate.kick': '07 — Guests',
    'rate.title': 'What guests rate',
    'rate.n1': '4.4 / 5', 'rate.n2': '4.5 / 5',
    'rate.1': 'TripAdvisor, 115 reviews – no. 2 of 4 hotels in Landsberg am Lech',
    'rate.2': 'Google, around 180 reviews',
    'rate.note': 'As of 24 November 2026. We only show guest quotes with names once the house has approved them – ' +
      'nothing here is invented.',

    'arr.kick': '08 — Getting here',
    'arr.title': 'Good to know and getting here',
    'arr.s1': 'Check-in', 'arr.s1v': 'from 3 pm, self check-in; early check-in for a surcharge',
    'arr.s2': 'Check-out', 'arr.s2v': 'Mon–Fri by 10 am, Sat/Sun by 10.30 am',
    'arr.s3': 'Breakfast', 'arr.s3v': 'Mon–Fri 6.30–9.30 am; weekends and holidays 7.30–10.30 am',
    'arr.s4': 'Luggage', 'arr.s4v': 'drop-off by arrangement',
    'arr.s5': 'Pets', 'arr.s5v': 'welcome by prior arrangement',
    'arr.s6': 'Bicycles', 'arr.s6v': 'free of charge in the house, lockable shelter',
    'arr.train': 'By train', 'arr.trainT': 'From Munich with a change in Kaufering to Landsberg (Lech). From the station it ' +
      'is about 750 metres on foot across the Lech into the old town – around 9 minutes.',
    'arr.car': 'By car', 'arr.carT': 'Via the A96 Munich–Lindau to the Landsberg exit, then towards the old town. Spaces at ' +
      'the house subject to availability, car parks nearby – see the parking section.',
    'arr.addr': 'Address', 'arr.book': 'Request a room',
    'arr.map': 'Show map', 'arr.mapNote': 'The map is loaded from OpenStreetMap only after you click.',

    'foot.beta': 'Beta preview – concept & implementation: Olga Tikhomirova',
    'bk.title': 'Request a room', 'bk.s1': 'Dates, guests, room', 'bk.s2': 'Your details', 'bk.s3': 'Confirmation',
    'foot.imprint': 'Imprint', 'foot.privacy': 'Privacy policy',
    'foot.note': 'Photos: Stadthotel Garni Augsburger Hof (the hotel’s own images, stadthotel-landsberg.de and augsburger-hof.com).'
  };

  window.AUGSBURGERHOF = { ROOMS: ROOMS, UI: UI, EN: EN };
})();
