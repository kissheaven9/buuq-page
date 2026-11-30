/* Hotel Crusch Alba — Inhalte: Zimmerdaten, UI-Texte (DE/EN), englische Übersetzung der Seite.
   Deutsch steht direkt im HTML (SEO), Englisch wird über data-i18n eingesetzt.
   Preise: die auf hotel-cruschalba.ch veröffentlichten Ab-Preise pro Zimmer und Nacht (CHF).
   Zimmergrössen und die Belegung des Studios sind nirgends veröffentlicht und werden
   deshalb auf der Seite nicht als Zahl genannt. `max` dient nur der Simulation. */
(function () {
  'use strict';

  var ROOMS = [
    {
      id: 'dz', price: 180, max: 2, busy: 2,
      imgs: ['zi-dz', 'zi-dz-2', 'zi-dz-3', 'bad'],
      de: {
        name: 'Doppelzimmer',
        cap: 'für 2 Personen',
        short: 'Schlicht und funktional, grosszügig mit Arvenholz möbliert, die meisten mit eigenem Balkon.',
        text: 'Die Doppelzimmer sind schlicht und funktional eingerichtet und bieten den Komfort, den ein ' +
          'heutiger Gast erwartet. Der grösste Teil der Zimmer liegt auf der Gartenseite des Hauses, die ' +
          'meisten sind grosszügig mit Arvenholz möbliert und haben einen eigenen Balkon.',
        alts: ['Doppelzimmer mit Arvenholz-Himmelbett und Balkontür',
          'Doppelzimmer mit Arventäfer, Bett und Sitzecke',
          'Doppelzimmer mit hellem Arvenholz und Fenster zum Garten',
          'Badezimmer mit Badewanne, Dusche und zwei Waschbecken']
      },
      en: {
        name: 'Double room',
        cap: 'for 2 guests',
        short: 'Plain and practical, generously furnished in Swiss pine, most with their own balcony.',
        text: 'The double rooms are plainly and practically furnished and offer the comfort a guest expects ' +
          'today. Most of the rooms face the garden, most are generously furnished in Swiss pine and have ' +
          'their own balcony.',
        alts: ['Double room with Swiss pine four-poster bed and balcony door',
          'Double room panelled in Swiss pine, with bed and seating corner',
          'Double room in pale Swiss pine with a window facing the garden',
          'Bathroom with bathtub, shower and two washbasins']
      }
    },
    {
      id: 'ez', price: 110, max: 1, busy: 1,
      imgs: ['zi-ez', 'zi-ez-2', 'zi-ez-3'],
      de: {
        name: 'Einzelzimmer',
        cap: 'für 1 Person',
        short: 'Für alle, die das Münstertal am liebsten allein entdecken. Mit viel Liebe zum Detail.',
        text: 'Wie jedes unserer Zimmer sind die Einzelzimmer mit viel Liebe zum Detail ausgestattet – für ' +
          'alle, die die Münstertaler Bergwelt am liebsten allein entdecken. Die meisten Zimmer sind ' +
          'grosszügig mit Arvenholz möbliert und verfügen über einen eigenen Balkon.',
        alts: ['Zimmer mit Holzbett, Tisch am Fenster und Balkontür',
          'Zimmer mit Arventäfer und Bett unter der Dachschräge',
          'Helles Zimmer mit Arvenholz-Bett und Nachttischen']
      },
      en: {
        name: 'Single room',
        cap: 'for 1 guest',
        short: 'For everyone who prefers to discover the Val Müstair alone. Furnished with care for detail.',
        text: 'Like every one of our rooms, the single rooms are furnished with care for detail – for everyone ' +
          'who prefers to discover the mountains of the Val Müstair alone. Most rooms are generously ' +
          'furnished in Swiss pine and have their own balcony.',
        alts: ['Room with wooden bed, table by the window and balcony door',
          'Room panelled in Swiss pine with a bed under the sloping roof',
          'Bright room with a Swiss pine bed and bedside tables']
      }
    },
    {
      id: 'b3', price: 220, max: 3, busy: 1,
      imgs: ['zi-3b', 'zi-dz-3', 'bad'],
      de: {
        name: '3-Bett-Zimmer',
        cap: 'für 3 Personen',
        short: 'Hell und modern eingerichtet, Platz für drei Personen.',
        text: 'Die 3-Bett-Zimmer bieten Platz für drei Personen. Die helle, moderne Einrichtung sorgt für ' +
          'Heiterkeit und Gemütlichkeit; die meisten Zimmer sind grosszügig mit Arvenholz möbliert und ' +
          'verfügen über einen eigenen Balkon.',
        alts: ['Grosses Zimmer mit Arvenholz-Himmelbett und zwei Fenstern',
          'Zimmer mit hellem Arvenholz und Fenster zum Garten',
          'Badezimmer mit Badewanne, Dusche und zwei Waschbecken']
      },
      en: {
        name: 'Triple room',
        cap: 'for 3 guests',
        short: 'Bright and modern, with room for three.',
        text: 'The triple rooms have room for three people. The bright, modern furnishing makes them cheerful ' +
          'and comfortable; most rooms are generously furnished in Swiss pine and have their own balcony.',
        alts: ['Large room with a Swiss pine four-poster bed and two windows',
          'Room in pale Swiss pine with a window facing the garden',
          'Bathroom with bathtub, shower and two washbasins']
      }
    },
    {
      id: 'b4', price: 250, max: 4, busy: 2,
      imgs: ['zi-4b', 'zi-4b-2', 'bad'],
      de: {
        name: '4-Bett-Zimmer',
        cap: 'für 4 Personen',
        short: 'Das grösste Zimmer im Haus – hell, modern und für vier Personen eingerichtet.',
        text: 'Die 4-Bett-Zimmer bieten Platz für vier Personen. Die helle, moderne Einrichtung sorgt für ' +
          'Heiterkeit und Gemütlichkeit; die meisten Zimmer sind grosszügig mit Arvenholz möbliert und ' +
          'verfügen über einen eigenen Balkon.',
        alts: ['4-Bett-Zimmer mit Himmelbett, Sitzgruppe und Fenstern zum Tal',
          'Zimmer mit Arvenholz-Betten und bemalter Truhe',
          'Badezimmer mit Badewanne, Dusche und zwei Waschbecken']
      },
      en: {
        name: 'Quadruple room',
        cap: 'for 4 guests',
        short: 'The largest room in the house – bright, modern and furnished for four.',
        text: 'The quadruple rooms have room for four people. The bright, modern furnishing makes them ' +
          'cheerful and comfortable; most rooms are generously furnished in Swiss pine and have their own ' +
          'balcony.',
        alts: ['Quadruple room with four-poster bed, seating group and windows facing the valley',
          'Room with Swiss pine beds and a painted chest',
          'Bathroom with bathtub, shower and two washbasins']
      }
    },
    {
      id: 'st', price: 120, max: 4, busy: 1,
      imgs: ['zi-st', 'zi-st-2', 'zi-st-3'],
      de: {
        name: 'Studio',
        cap: 'für Familien oder Freunde',
        short: 'Mit Küchenzeile und Galerie – die Lösung für Familienferien oder Ferien unter Freunden.',
        text: 'Das Studio ist die Lösung für Familienferien oder Ferien unter Freunden: eigene Küchenzeile, ' +
          'darüber eine Galerie mit weiteren Betten. Wie überall im Haus sind die Möbel aus Arvenholz. ' +
          'Wie viele Personen genau Platz finden, klären wir gerne bei Ihrer Anfrage.',
        alts: ['Studio mit Küchenzeile, Galerie und Arvenholz-Bett',
          'Galerie über der Küchenzeile mit Holztreppe',
          'Studio mit Bett, Tisch und Blick in die Küchenzeile']
      },
      en: {
        name: 'Studio',
        cap: 'for families or friends',
        short: 'With a kitchenette and a gallery – the answer for family holidays or trips with friends.',
        text: 'The studio is the answer for family holidays or trips with friends: its own kitchenette and a ' +
          'gallery above it with further beds. As everywhere in the house, the furniture is Swiss pine. ' +
          'How many guests exactly it takes, we are happy to clarify with your enquiry.',
        alts: ['Studio with kitchenette, gallery and Swiss pine bed',
          'Gallery above the kitchenette with a wooden staircase',
          'Studio with bed, table and a view into the kitchenette']
      }
    }
  ];

  var UI = {
    de: {
      'and': 'und',
      'room.details': 'Details', 'room.book': 'Anfragen', 'room.from': 'ab', 'room.pp': 'pro Zimmer und Nacht',
      'room.photo': 'Foto', 'room.equip': 'Ausstattung', 'room.bookThis': 'Dieses Zimmer anfragen',
      'room.priceNote': 'Veröffentlichter Ab-Preis pro Zimmer und Nacht. Was im Preis enthalten ist, ' +
        'bestätigen wir mit Ihrer Anfrage.',
      'room.equipList': ['Möbel aus Arvenholz', 'eigener Balkon (die meisten Zimmer)', 'Dusche und WC',
        'Farbfernseher', 'Internetanschluss', 'Gartenseite, ruhig'],
      'ri.title': 'In jedem Zimmer',
      'ri.note': 'Zimmergrössen sind nicht veröffentlicht. Welches Zimmer einen Balkon hat und welches zur ' +
        'Gartenseite liegt, sagen wir Ihnen gerne – fragen Sie einfach.',
      'gal.prev': 'Vorheriges Foto', 'gal.next': 'Nächstes Foto',
      'bw.in': 'Anreise', 'bw.out': 'Abreise', 'bw.guests': 'Gäste', 'bw.pick': 'Datum wählen',
      'bw.btn': 'Verfügbarkeit',
      'adult1': 'Erwachsener', 'adultN': 'Erwachsene', 'kid1': 'Kind', 'kidN': 'Kinder',
      'night1': 'Nacht', 'nightN': 'Nächte',
      'cal.prev': 'Vorheriger Monat', 'cal.next': 'Nächster Monat',
      'cal.hintIn': 'Anreisetag wählen.', 'cal.hintOut': 'Abreisetag wählen.',
      'cal.reset': 'Zurücksetzen', 'cal.free': 'frei', 'cal.busy': 'belegt', 'cal.sel': 'gewählt',
      'bk.title': 'Anfrage', 'bk.step1': 'Zeitraum & Zimmer', 'bk.step2': 'Ihre Daten', 'bk.step3': 'Bestätigung',
      'bk.guests': 'Gäste', 'bk.adults': 'Erwachsene', 'bk.kids': 'Kinder', 'bk.age': 'Alter',
      'bk.less': 'weniger', 'bk.more': 'mehr', 'bk.rooms': 'Zimmer', 'bk.pickDates': 'Bitte Zeitraum wählen.',
      'bk.select': 'Auswählen', 'bk.busy': 'im gewählten Zeitraum belegt', 'bk.small': 'zu klein für diese Gruppe',
      'bk.total': 'Richtpreis', 'bk.none': 'Im gewählten Zeitraum ist kein passendes Zimmer frei. ' +
        'Bitte andere Daten wählen – oder rufen Sie uns an.',
      'bk.incl': 'Richtpreis auf Basis der veröffentlichten Ab-Preise pro Zimmer und Nacht',
      'bk.cancel': 'Der verbindliche Preis und die Bedingungen kommen mit unserer Antwort.',
      'bk.summary': 'Ihre Anfrage', 'bk.room': 'Zimmer', 'bk.stay': 'Zeitraum', 'bk.price': 'Richtpreis',
      'bk.back': 'Zurück', 'bk.pay': 'Zahlung im Haus.',
      'f.name': 'Vor- und Nachname', 'f.email': 'E-Mail', 'f.phone': 'Telefon',
      'f.msg': 'Ihre Nachricht (Wünsche, Ankunftszeit, Hund …)', 'f.submit': 'Anfrage senden',
      'f.consent': 'Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden.',
      'e.name': 'Bitte Vor- und Nachnamen eintragen.', 'e.email': 'Bitte eine gültige E-Mail-Adresse eintragen.',
      'e.phone': 'Bitte eine Telefonnummer eintragen.', 'e.consent': 'Bitte bestätigen Sie die Einwilligung.',
      'ok.title': 'Danke, {name} – Ihre Anfrage ist eingegangen.',
      'ok.text': 'Eine Bestätigung ginge an {email}. Wir melden uns mit dem verbindlichen Preis zurück.',
      'ok.no': 'Vorgangsnummer', 'ok.close': 'Fenster schliessen',
      'ok.demo': 'Hinweis: Dies ist eine Beta-Vorschau ohne Buchungssystem. Es wurde nichts gebucht, ' +
        'nichts gesendet und nichts gespeichert.',
      'map.link': 'Auf OpenStreetMap öffnen'
    },
    en: {
      'and': 'and',
      'room.details': 'Details', 'room.book': 'Enquire', 'room.from': 'from', 'room.pp': 'per room and night',
      'room.photo': 'Photo', 'room.equip': 'Facilities', 'room.bookThis': 'Enquire about this room',
      'room.priceNote': 'Published starting rate per room and night. What is included we confirm with your enquiry.',
      'room.equipList': ['Swiss pine furniture', 'own balcony (most rooms)', 'shower and WC',
        'colour television', 'internet connection', 'garden side, quiet'],
      'ri.title': 'In every room',
      'ri.note': 'Room sizes are not published. Which room has a balcony and which one faces the garden we ' +
        'are happy to tell you – simply ask.',
      'gal.prev': 'Previous photo', 'gal.next': 'Next photo',
      'bw.in': 'Arrival', 'bw.out': 'Departure', 'bw.guests': 'Guests', 'bw.pick': 'Choose date',
      'bw.btn': 'Availability',
      'adult1': 'adult', 'adultN': 'adults', 'kid1': 'child', 'kidN': 'children',
      'night1': 'night', 'nightN': 'nights',
      'cal.prev': 'Previous month', 'cal.next': 'Next month',
      'cal.hintIn': 'Choose the day of arrival.', 'cal.hintOut': 'Choose the day of departure.',
      'cal.reset': 'Reset', 'cal.free': 'free', 'cal.busy': 'taken', 'cal.sel': 'chosen',
      'bk.title': 'Enquiry', 'bk.step1': 'Dates & room', 'bk.step2': 'Your details', 'bk.step3': 'Confirmation',
      'bk.guests': 'Guests', 'bk.adults': 'Adults', 'bk.kids': 'Children', 'bk.age': 'Age',
      'bk.less': 'fewer', 'bk.more': 'more', 'bk.rooms': 'Rooms', 'bk.pickDates': 'Please choose your dates.',
      'bk.select': 'Select', 'bk.busy': 'taken in the chosen period', 'bk.small': 'too small for this group',
      'bk.total': 'guide price', 'bk.none': 'No suitable room is free in the chosen period. ' +
        'Please try other dates – or give us a call.',
      'bk.incl': 'Guide price based on the published starting rates per room and night',
      'bk.cancel': 'The binding price and the conditions come with our reply.',
      'bk.summary': 'Your enquiry', 'bk.room': 'Room', 'bk.stay': 'Period', 'bk.price': 'Guide price',
      'bk.back': 'Back', 'bk.pay': 'Payment at the hotel.',
      'f.name': 'First and last name', 'f.email': 'E-mail', 'f.phone': 'Telephone',
      'f.msg': 'Your message (wishes, time of arrival, dog …)', 'f.submit': 'Send enquiry',
      'f.consent': 'I agree that my details may be used to process this enquiry.',
      'e.name': 'Please enter your first and last name.', 'e.email': 'Please enter a valid e-mail address.',
      'e.phone': 'Please enter a telephone number.', 'e.consent': 'Please confirm your consent.',
      'ok.title': 'Thank you, {name} – your enquiry has arrived.',
      'ok.text': 'A confirmation would go to {email}. We will come back to you with the binding price.',
      'ok.no': 'Reference', 'ok.close': 'Close window',
      'ok.demo': 'Please note: this is a beta preview without a booking system. Nothing was booked, ' +
        'nothing was sent and nothing was stored.',
      'map.link': 'Open on OpenStreetMap'
    }
  };

  var EN = {
    'beta': 'Beta preview — not a finished design',
    'menu': 'Menu',
    'nav.haus': 'The house', 'nav.zimmer': 'Rooms', 'nav.kueche': 'Kitchen', 'nav.wellness': 'Wellness',
    'nav.tal': 'Val Müstair', 'nav.anreise': 'Getting here',
    'cta.book': 'Check availability', 'cta.bookShort': 'Enquire',

    'hero.pre': 'Sta. Maria Val Müstair · Graubünden · 1400 m above sea level',
    'hero.title': 'The oldest house <em>in the valley</em>.',
    'hero.dek': 'Built in the fifteenth century as an inn for the mule drivers heading for the Umbrail pass. ' +
      'Burnt down in 2003, rebuilt in the old style by 2005, in the hands of the Canclini family for eight ' +
      'generations. Thirteen rooms in Swiss pine, a vaulted sauna and a dining room that is a listed monument.',
    'hero.alt': 'Wrought-iron inn sign with the white cross of the Crusch Alba against the mountains of the Val Müstair',
    'hero.cap': 'The white cross that gave the house its name — crusch alba in Romansh.',
    'hero.bkTitle': 'Availability and guide price in three steps',
    'hero.bkNote': 'Single room from CHF\u00a0110, studio from CHF\u00a0120, double room from CHF\u00a0180 – per '
      + 'room and night, no portal in between. In this beta preview the enquiry is simulated: nothing is '
      + 'booked and nothing is sent.',

    'reg.1': 'Built as an inn for mule drivers', 'reg.2': 'generations of the Canclini family',
    'reg.3': 'rooms, 25 beds', 'reg.4': 'above sea level, at the foot of the Umbrail pass',

    'band1.t': 'Via Val Müstair 157',
    'band1': 'In the middle of the village — the post bus stops directly opposite the house.',

    'chr.pre': 'The house', 'chr.title': 'Everything that happened here is written on the wall.',
    'chr.lead': 'Next to the front door hangs a painted cartouche with the chronicle of the house. Four lines, ' +
      'six hundred years. We did not have to invent anything for this page.',
    'chr.y1t': 'The oldest inn in the valley.',
    'chr.y1': 'Built in the fifteenth century, at that time a Säumerherberge — lodging for the mule drivers ' +
      'who carried their goods over the Umbrail pass into the Veltlin.',
    'chr.y2t': 'The great fire.',
    'chr.y2': 'On 21 June 2003 the Hotel Crusch Alba was destroyed by a large fire.',
    'chr.y3t': 'The rebuilding.',
    'chr.y3': 'Rebuilt in the historic, traditional style from July 2003 until the beginning of 2005 — ' +
      'vaulted corridors, Swiss pine panelling, carved ceilings.',
    'chr.y4d': 'Today',
    'chr.y4t': 'Eight generations.',
    'chr.y4': 'The house is in the hands of the same family for eight generations. Today it is run by ' +
      'the Canclini-Hedinger family.',
    'chr.c1': 'The chronicle on the façade, in the handwriting of the painter.',
    'chr.c2': 'A vaulted corridor on the ground floor, furnished with old pieces.',

    'zi.pre': 'Rooms', 'zi.title': 'Thirteen rooms, mostly facing the garden.',
    'zi.lead': 'Most of our thirteen bright, friendly rooms lie on the garden side of the house. Most of them ' +
      'are generously furnished in Swiss pine and have their own balcony. Prices are the published starting ' +
      'rates per room and night.',
    'zi.infoT': 'In every room', 'zi.infoP': 'Room sizes are not published. We are happy to tell you which ' +
      'room has a balcony and which one faces the garden — simply ask.',

    'ku.pre': 'Kitchen & rooms', 'ku.title': 'A dining room that is a listed monument.',
    'ku.p1': 'Tasty dishes and selected wines are served in the rustic Bündnerstube with its Swiss pine ' +
      'panelling or in the dining hall. For special occasions and for house guests there is the ' +
      'Fürstenzimmer — recognised as a cultural and architectural monument of the canton of Graubünden. ' +
      'A carved ceiling, inlaid cabinets, nine tables.',
    'ku.p2': 'The kitchen cooks local dishes with produce from the Biosfera valley Val Müstair, the UNESCO ' +
      'biosphere reserve the valley belongs to.',
    'ku.f1': 'Rustic, panelled in Swiss pine', 'ku.f2': 'Cultural and architectural monument of Graubünden',
    'ku.f3': 'Daily, orders by telephone from 6 p.m.', 'ku.f4': 'Vegetarian, lactose-free, gluten-free',
    'ku.f5': 'For banquets, meetings and celebrations', 'ku.f6': 'On request',
    'ku.f1t': 'Bündnerstube', 'ku.f2t': 'Fürstenzimmer', 'ku.f3t': 'Pizza take-away', 'ku.f4t': 'Diets',
    'ku.f5t': 'Hall', 'ku.f6t': 'Opening hours and menu',
    'ku.src': 'Pizza take-away and diets according to graubuenden.ch, the tourism organisation of the canton; ' +
      'everything else from the house itself.',
    'ku.alt': 'The Fürstenzimmer: carved Swiss pine ceiling, inlaid cabinets and laid tables',
    'ku.cap': 'The Fürstenzimmer — recognised as a cultural and architectural monument of Graubünden.',
    'ku.t1': 'The Bündnerstube with its tiled stove and Swiss pine panelling.',
    'ku.t2': 'The hall under the vault, for banquets and celebrations.',
    'ku.t3': 'The vaulted cellar underneath the house.',

    'sh.pre': 'From the house', 'sh.title': 'Nut cake and pear bread, with our own label.',
    'sh.lead': 'Two things from the Val Müstair that you can take home: Bündner Nusstorte in four sizes and ' +
      'Birnbrot in two. Both carry the label of the house. Prices as published in the hotel shop.',
    'sh.c1': 'Nusstorte with the label of the house.', 'sh.c2': 'Birnbrot, the small one.',
    'sh.note': 'Available at the hotel; shipping on request.',

    'we.pre': 'Wellness', 'we.title': 'A sauna inside the vault.',
    'we.p1': 'The wellness area is in the oldest part of the house, under the vaults: a Finnish Swiss pine ' +
      'sauna, a steam bath whose effect comes from high humidity together with mild radiant heat, and a ' +
      'whirlpool looking over the valley.',
    'we.p2': 'For resting there are a water bed, a hay bed and an infrared chair in the old kitchen — and ' +
      'the hotel garden with its sun lawn. Massages are given in the house; we are happy to send you the ' +
      'list and the prices with your enquiry.',
    'we.cg': 'The hotel garden with its sun lawn, right behind the house.',
    'we.g1t': 'Finnish Swiss pine sauna', 'we.g1': 'inside the vault',
    'we.g2t': 'Steam bath', 'we.g2': 'inside the vault',
    'we.g3t': 'Whirlpool', 'we.g3': 'with a view over the valley',
    'we.g4t': 'Relaxation room', 'we.g4': 'water bed, hay bed, infrared chair',
    'we.g5t': 'Massages', 'we.g5': 'on request',
    'we.c1': 'Finnish sauna in Swiss pine, inside the vault.', 'we.c2': 'Steam bath under the old vault.',
    'we.c3': 'Whirlpool with a view over the Val Müstair.', 'we.c4': 'The relaxation room in the former kitchen.',

    'tal.pre': 'Val Müstair', 'tal.title': 'A valley that is a UNESCO biosphere reserve.',
    'tal.lead': 'Sta. Maria is the main village of the valley, at 1400 metres, at the foot of the Umbrail and ' +
      'Stelvio passes. The landscape is shaped by a mild, sunny climate with a noticeable southern influence. ' +
      'The house is a partner of the Biosfera Val Müstair.',
    'tal.t1': 'Monastery of St John', 'tal.t1c': 'UNESCO world heritage in Müstair, in the same valley.',
    'tal.t2': 'Walking', 'tal.t2c': 'Paths around the Ofenpass, through the Swiss National Park.',
    'tal.t3': 'Cross-country skiing', 'tal.t3c': 'In winter, together with winter walking and sledging.',
    'tal.t4': 'Cycling', 'tal.t4c': 'Over the Umbrail, the highest paved pass in Switzerland.',
    'tal.band': 'Lai da Rims, above the valley.',

    'vo.pre': 'Guest voices', 'vo.title': 'What guests mention most often.',
    'vo.lead': 'We do not publish a score here: the portals show different numbers. What we can show is what ' +
      'guests write most often in their reviews — word for word.',
    'vo.c1': 'Mentioned in 13 reviews', 'vo.c2': 'Mentioned in 4 reviews', 'vo.c3': 'Mentioned in 2 reviews',
    'vo.src': 'Source: summary of the Booking.com reviews as shown on momondo.com, retrieved on 30 November 2026. ' +
      'The overall score differs between portals, which is why none is given here.',

    'an.pre': 'Getting here', 'an.title': 'The post bus stops opposite the house.',
    'an.lead': 'Sta. Maria lies on the pass road between the Ofenpass and the Umbrail. Coming without a car ' +
      'you change in Zernez and, after the ride over the Ofenpass, step out right in front of the door – ' +
      'the railway sends your suitcase after you.',
    'bk.title': 'Enquiry', 'bk.step1': 'Dates &amp; room', 'bk.step2': 'Your details',
    'bk.step3': 'Confirmation',
    'an.1t': 'By train and post bus',
    'an.1': 'By train to the RhB station in Zernez. From Zernez buses run every 60 minutes over the Ofenpass ' +
      'to Sta. Maria. The post bus stop in Sta. Maria is directly opposite our hotel.',
    'an.2t': 'By car',
    'an.2': 'From Switzerland: motorway towards Chur, exit Landquart, car train Vereina or Flüelapass – ' +
      'Ofenpass – Sta. Maria. From Munich or Innsbruck: via Landeck – Reschenpass. From South Tyrol: via ' +
      'Bolzano – Merano – Vinschgau.',
    'an.3t': 'Luggage to the door',
    'an.3': 'Travelling by public transport you can come with hand luggage only: with the programme ' +
      '«domicil da vacanzas» you hand in your suitcase at the railway station as usual and it is brought to ' +
      'the hotel and collected again. CHF 12.00 per piece — the same price as ordinary luggage registration.',
    'an.4t': 'Arrival and departure',
    'an.4': 'Check-in from 2 p.m., check-out until 10 a.m. according to the hotel directory of GastroSuisse. ' +
      'Lift, garage and parking at the house; dogs are welcome.',
    'map.text': 'The map is loaded from OpenStreetMap. In doing so your IP address is transmitted to the ' +
      'servers of the OpenStreetMap Foundation.',
    'map.btn': 'Load map', 'map.more': 'More in the privacy statement',
    'map.note': 'Map data: OpenStreetMap contributors.',

    'fi.pre': 'Enquiry', 'fi.title': 'When may we expect you?',
    'fi.lead': 'Choose your dates and see straight away which room is free. In this preview the enquiry is ' +
      'simulated — on the finished website it would go directly to the house.',
    'fi.note': 'Free rooms, guide price and enquiry form – without the detour via a portal. In this beta '
      + 'preview nothing is booked and nothing is sent.',
    'fi.or': 'Or simply call us:',

    'foot.rooms': 'Rooms', 'foot.kitchen': 'Kitchen', 'foot.wellness': 'Wellness', 'foot.arrival': 'Getting here',
    'foot.legal': 'Legal', 'foot.privacy': 'Privacy', 'foot.house': 'The house',
    'foot.photos': 'Photos: Hotel Crusch Alba · Tourismus Engadin Scuol Samnaun Val Müstair',
    'foot.beta': 'Beta preview – concept &amp; realisation: Olga Tikhomirova',
    'close': 'Close', 'menuAria': 'Menu'
  };

  window.CRUSCHALBA = { ROOMS: ROOMS, UI: UI, EN: EN };
})();
