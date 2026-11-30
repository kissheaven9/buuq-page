/* Landhaus Jägerhof — Inhalte: Einheiten, Preise, Oberflächentexte (DE/EN), englische Fassung der Seite.
   Deutsch steht im HTML (SEO), Englisch wird über data-i18n eingesetzt.
   Preise laut landhaus-jaegerhof.de/preise, abgerufen am 30.11.2026: pro Einheit und Nacht.
   Zimmer inkl. Frühstück, Appartements ohne. Zwei Sätze: 1–3 Nächte und ab 4 Nächten.
   Das Haus weist darauf hin, dass die Preise je nach Saison variieren. */
(function () {
  'use strict';

  /* Die veröffentlichte Preisliste nennt keine Gültigkeitsdaten. Für die Vorschau
     rechnen wir mit einem Fenster von 18 Monaten ab morgen. */
  var now = new Date();
  function iso(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  var SEASONS = [{
    id: 'liste',
    from: iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)),
    to: iso(new Date(now.getFullYear(), now.getMonth() + 18, now.getDate()))
  }];

  /* extra = Preis je weiterer Person und Nacht (nur Appartements), fruehstueck = Zubuchpreis je Person/Nacht */
  var RULES = { maxGuests: 7, pet: 15, extra: 20, breakfast: 15, famMax: 5 };

  /* price.s = 1–3 Nächte, price.l = ab 4 Nächten; ab = Preis ist ein „ab“-Preis */
  var UNITS = [
    {
      id: 'ez', kind: 'zimmer', size: 16, max: 1, price: { s: 75, l: 70 }, ab: true,
      imgs: [['ez-1', 800], ['ez-2', 800]],
      de: {
        name: 'Einzelzimmer / Doppelzimmer zur Einzelnutzung',
        short: 'Einzelzimmer',
        cap: 'ca. 16 m² · 1 Person · mit Frühstück',
        text: 'Rund 16 m² mit moderner Zimmerausstattung: Sitzecke, Smart-TV, Safe und eigenes Bad. Wer allein ' +
          'reist, bekommt je nach Belegung auch ein Doppelzimmer zur Einzelnutzung.',
        equip: ['ca. 16 m²', 'Sitzecke', 'Smart-TV', 'Safe für Wertsachen', 'Eigenes Bad', 'Glasfaser-WLAN kostenfrei',
          'Frühstücksbuffet inklusive'],
        alts: ['Einzelbett unter der Dachschräge mit Nachttischlampe und Schreibtisch am Fenster',
          'Helles Bad mit Dusche, Waschbecken und Fenster']
      },
      en: {
        name: 'Single room / double room for single use',
        short: 'Single room',
        cap: 'approx. 16 m² · 1 guest · with breakfast',
        text: 'Around 16 m² with modern furnishings: seating corner, smart TV, safe and private bathroom. ' +
          'Depending on occupancy, solo travellers may also get a double room for single use.',
        equip: ['approx. 16 m²', 'Seating corner', 'Smart TV', 'Safe', 'Private bathroom', 'Free fibre Wi-Fi',
          'Breakfast buffet included'],
        alts: ['Single bed under the sloping roof with bedside lamp and desk by the window',
          'Bright bathroom with shower, washbasin and window']
      }
    },
    {
      id: 'dz', kind: 'zimmer', size: 20, max: 2, price: { s: 139, l: 129 }, ab: true,
      imgs: [['dz-1', 800], ['dz-2', 800], ['dz-3', 800]],
      de: {
        name: 'Großes Doppelzimmer',
        short: 'Großes Doppelzimmer',
        cap: 'ca. 20 m² · 2 Personen · mit Frühstück',
        text: 'Rund 20 m² mit Sitzecke und Blick auf Garten, Hof oder Feld. Es ist Platz für Zustellbetten – ' +
          'das Zimmer ist für zwei bis vier Personen ausgelegt; den Preis für Zustellbetten nennt Ihnen das Haus.',
        equip: ['ca. 20 m²', 'Sitzecke', 'Garten-, Hof- oder Feldblick', 'Platz für Zustellbetten',
          'Smart-TV', 'Eigenes Bad', 'Frühstücksbuffet inklusive'],
        alts: ['Großes Doppelzimmer mit weißem Holzbett, Sesseln und Fensterfront zum Feld',
          'Doppelzimmer mit Sitzgruppe, Sofa und Blick ins Grüne',
          'Doppelzimmer mit heller Holzdecke, grüner Wand und gemachtem Bett']
      },
      en: {
        name: 'Large double room',
        short: 'Large double room',
        cap: 'approx. 20 m² · 2 guests · with breakfast',
        text: 'Around 20 m² with a seating corner and a view of the garden, the yard or the fields. There is ' +
          'room for extra beds – the room sleeps two to four; the house will quote the price for extra beds.',
        equip: ['approx. 20 m²', 'Seating corner', 'Garden, yard or field view', 'Room for extra beds',
          'Smart TV', 'Private bathroom', 'Breakfast buffet included'],
        alts: ['Large double room with white wooden bed, armchairs and windows facing the fields',
          'Double room with seating group, sofa and a view of the greenery',
          'Double room with light wooden ceiling, green wall and made-up bed']
      }
    },
    {
      id: 'dzt', kind: 'zimmer', size: 20, max: 2, price: { s: 149, l: 139 }, ab: true,
      imgs: [['dzt-1', 800], ['dzt-2', 800], ['dzt-3', 800]],
      de: {
        name: 'Großes Doppelzimmer mit eigener Terrasse',
        short: 'Doppelzimmer mit Terrasse',
        cap: 'ca. 20 m² · 2 Personen · eigene Terrasse',
        text: 'Wie das große Doppelzimmer, dazu die eigene Terrasse: morgens der erste Kaffee draußen, abends ' +
          'der Blick über die Felder. Ebenfalls mit Sitzecke und Platz für Zustellbetten.',
        equip: ['ca. 20 m²', 'Eigene Terrasse', 'Sitzecke', 'Garten-, Hof- oder Feldblick',
          'Platz für Zustellbetten', 'Smart-TV', 'Frühstücksbuffet inklusive'],
        alts: ['Doppelzimmer mit Terrassentür, Bett und Sitzecke vor dem Fenster',
          'Doppelzimmer mit heller Holzdecke und offener Tür zur Terrasse',
          'Zimmer mit großformatiger Seeaufnahme an der Wand, Bett und Sessel']
      },
      en: {
        name: 'Large double room with private terrace',
        short: 'Double room with terrace',
        cap: 'approx. 20 m² · 2 guests · private terrace',
        text: 'Like the large double room, plus a private terrace: the first coffee outside in the morning, the ' +
          'view across the fields in the evening. Also with a seating corner and room for extra beds.',
        equip: ['approx. 20 m²', 'Private terrace', 'Seating corner', 'Garden, yard or field view',
          'Room for extra beds', 'Smart TV', 'Breakfast buffet included'],
        alts: ['Double room with terrace door, bed and seating corner by the window',
          'Double room with light wooden ceiling and open door to the terrace',
          'Room with a large lake photograph on the wall, bed and armchair']
      }
    },
    {
      id: 'fam', kind: 'zimmer', size: 25, max: 5, price: { s: 141, l: 131 }, ab: true,
      imgs: [['fam-1', 800], ['fam-2', 800], ['fam-3', 800]],
      de: {
        name: 'Familienzimmer',
        short: 'Familienzimmer',
        cap: 'zwei Räume, ca. 25 m² · 2–5 Personen · mit Frühstück',
        text: 'Zwei Räume auf rund 25 m² mit eigenem Bad, teilweise zweigeschossig. Die Familienpauschale gilt ' +
          'für zwei bis fünf Personen; die Wohneinheit ist für bis zu sieben Personen eingerichtet – für sechs ' +
          'und sieben Personen nennt Ihnen das Haus den Preis auf Anfrage. Kinder bis zum dritten Lebensjahr ' +
          'übernachten kostenlos.',
        equip: ['Zwei Räume, ca. 25 m²', 'Eigenes Bad', 'Teilweise zweigeschossig', 'Bis zu 7 Personen möglich',
          'Smart-TV', 'Kinder bis 3 Jahre kostenlos', 'Frühstücksbuffet inklusive'],
        alts: ['Familienzimmer mit Doppelbett, Sitzecke und Holztreppe in die obere Ebene',
          'Obere Ebene des Familienzimmers mit Betten unter der Dachschräge',
          'Zweiter Raum des Familienzimmers mit Sessel, Bett und altem Deckenbalken']
      },
      en: {
        name: 'Family room',
        short: 'Family room',
        cap: 'two rooms, approx. 25 m² · 2–5 guests · with breakfast',
        text: 'Two rooms of around 25 m² with a private bathroom, partly on two levels. The family rate covers ' +
          'two to five guests; the unit sleeps up to seven – for six and seven guests the house will quote a ' +
          'price on request. Children up to their third birthday stay free.',
        equip: ['Two rooms, approx. 25 m²', 'Private bathroom', 'Partly on two levels', 'Up to 7 guests possible',
          'Smart TV', 'Children under 3 free', 'Breakfast buffet included'],
        alts: ['Family room with double bed, seating corner and wooden stairs to the upper level',
          'Upper level of the family room with beds under the sloping roof',
          'Second room of the family room with armchair, bed and an old ceiling beam']
      }
    },
    {
      id: 'app', kind: 'app', size: 0, max: 4, price: { s: 120, l: 105 }, ab: true,
      imgs: [['app-1', 800], ['app-2', 800], ['app-3', 675]],
      de: {
        name: 'Appartement mit eigener Terrasse',
        short: 'Appartement mit Terrasse',
        cap: '2–4 Personen · eigene Küche · ohne Frühstück',
        text: 'Mehrere Räume mit eigenem Bad, vollausgestatteter Küchenzeile, Essbereich und gemütlicher ' +
          'Sitzecke – dazu die eigene Terrasse mit Sitzgruppe. Die gesamte Wohneinheit liegt im Erdgeschoss. ' +
          'Laut Preisliste des Hauses zwischen 120 und 150 € pro Nacht, je nach Saison.',
        equip: ['Mehrere Räume', 'Eigene Terrasse mit Sitzecke', 'Vollausgestattete Küchenzeile', 'Essbereich',
          'Eigenes Bad, ebenerdige Dusche', 'Wohneinheit im Erdgeschoss', 'Frühstück zubuchbar: 15 € pro Person'],
        alts: ['Wohnraum des Appartements mit Sofa, Küchenzeile und großem Fenster zum Garten',
          'Überdachte Terrasse mit Loungemöbeln, Zitronenbäumchen und Lichterkette',
          'Esstisch aus Eichenholz mit Stühlen vor einem alten Wandbord']
      },
      en: {
        name: 'Apartment with private terrace',
        short: 'Apartment with terrace',
        cap: '2–4 guests · own kitchen · without breakfast',
        text: 'Several rooms with a private bathroom, a fully equipped kitchenette, a dining area and a cosy ' +
          'seating corner – plus a private terrace with garden furniture. The whole unit is on the ground floor. ' +
          'According to the house price list between €120 and €150 per night, depending on the season.',
        equip: ['Several rooms', 'Private terrace with seating', 'Fully equipped kitchenette', 'Dining area',
          'Private bathroom, walk-in shower', 'Ground floor unit', 'Breakfast can be added: €15 per person'],
        alts: ['Living room of the apartment with sofa, kitchenette and a large window to the garden',
          'Covered terrace with lounge furniture, a small lemon tree and a string of lights',
          'Oak dining table with chairs in front of an old wall shelf']
      }
    },
    {
      id: 'dachs', kind: 'app', size: 0, max: 2, price: { s: 105, l: 99 }, ab: false,
      imgs: [['dachs-1', 800], ['dachs-2', 675], ['dachs-3', 800]],
      de: {
        name: 'Dachsbau',
        short: 'Dachsbau',
        cap: '2 Personen · ein Raum · ohne Frühstück',
        text: 'Das kleine Appartement des Hauses: ein Raum mit eigenem Bad, eigener Küchenzeile und kleiner ' +
          'Sitzecke – ruhig und schnell wohnlich. Für zwei Personen.',
        equip: ['Ein Raum', 'Eigenes Bad', 'Eigene Küchenzeile', 'Kleine Sitzecke', 'Smart-TV',
          'Glasfaser-WLAN kostenfrei', 'Frühstück zubuchbar: 15 € pro Person'],
        alts: ['Schlaf- und Wohnraum mit Boxspringbett und Küche hinter einer Glastür',
          'Bett mit grünen Kissen und Holznachttischen vor heller Wand',
          'Küchenzeile in Grau mit Backofen, Kochfeld und Holzarbeitsplatte']
      },
      en: {
        name: 'Dachsbau',
        short: 'Dachsbau',
        cap: '2 guests · one room · without breakfast',
        text: 'The small apartment of the house: one room with a private bathroom, its own kitchenette and a ' +
          'small seating corner – quiet and quickly homely. For two guests.',
        equip: ['One room', 'Private bathroom', 'Own kitchenette', 'Small seating corner', 'Smart TV',
          'Free fibre Wi-Fi', 'Breakfast can be added: €15 per person'],
        alts: ['Bed-sitting room with box-spring bed and kitchen behind a glass door',
          'Bed with green cushions and wooden bedside tables against a light wall',
          'Grey kitchenette with oven, hob and wooden worktop']
      }
    },
    {
      id: 'fuchs', kind: 'app', size: 0, max: 4, price: { s: 109, l: 104 }, ab: true,
      imgs: [['fuchs-1', 800], ['fuchs-2', 675], ['fuchs-3', 675]],
      de: {
        name: 'Ferienwohnung Fuchsbau / Wildschweinkessel',
        short: 'Ferienwohnung Fuchsbau',
        cap: 'bis 4 Personen · zwei Räume · ohne Frühstück',
        text: 'Die Ferienwohnung liegt im Haus auf der gegenüberliegenden Teichseite: zwei Räume, eigenes Bad, ' +
          'eigene Küche sowie Wohn- und Essbereich, für höchstens vier Personen. Zum Frühstück kommen Sie gern ' +
          'herüber auf den Jägerhof.',
        equip: ['Zwei Räume', 'Eigenes Bad', 'Eigene Küche', 'Wohn- und Essbereich', 'Für höchstens 4 Personen',
          'Eigenes Haus am Teich', 'Frühstück zubuchbar: 15 € pro Person'],
        alts: ['Wohnbereich der Ferienwohnung mit Sofa, Fernseher und Zimmerpflanze',
          'Zweiter Blick in den Wohnbereich mit Sofa, Couchtisch und Fenster zum Garten',
          'Weiße Küchenzeile mit Backofen und Holzarbeitsplatte']
      },
      en: {
        name: 'Holiday flat Fuchsbau / Wildschweinkessel',
        short: 'Holiday flat Fuchsbau',
        cap: 'up to 4 guests · two rooms · without breakfast',
        text: 'The holiday flat is in the house on the opposite side of the pond: two rooms, a private bathroom, ' +
          'its own kitchen and a living and dining area, for a maximum of four guests. You are welcome to come ' +
          'over to the Jägerhof for breakfast.',
        equip: ['Two rooms', 'Private bathroom', 'Own kitchen', 'Living and dining area', 'Maximum 4 guests',
          'Separate house by the pond', 'Breakfast can be added: €15 per person'],
        alts: ['Living area of the holiday flat with sofa, television and a house plant',
          'Second view of the living area with sofa, coffee table and window to the garden',
          'White kitchenette with oven and wooden worktop']
      }
    }
  ];

  var UI = {
    de: {
      'u.from': 'ab', 'u.pn': 'pro Nacht', 'u.pnFr': 'pro Nacht, mit Frühstück', 'u.pnNo': 'pro Nacht, ohne Frühstück',
      'u.details': 'Details und Fotos', 'u.book': 'Verfügbarkeit prüfen', 'u.equip': 'Ausstattung',
      'u.photo': 'Foto', 'u.photos': 'Fotos', 'u.short': '1–3 Nächte', 'u.long': 'ab 4 Nächten',
      'u.priceNote': '{s} für 1 bis 3 Nächte, {l} ab der vierten Nacht – pro Einheit und Nacht. ' +
        'Die Preise variieren je nach Saison.',
      'gal.prev': 'Vorheriges Foto', 'gal.next': 'Nächstes Foto',
      'bw.in': 'Anreise', 'bw.out': 'Abreise', 'bw.guests': 'Personen', 'bw.pick': 'TT.MM.JJJJ',
      'bw.btn': 'Verfügbarkeit prüfen',
      'guest1': 'Person', 'guestN': 'Personen', 'night1': 'Nacht', 'nightN': 'Nächte',
      'cal.prev': 'Vorheriger Monat', 'cal.next': 'Nächster Monat',
      'cal.hintIn': 'Bitte den Anreisetag wählen.', 'cal.hintOut': 'Jetzt den Abreisetag wählen.',
      'cal.reset': 'Zurücksetzen', 'cal.free': 'frei', 'cal.busy': 'belegt', 'cal.sel': 'Ihre Auswahl',
      'bk.guests': 'Personen und Hund', 'bk.persons': 'Personen', 'bk.less': 'weniger', 'bk.more': 'mehr',
      'bk.pet': 'Wir bringen einen Hund mit (15 € je Tier)',
      'bk.bf': 'Frühstück zum Appartement dazubuchen (15 € pro Person und Tag)',
      'bk.max': 'Die größte Einheit ist das Familienzimmer für bis zu fünf Personen zum Pauschalpreis.',
      'bk.units': 'Freie Einheiten', 'bk.pickDates': 'Wählen Sie An- und Abreise im Kalender.',
      'bk.busy': 'In diesem Zeitraum belegt', 'bk.tooMany': 'Für diese Personenzahl zu klein',
      'bk.select': 'Auswählen', 'bk.total': 'gesamt',
      'bk.none': 'In diesem Zeitraum ist nichts frei. Bitte andere Tage wählen – oder rufen Sie an: ' +
        '+49 4527 1638.',
      'bk.ask': 'Für sechs und sieben Personen nennt Ihnen das Haus den Preis auf Anfrage: +49 4527 1638 ' +
        'oder info@landhaus-jaegerhof.de.',
      'bk.incl': 'Alle Preise pro Einheit und Nacht, inklusive gesetzlicher Mehrwertsteuer.',
      'bk.fine': 'Zimmerpreise verstehen sich inklusive Frühstücksbuffet, Appartementpreise ohne. ' +
        'Kinder bis zum dritten Lebensjahr kostenlos.',
      'bk.summary': 'Ihre Auswahl', 'bk.unit': 'Einheit', 'bk.stay': 'Zeitraum', 'bk.nights': 'Übernachtung',
      'bk.extraLine': 'Weitere Personen', 'bk.bfLine': 'Frühstück', 'bk.petLine': 'Hund',
      'bk.price': 'Gesamt, zahlbar vor Ort', 'bk.back': 'Zurück',
      'f.name': 'Vor- und Nachname', 'f.email': 'E-Mail', 'f.phone': 'Telefon',
      'f.msg': 'Nachricht an die Gastgeber (optional)',
      'f.consent': 'Ich habe die <a href="datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a> ' +
        'gelesen und bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden.',
      'f.submit': 'Unverbindlich anfragen',
      'e.name': 'Bitte Vor- und Nachnamen angeben.', 'e.email': 'Bitte eine gültige E-Mail-Adresse angeben.',
      'e.phone': 'Bitte eine Telefonnummer angeben.', 'e.consent': 'Bitte der Datenschutzerklärung zustimmen.',
      'ok.title': 'Vielen Dank, {name}!',
      'ok.text': 'Ihre Anfrage ist eingegangen. Die Antwort geht an {email}.',
      'ok.no': 'Anfragenummer',
      'ok.demo': 'Dies ist eine Vorschau der neuen Website. Es wurde nichts gebucht und keine Daten wurden ' +
        'übertragen.',
      'ok.close': 'Schließen',
      'map.link': 'In OpenStreetMap öffnen', 'map.popup': 'Am Dörpsdiek 2, 24306 Börnsdorf'
    },
    en: {
      'u.from': 'from', 'u.pn': 'per night', 'u.pnFr': 'per night, with breakfast', 'u.pnNo': 'per night, no breakfast',
      'u.details': 'Details and photos', 'u.book': 'Check availability', 'u.equip': 'Features',
      'u.photo': 'Photo', 'u.photos': 'photos', 'u.short': '1–3 nights', 'u.long': 'from 4 nights',
      'u.priceNote': '{s} for 1 to 3 nights, {l} from the fourth night – per unit per night. ' +
        'Prices vary with the season.',
      'gal.prev': 'Previous photo', 'gal.next': 'Next photo',
      'bw.in': 'Arrival', 'bw.out': 'Departure', 'bw.guests': 'Guests', 'bw.pick': 'DD.MM.YYYY',
      'bw.btn': 'Check availability',
      'guest1': 'guest', 'guestN': 'guests', 'night1': 'night', 'nightN': 'nights',
      'cal.prev': 'Previous month', 'cal.next': 'Next month',
      'cal.hintIn': 'Please choose your arrival day.', 'cal.hintOut': 'Now choose your departure day.',
      'cal.reset': 'Reset', 'cal.free': 'available', 'cal.busy': 'booked', 'cal.sel': 'your selection',
      'bk.guests': 'Guests and dog', 'bk.persons': 'Guests', 'bk.less': 'fewer', 'bk.more': 'more',
      'bk.pet': 'We are bringing a dog (€15 per animal)',
      'bk.bf': 'Add breakfast to the apartment (€15 per person per day)',
      'bk.max': 'The largest unit is the family room for up to five guests at a flat rate.',
      'bk.units': 'Available units', 'bk.pickDates': 'Choose arrival and departure in the calendar.',
      'bk.busy': 'Booked for these dates', 'bk.tooMany': 'Too small for this number of guests',
      'bk.select': 'Select', 'bk.total': 'total',
      'bk.none': 'Nothing is free for these dates. Please choose other days – or call us: +49 4527 1638.',
      'bk.ask': 'For six and seven guests the house will quote a price on request: +49 4527 1638 ' +
        'or info@landhaus-jaegerhof.de.',
      'bk.incl': 'All prices per unit per night, including VAT.',
      'bk.fine': 'Room rates include the breakfast buffet, apartment rates do not. Children up to their third ' +
        'birthday stay free.',
      'bk.summary': 'Your selection', 'bk.unit': 'Unit', 'bk.stay': 'Dates', 'bk.nights': 'Accommodation',
      'bk.extraLine': 'Additional guests', 'bk.bfLine': 'Breakfast', 'bk.petLine': 'Dog',
      'bk.price': 'Total, payable on site', 'bk.back': 'Back',
      'f.name': 'First and last name', 'f.email': 'Email', 'f.phone': 'Phone',
      'f.msg': 'Message to your hosts (optional)',
      'f.consent': 'I have read the <a href="datenschutz.html" target="_blank" rel="noopener">privacy policy</a> ' +
        'and agree that my details may be used to process this enquiry.',
      'f.submit': 'Send non-binding enquiry',
      'e.name': 'Please enter your first and last name.', 'e.email': 'Please enter a valid email address.',
      'e.phone': 'Please enter a phone number.', 'e.consent': 'Please agree to the privacy policy.',
      'ok.title': 'Thank you, {name}!',
      'ok.text': 'We have received your enquiry. Our reply will go to {email}.',
      'ok.no': 'Enquiry number',
      'ok.demo': 'This is a preview of the new website. Nothing has been booked and no data has been transmitted.',
      'ok.close': 'Close',
      'map.link': 'Open in OpenStreetMap', 'map.popup': 'Am Dörpsdiek 2, 24306 Börnsdorf'
    }
  };

  var EN = {
    'beta': 'Beta preview — not a final design',
    'brand.aria': 'Landhaus Jägerhof – back to top', 'brand.top': 'Landhaus Jägerhof – back to top',
    'brand.sub': 'Country guesthouse · Börnsdorf',
    'nav.aria': 'Main navigation', 'menu.aria': 'Menu', 'menu.nav': 'Mobile navigation',
    'lang.aria': 'Language', 'close': 'Close', 'foot.aria': 'Legal',
    'nav.house': 'The farm', 'nav.rooms': 'Rooms', 'nav.apts': 'Apartments', 'nav.prices': 'Prices',
    'nav.breakfast': 'Breakfast', 'nav.history': 'Since 1819', 'nav.area': 'Around us',
    'nav.voices': 'Guest voices', 'nav.arrival': 'Getting here',
    'cta.check': 'Check availability', 'cta.short': 'Enquire',

    'hero.pre': 'Börnsdorf · municipality of Bösdorf near Plön · Holstein Switzerland',
    'hero.title': 'A farm by the pond, since 1819',
    'hero.lead': 'The family guesthouse of Wiebke and Markus Zander: rooms and apartments for two to seven ' +
      'guests, a garden with playground and barbecue area, a country-style breakfast buffet. The Großer Plöner ' +
      'See is a few kilometres away.',
    'hero.note': 'Rooms <b>from €70</b> per night including breakfast · apartments <b>from €99</b> per night · ' +
      'dogs €15',
    'hero.alt': 'Landhaus Jägerhof behind the farm pond: a red brick house with a dark roof, reeds and water in ' +
      'front of it',
    'fact.1t': 'In family hands', 'fact.1': 'since 1819',
    'fact.2t': 'Part of the farm', 'fact.2': '45 ha of land, 10 ha of forest',
    'fact.3t': 'Rooms & apartments', 'fact.3': 'for 2 to 7 guests',
    'fact.4t': 'Dogs', 'fact.4': 'welcome, €15 per animal',

    'haus.pre': '01 — The farm', 'haus.title': 'Moin at the Jägerhof',
    'haus.p1': 'The Jägerhof stands at the end of Börnsdorf; behind the house lie the pond, the pasture and the ' +
      'fields. Wiebke and Markus Zander have run the guesthouse since the 2020 season – the farm has been in the ' +
      'family since 1819.',
    'haus.p2': 'The rooms are furnished individually and have large windows looking onto the yard, the garden or ' +
      'the fields, fibre Wi-Fi and a smart TV. The house has a garden with a playground, terraces, a barbecue ' +
      'area and shared kitchens. Bicycles go into the hall, e-bikes can be charged there.',
    'haus.f1': 'Your hosts', 'haus.f1v': 'Wiebke and Markus Zander',
    'haus.f2': 'Units', 'haus.f2v': 'Rooms and apartments for 2 to 7 guests',
    'haus.f3': 'Arrival', 'haus.f3v': 'from 2 pm, departure by 10 am',
    'haus.f4': 'Parking', 'haus.f4v': 'free on the farm',
    'haus.f5': 'Wi-Fi', 'haus.f5v': 'fibre, free of charge',
    'haus.alt1': 'Brick house of the Jägerhof with a magnolia in bloom, lawn and a garden bench in spring',
    'haus.cap1': 'In spring the magnolia blooms in front of the house.',
    'haus.alt2': 'Covered terrace with lounge furniture, a small lemon tree and a string of lights',
    'haus.cap2': 'Terrace at the apartments.',
    'haus.alt3': 'Reception counter lettered Landhaus Jägerhof in front of a green wall and an old cabinet',
    'haus.cap3': 'The counter in the hall.',
    'band.alt': 'View across meadow and hedge to the Landhaus Jägerhof under a wide northern German sky',
    'band.cap': 'The business still includes 45 hectares of farmland and 10 hectares of forest.',

    'rooms.pre': '02 — Rooms', 'rooms.title': 'Four kinds of room, all with breakfast',
    'rooms.lead': 'Prices per room per night, including the breakfast buffet and VAT. From the fourth night the ' +
      'lower rate applies. Prices vary with the season – the house will confirm them.',
    'rooms.equipTitle': 'In the rooms (may vary from room to room)',
    'eq.1': 'Free Wi-Fi (fibre)', 'eq.2': 'Smart TV', 'eq.3': 'Seating corner',
    'eq.4': 'Yard, garden or field view', 'eq.5': 'Balcony (in parts of the house)', 'eq.6': 'Private bathroom',
    'eq.7': 'Bath or shower', 'eq.8': 'Free toiletries', 'eq.9': 'Hairdryer', 'eq.10': 'Towels and bed linen',
    'eq.11': 'Kettle, coffee and tea facilities', 'eq.12': 'Safe', 'eq.13': 'Sockets near the bed',
    'eq.14': 'Wake-up service', 'eq.15': 'Partly on two levels',

    'apts.pre': '03 — Apartments', 'apts.title': 'Two houses, one pond',
    'apts.lead': 'Three units with their own kitchen: two on the farm, the holiday flat Fuchsbau on the opposite ' +
      'side of the pond. Prices per unit per night, without breakfast – the breakfast buffet costs €15 per ' +
      'person. Each additional guest beyond two costs €20 per night.',
    'apts.equipTitle': 'In the apartments',
    'aq.1': 'Fully equipped kitchenette', 'aq.2': 'Fridge', 'aq.3': 'Dining area and seating corner',
    'aq.4': 'Terrace with seating', 'aq.5': 'Whole unit on the ground floor', 'aq.6': 'Walk-in shower',
    'aq.7': 'Private bathroom', 'aq.8': 'Smart TV', 'aq.9': 'Free Wi-Fi (fibre)',
    'aq.10': 'Kettle, coffee and tea facilities', 'aq.11': 'Bread roll service for a surcharge', 'aq.12': 'Safe',

    'pr.pre': '04 — Prices', 'pr.title': 'The house price list',
    'pr.lead': 'Two rates: up to three nights and from the fourth. Rooms always with breakfast, apartments ' +
      'without. Children up to their third birthday stay free.',
    'pr.note': 'Figures taken from the price list on landhaus-jaegerhof.de, as of 30 November 2026. The house ' +
      'points out that prices vary with the season; rates for business stays (tradespeople, fitters, field staff) ' +
      'are quoted on request.',
    'pr.cap': 'All prices per unit per night, including VAT.',
    'pr.cap2': 'Surcharges and notes',
    'pr.th0': 'Unit', 'pr.th1': '1–3 nights', 'pr.th2': 'from 4 nights',
    'pr.z1': 'Breakfast buffet added to an apartment', 'pr.z1v': '€15 per person',
    'pr.z2': 'Each additional guest in an apartment', 'pr.z2v': '€20 per night',
    'pr.z3': 'Pets (not in the breakfast room)', 'pr.z3v': '€15 per animal',
    'pr.z4': 'Children up to their third birthday', 'pr.z4v': 'free',
    'pr.z5': 'Family room for 6 or 7 guests', 'pr.z5v': 'on request',
    'pr.z6': 'Business stays', 'pr.z6v': 'on request',

    'fs.pre': '05 — Breakfast', 'fs.title': 'Country-style buffet',
    'fs.lead': 'The breakfast room is laid out in the morning: bread and rolls, cold cuts and cheese, fruit, ' +
      'jams and muesli, with coffee, tea and juice; vegetarian options are included. For the rooms breakfast is ' +
      'part of the rate, for the apartments it can be added for €15 per person. Dogs stay outside the breakfast ' +
      'room, please.',
    'fs.alt1': 'Breakfast room with wooden ceiling, laid tables and a window front to the garden',
    'fs.cap1': 'The breakfast room facing the garden.',
    'fs.alt2': 'Buffet on the old sideboard: fruit bowl, muesli, crockery and jugs in front of a painting',
    'fs.cap2': 'Buffet on the sideboard.',
    'fs.alt3': 'Long buffet table with bread baskets, cold cuts, cheese and fresh fruit',
    'fs.cap3': 'Cold cuts, cheese, bread and fruit.',

    'hist.pre': '06 — Farm history', 'hist.title': 'From the coachman to the guesthouse',
    'hist.p1': 'As the story goes, the farm originally belonged to the Ruhleben estate near Plön. In 1819 the ' +
      'count gave it to his coachman – for loyal service. For a long time the Jägerhof was known as an inn ' +
      'serving game dishes; in 1995 it closed in favour of the guesthouse.',
    'hist.p2': 'In the hallway hang the pictures of every generation that has lived here. Until 1993 it was the ' +
      'Schmeling family, then Heino and Katrin Wohler ran both the farm and the guesthouse – for more than 25 ' +
      'years. For the 2020 season their daughter Wiebke and her husband Markus took over the guesthouse; Katrin ' +
      'happily stays on as a helping hand.',
    'hist.1': 'The count of the Ruhleben estate gives the farmstead to his coachman.',
    'hist.2': 'The farm is run by the Schmeling family.',
    'hist.3': 'The inn with its game dishes closes; the guesthouse remains.',
    'hist.4': 'Wiebke and Markus Zander take over the guesthouse.',
    'hist.5': '45 hectares of farmland and 10 hectares of forest belong to the business.',

    'area.pre': '07 — Around us', 'area.title': 'Between Plön and Eutin',
    'area.lead': 'Börnsdorf lies in the Holstein Switzerland nature park, between the two lake towns. Field ' +
      'tracks start at the farm; we keep your bikes in the hall, where e-bikes can be charged.',
    'area.d1': 'Großer Plöner See and the Plön lakes', 'area.d1v': 'a few kilometres',
    'area.d2': 'Plön: castle, Prinzeninsel, Prinzenbad, Parnaß tower', 'area.d2v': 'neighbouring town on the lake',
    'area.d3': 'Eutin: castle, castle garden with lake stage, old town', 'area.d3v': 'neighbouring town',
    'area.d4': 'Baltic beaches: Scharbeutz, Timmendorfer Strand, Haffkrug, Hohwacht',
    'area.d4v': 'approx. 30 minutes by car',
    'area.d5': 'Hanseatic city of Lübeck with the Holsten Gate', 'area.d5v': 'approx. 30 minutes',
    'area.d6': 'Kiel', 'area.d6v': 'approx. 30 minutes',
    'area.d7': 'Hansa-Park Sierksdorf', 'area.d7v': 'approx. 30 minutes',
    'area.d8': 'Karl May Festival in Bad Segeberg at the Kalkberg', 'area.d8v': 'approx. 30 minutes by car',
    'area.d9': 'Baltic island of Fehmarn', 'area.d9v': 'approx. 1 hour',
    'area.d10': 'Fünf-Seen-Fahrt: boat trips across the lakes', 'area.d10v': 'from Plön',
    'area.d11': 'Cycle path along the Plöner See, routes through Holstein Switzerland', 'area.d11v': 'from the door',
    'area.alt1': 'Field track between blooming rapeseed under a blue sky, near the Jägerhof',
    'area.cap1': 'A field track from the farm.',
    'area.alt2': 'Rapeseed field in the evening light with gentle hills on the horizon',
    'area.cap2': 'Evening over the fields.',

    'vo.pre': '08 — Guest voices', 'vo.title': 'What guests write',
    'vo.score': 'out of 10 on Booking.com · 578 reviews · staff 9.3 · retrieved on 30 November 2026',
    'vo.c1': 'Matthew, United Kingdom · Booking.com', 'vo.c2': 'Neslihan, Germany · Booking.com',
    'vo.c3': 'John, Australia · Booking.com', 'vo.c4': 'Adeline, Sweden · Booking.com',
    'vo.note': 'Quotations verbatim from the public Booking.com profile of the house, retrieved on ' +
      '30 November 2026.',

    'arr.pre': '09 — Getting here', 'arr.title': 'Am Dörpsdiek 2, 24306 Börnsdorf',
    'arr.1t': 'By car',
    'arr.1': 'It is about 25 minutes from the A 1 motorway. Börnsdorf belongs to the municipality of Bösdorf and ' +
      'lies between Plön and Eutin. Parking on the farm is free.',
    'arr.2t': 'Arrival and departure',
    'arr.2': 'Arrival from 2 pm, departure by 10 am. Please let us know if you will arrive later.',
    'arr.3t': 'By bike',
    'arr.3': 'We keep your bikes in the hall, where you can also charge e-bikes. The cycle path along the ' +
      'Plöner See is quickly reached.',
    'arr.4t': 'Questions?',
    'arr.4': 'Call us on <a href="tel:+4945271638">+49 4527 1638</a> or write to ' +
      '<a href="mailto:info@landhaus-jaegerhof.de">info@landhaus-jaegerhof.de</a> – we answer personally.',
    'map.text': 'The map is loaded from OpenStreetMap. Your IP address is transmitted to the servers of the ' +
      'OpenStreetMap Foundation.',
    'map.btn': 'Load map', 'map.more': 'More in our privacy policy',

    'foot.privacy': 'Privacy', 'foot.photos': 'Photos: Landhaus Jägerhof / Frank Thamm, Bosau',
    'foot.beta': 'Beta preview – concept &amp; build: Olga Tikhomirova',
    'bk.title': 'Availability &amp; enquiry', 'bk.step1': 'Dates &amp; unit', 'bk.step2': 'Your details',
    'bk.step3': 'Confirmation'
  };

  window.JAEGERHOF = { UNITS: UNITS, SEASONS: SEASONS, RULES: RULES, UI: UI, EN: EN };
})();
