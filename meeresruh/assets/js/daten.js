/* Hotel Meeresruh Garni, Cuxhaven-Duhnen — Daten der Vorschau.
   Alle Preise und Ausstattungsangaben stammen aus der Preisliste auf hotel-meeresruh.de/buchungsanfrage/
   (Stand 30. November 2026). Es sind „ab“-Preise pro Nacht inkl. Frühstücksbuffet, MwSt., Bettensteuer und
   Service, zzgl. Gästebeitrag der Stadt Cuxhaven. Die Zeiträume von Neben- und Hauptsaison nennt das Haus
   auf seiner Website nicht — deshalb zeigt die Vorschau beide Werte als Spanne und sagt das auch. */
window.MEERESRUH = {
  ROOMS: [
    {
      id: 'ez', name: 'Einzelzimmer', cap: '1 Person · Dusche/WC',
      ns: 65, hs: 75, adults: 1, busy: 2,
      text: 'Ruhiges Einzelzimmer mit Holzvertäfelung, Schreibplatz und eigenem Duschbad – für die Nacht zwischen zwei Etappen oder für eine Woche an der Küste.',
      imgs: ['zi-ez', 'zi-ez-b'],
      alts: ['Einzelzimmer mit weißer Bettwäsche, blauem Kissen und dunkler Holzvertäfelung',
             'Einzelzimmer mit Bett, gelbem Polstersessel und Leselampe an der Wand']
    },
    {
      id: 'ezb', name: 'Einzelzimmer mit Balkon', cap: '1 Person · Balkon · Dusche/WC',
      ns: 75, hs: 85, adults: 1, busy: 2,
      text: 'Einzelzimmer mit eigenem Balkon: morgens Kaffee aus dem Wasserkocher, dazu die Luft von der Nordsee. Schreibplatz und Flachbildfernseher gehören dazu.',
      imgs: ['zi-ezb', 'zi-ezb-b'],
      alts: ['Einzelzimmer mit Bett am Fenster, gelbem Sessel und Balkontür',
             'Dachterrasse des Hotels mit Tisch, Stühlen und Blick über die Dächer von Duhnen']
    },
    {
      id: 'dz', name: 'Doppelzimmer', cap: '2 Personen · Dusche/WC',
      ns: 105, hs: 115, adults: 2, busy: 3,
      text: 'Das klassische Zimmer im Haus: Doppelbett, zwei Sessel am Fenster, Schreibplatz. Gäste loben auf Booking.com vor allem die Sauberkeit und die Größe der Zimmer.',
      imgs: ['zi-dz', 'zi-dz-b'],
      alts: ['Doppelzimmer mit Doppelbett, zwei gelben Sesseln und Beistelltisch am Fenster',
             'Doppelbett mit blauem Überwurf, gegenüber Kommode und Flachbildfernseher']
    },
    {
      id: 'dzb', name: 'Doppelzimmer mit Balkon', cap: '2 Personen · Balkon · Dusche/WC',
      ns: 115, hs: 130, adults: 2, busy: 4,
      text: 'Doppelzimmer mit Balkon und Strandkörben – die Plätze, auf denen der Urlaub schon vor dem ersten Strandgang anfängt. Das größte Zimmer im Haus.',
      imgs: ['zi-dzb', 'zi-dzb-b'],
      alts: ['Doppelzimmer mit breitem Bett, gelben Sesseln und Fensterfront zum Balkon',
             'Offene Balkontür, dahinter zwei Strandkörbe und ein kleiner Tisch']
    },
    {
      id: 'dach', name: 'Dachzimmer', cap: '2 Personen · Dachschräge · Dusche/WC',
      ns: 95, hs: 105, adults: 2, busy: 3,
      text: 'Unter dem Dach, mit Schräge und Dachfenster: ruhig gelegen, mit Blick über Duhnen. In der Preisliste des Hauses heißt diese Kategorie „Doppelzimmer mit Dachschräge“.',
      imgs: ['zi-dach', 'zi-dach-b', 'blick-fenster'],
      alts: ['Dachzimmer mit Doppelbett unter der Schräge, Schreibplatz und gelbem Sessel',
             'Duschbad unter der Dachschräge mit Dachfenster, WC und Waschbecken',
             'Blick aus dem Dachfenster über die Bäume und Dächer von Duhnen auf die Nordsee']
    },
    {
      id: 'dachb', name: 'Dachzimmer mit Balkon', cap: '2 Personen · Dachschräge · Balkon',
      ns: 95, hs: 105, adults: 2, busy: 4,
      text: 'Dachzimmer mit eigenem Balkon – oben im Haus, mit Blick über Duhnen Richtung Deich. In der Preisliste: „Doppelzimmer mit Dachschräge und Balkon“.',
      imgs: ['zi-dachb', 'zi-dachb-b'],
      alts: ['Dachzimmer mit Doppelbett, gelbem Sessel und Balkontür mit Vorhang',
             'Dachzimmer mit Kleiderschrank aus dunklem Holz und offener Tür zum Balkon']
    }
  ],
  /* Preisliste des Hauses, vollständig (inkl. der Kategorie „Doppelzimmer Deluxe“, zu der es keine Fotos gibt) */
  PREISE: [
    ['Einzelzimmer', 65, 75], ['Einzelzimmer mit Balkon', 75, 85],
    ['Doppelzimmer', 105, 115], ['Doppelzimmer mit Balkon', 115, 130],
    ['Doppelzimmer Deluxe', 110, 125], ['Doppelzimmer mit Dachschräge', 95, 105],
    ['Doppelzimmer mit Dachschräge und Balkon', 95, 105]
  ],
  EQUIP: ['Dusche und WC', 'Kabel-TV', 'Direktwahltelefon', 'Radio',
          'Wasserkocher mit Kaffee- und Teezubehör', 'Kostenfreies WLAN', 'Safe', 'Haarfön'],
  UI: {
    'adult1': 'Person', 'adultN': 'Personen', 'night1': 'Nacht', 'nightN': 'Nächte',
    'cal.hintIn': 'Anreisetag wählen', 'cal.hintOut': 'Abreisetag wählen', 'cal.reset': 'zurücksetzen',
    'cal.prev': 'Voriger Monat', 'cal.next': 'Nächster Monat',
    'cal.free': 'frei', 'cal.busy': 'belegt', 'cal.sel': 'gewählt',
    'bk.guests': 'Gäste', 'bk.adults': 'Personen', 'bk.less': 'weniger', 'bk.more': 'mehr',
    'bk.guestsNote': 'Pro Zimmer übernachten höchstens zwei Personen; Zustellbetten und Kinderbetten gibt es nicht. Für Familien fragen Sie bitte zwei Zimmer an – schreiben Sie es ins Nachrichtenfeld.',
    'bk.rooms': 'Zimmer', 'bk.pickDates': 'Zeitraum im Kalender wählen', 'bk.select': 'Wählen',
    'bk.busy': 'im gewählten Zeitraum belegt', 'bk.small': 'für diese Personenzahl zu klein',
    'bk.none': 'In diesem Zeitraum ist kein Zimmer frei. Bitte andere Tage wählen oder direkt im Haus anrufen.',
    'bk.from': 'ab', 'bk.perNight': 'pro Nacht, inkl. Frühstück',
    'bk.fine': 'Preise pro Nacht inkl. Frühstücksbuffet, MwSt., Bettensteuer und Service, zzgl. Gästebeitrag der Stadt Cuxhaven. Die untere Zahl gilt in der Nebensaison, die obere in der Hauptsaison; die genauen Saisonzeiten nennt Ihnen das Haus mit der Antwort.',
    'bk.summary': 'Ihre Anfrage', 'bk.room': 'Zimmer', 'bk.stay': 'Zeitraum', 'bk.total': 'Summe',
    'bk.back': 'Zurück', 'bk.priceNote': 'Unverbindliche Schätzung auf Grundlage der veröffentlichten „ab“-Preise. Verbindlich ist die Bestätigung des Hauses.',
    'f.name': 'Vor- und Nachname', 'f.email': 'E-Mail', 'f.phone': 'Telefon', 'f.msg': 'Nachricht an das Haus',
    'f.consent': 'Ich bin einverstanden, dass meine Angaben zur Beantwortung der Anfrage verarbeitet werden.',
    'f.submit': 'Anfrage senden',
    'e.name': 'Bitte Vor- und Nachnamen angeben.', 'e.email': 'Bitte eine gültige E-Mail-Adresse angeben.',
    'e.phone': 'Bitte eine Telefonnummer angeben, unter der das Haus Sie erreicht.',
    'e.consent': 'Ohne Einwilligung können wir die Anfrage nicht bearbeiten.',
    'ok.title': 'Danke, {name} – Ihre Anfrage ist unterwegs.',
    'ok.text': 'Familie Brenning meldet sich bei Ihnen unter {email} mit einem Angebot. Bei Anreise nach 18 Uhr sagen Sie bitte vorher Bescheid – im Haus gibt es keinen Nachtportier.',
    'ok.no': 'Ihre Vorgangsnummer', 'ok.close': 'Fenster schließen',
    'ok.demo': 'Hinweis: Dies ist eine Beta-Vorschau. Es wurde nichts gebucht und nichts gesendet; alle Eingaben bleiben in Ihrem Browser.',
    'room.photo': 'Foto', 'room.equip': 'In jedem Zimmer', 'room.prices': 'Preis pro Nacht',
    'room.ns': 'Nebensaison', 'room.hs': 'Hauptsaison', 'room.bookThis': 'Dieses Zimmer anfragen',
    'gal.prev': 'Vorheriges Foto', 'gal.next': 'Nächstes Foto',
    'map.link': 'Auf OpenStreetMap öffnen'
  }
};
