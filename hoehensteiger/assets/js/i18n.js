/* Gasthof-Hotel Höhensteiger — Inhalte: Zimmerdaten und UI-Texte (nur Deutsch).
   Preise werden bewusst nicht genannt: Das Haus veröffentlicht keine Preisliste,
   deshalb läuft alles als unverbindliche Anfrage (siehe _unterlagen/FAKTEN.md). */
(function () {
  'use strict';

  /* Zimmerkategorien laut gasthofhoehensteiger.de («Hotel»):
     Classic im Haupthaus (1–5 Personen), Comfort im neuen Hoteltrakt (ab 30 m², 1–6 Personen),
     dazu 3- und 4-Bett-Zimmer für Familien. fits = [min, max] Personen. busy = Demo-Auslastung.
     Alle Ausstattungspunkte stehen so auf der Seite /hotel/ des Hauses. */
  var ROOMS = [
    {
      id: 'classic', fits: [1, 5], busy: 1,
      imgs: ['classic-1', 'classic-2', 'classic-3', 'classic-4'],
      de: {
        name: 'Classic-Zimmer', cap: '1 bis 5 Personen · im Haupthaus',
        short: 'Zimmer im Gasthof, teils mit Balkon – mit Kingsize-, Twin- oder Boxspringbett.',
        text: 'Die Classic-Zimmer liegen im Haupthaus des Gasthofs. Hier konzentrieren wir uns aufs Wesentliche: Bad oder Dusche/WC, Schreibtisch, TV und Radio. Ein Teil der Zimmer hat einen Balkon – zum Hof oder zur Straße.',
        equip: ['Frühstück vom Buffet inbegriffen', 'Bad oder Dusche/WC', 'Kingsize-, Twin- oder Boxspringbett', 'Schreibtisch, TV und Radio', 'Teils mit Balkon zum Hof oder zur Straße', 'Nichtraucherzimmer mit Rauchmelder', 'Kostenloses WLAN im ganzen Haus', 'Kostenloser Parkplatz am Haus'],
        alts: [
          'Classic-Zimmer mit Holzbett, Schreibtisch und beleuchtetem Kopfteil',
          'Classic-Zimmer unter dem Dach mit Doppelbett und rotem Sofa',
          'Classic-Zimmer mit zwei zusammengestellten Betten und Wandbild über dem Kopfteil',
          'Bad im Classic-Zimmer mit Dusche, Waschbecken und Margeriten-Motiv'
        ]
      }
    },
    {
      id: 'comfort', fits: [1, 6], busy: 2,
      imgs: ['comfort-1', 'comfort-2', 'comfort-3', 'comfort-4'],
      de: {
        name: 'Comfort-Zimmer', cap: '1 bis 6 Personen · im neuen Hoteltrakt',
        short: 'Mindestens 30 m² im Holztrakt – mit Balkon, Fußbodenheizung und Blick in den Park.',
        text: 'Die Comfort-Zimmer liegen im neuen Hoteltrakt aus Holz. Alle sind mindestens 30 m² groß, haben Balkon mit Park-, Hof- oder Terrassenblick, Flachbild-TV, Sofa und Fußbodenheizung. Ein Teil der Zimmer ist behindertengerecht.',
        equip: ['Frühstück vom Buffet inbegriffen', 'Mindestens 30 m²', 'Balkon mit Park- oder Terrassenblick', 'Flachbild-TV, Sofa und Leseleuchte', 'Fußbodenheizung und Zentralheizung', 'Kostenfreie Pflegeprodukte', 'Teilweise behindertengerecht', 'Kostenloses WLAN im ganzen Haus'],
        alts: [
          'Comfort-Zimmer im Holztrakt mit Doppelbett und Fensterbank',
          'Comfort-Zimmer mit grüner Wand, Schreibtisch und Sitzbereich',
          'Comfort-Zimmer mit Doppelbett, heller Holzwand und Wandleuchten',
          'Bad im Hoteltrakt mit rundem Aufsatzwaschbecken und ovalem Spiegel'
        ]
      }
    },
    {
      id: 'familie', fits: [3, 4], busy: 2,
      imgs: ['familie-1', 'familie-2', 'familie-3', 'familie-4'],
      de: {
        name: 'Familienzimmer', cap: '3 oder 4 Personen',
        short: 'Mehrere 3- und 4-Bett-Zimmer – Platz für Familien mit Kindern.',
        text: 'Für Familien mit Kindern haben wir mehrere 3- und 4-Bett-Zimmer: geräumig geschnitten, mit Schlafsofa oder Etagenbett, Bad oder Dusche/WC. Der Spielplatz im Park liegt gleich hinterm Haus.',
        equip: ['Frühstück vom Buffet inbegriffen', '3 oder 4 Betten', 'Schlafsofa oder Etagenbett', 'Bad oder Dusche/WC', 'Spielplatz und Park am Haus', 'Kostenloses WLAN im ganzen Haus', 'Kostenloser Parkplatz am Haus'],
        alts: [
          'Familienzimmer unter dem Dach mit Doppelbett, Sofa und Tisch',
          'Familienzimmer mit Doppelbett, Schlafsofa und hölzernem Kopfteil',
          'Etagenbett in einer Holznische des Familienzimmers',
          'Bad im Familienzimmer mit Dusche und grünem Duschvorhang'
        ]
      }
    }
  ];

  var UI = {
    de: {
      person1: 'Person', personN: 'Personen', night1: 'Nacht', nightN: 'Nächte',
      'bw.in': 'Anreise', 'bw.out': 'Abreise', 'bw.guests': 'Gäste', 'bw.pick': 'Datum wählen', 'bw.btn': 'Zimmer suchen',
      'room.details': 'Details und Fotos', 'room.book': 'Anfragen', 'room.bookThis': 'Dieses Zimmer anfragen',
      'room.onreq': 'auf Anfrage', 'room.onreqLabel': 'Übernachtung mit Frühstück',
      'room.night': 'Preis je nach Termin und Personenzahl – das Haus bestätigt Ihre Anfrage.',
      'room.photo': 'Foto', 'room.equip': 'Ausstattung', 'room.prices': 'Preis',
      'room.priceNote': 'Das Haus nennt Ihnen den Preis für Ihren Termin – die Anfrage ist unverbindlich.',
      'gal.prev': 'Vorheriges Foto', 'gal.next': 'Nächstes Foto',
      'cal.prev': 'Vorheriger Monat', 'cal.next': 'Nächster Monat', 'cal.hintIn': 'Bitte Anreisetag wählen.',
      'cal.hintOut': 'Jetzt den Abreisetag wählen.', 'cal.reset': 'Zurücksetzen',
      'cal.free': 'frei', 'cal.busy': 'belegt', 'cal.sel': 'Ihre Auswahl',
      'bk.guests': 'Gäste', 'bk.persons': 'Personen', 'bk.less': 'weniger', 'bk.more': 'mehr',
      'bk.rooms': 'Zimmer', 'bk.pickDates': 'Wählen Sie An- und Abreise – dann sehen Sie, was frei ist.',
      'bk.small': 'Passt nicht zur Personenzahl', 'bk.busy': 'An diesen Daten belegt',
      'bk.avail': 'Verfügbar', 'bk.onreq': 'Preis auf Anfrage', 'bk.select': 'Auswählen',
      'bk.none': 'Für diese Daten ist online nichts frei. Rufen Sie uns an: +49 8031 86667.',
      'bk.fine': 'Unverbindliche Anfrage: Preis und Verfügbarkeit bestätigt Ihnen das Haus. Frühstück ist inbegriffen.',
      'bk.summary': 'Ihre Anfrage', 'bk.room': 'Zimmer', 'bk.stay': 'Aufenthalt',
      'bk.price': 'Preis', 'bk.back': '← Zurück zur Auswahl',
      'f.name': 'Vor- und Nachname', 'f.email': 'E-Mail', 'f.phone': 'Telefon', 'f.msg': 'Wünsche (optional)',
      'f.consent': 'Ich habe die <a href="datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a> gelesen und bin einverstanden.',
      'f.submit': 'Unverbindlich anfragen',
      'e.name': 'Bitte Vor- und Nachnamen angeben.', 'e.email': 'Bitte eine gültige E-Mail-Adresse angeben.',
      'e.phone': 'Bitte eine Telefonnummer angeben.', 'e.consent': 'Bitte stimmen Sie der Datenschutzerklärung zu.',
      'ok.title': 'Danke, {name}!', 'ok.text': 'Ihre Zimmeranfrage ist eingegangen. Die Antwort senden wir an {email}.',
      'ok.no': 'Anfragenummer',
      'ok.demo': 'Das ist eine Vorschau: Es wurde nichts angefragt und nichts gesendet. So würde die Bestätigung für Ihre Gäste aussehen.',
      'ok.close': 'Schließen',
      'map.link': 'Größere Karte auf OpenStreetMap',
      't.date': 'Datum', 't.datePick': 'Tag wählen', 't.time': 'Uhrzeit', 't.persons': 'Personen', 't.name': 'Name', 't.phone': 'Telefon',
      't.msg': 'Anlass oder Wunsch (optional)',
      't.saeli': 'Für eine Feier oder Gruppe (Stüberl oder Saal gewünscht)',
      't.submit': 'Tisch anfragen', 't.note': 'Wir bestätigen Ihre Reservierung telefonisch.',
      'te.date': 'Bitte ein Datum wählen.', 'te.past': 'Das Datum liegt in der Vergangenheit.',
      'te.name': 'Bitte Ihren Namen angeben.', 'te.phone': 'Bitte eine Telefonnummer für den Rückruf angeben.',
      'tok.title': 'Danke, {name}!', 'tok.text': 'Ihre Tischanfrage für {persons} am {date} um {time} Uhr ist eingegangen. Wir bestätigen telefonisch.',
      'tok.demo': 'Das ist eine Vorschau: Es wurde nichts gesendet und kein Tisch reserviert.'
    }
  };

  window.HOEHENSTEIGER = { ROOMS: ROOMS, UI: UI, T: {}, META: {} };
})();
