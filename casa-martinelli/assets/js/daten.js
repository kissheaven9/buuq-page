/* Boutique-Hotel Casa Martinelli — Daten der Beta-Vorschau.
   Alle Preise und Angaben stammen aus den Preislisten und Seiten des Hauses
   (casa-martinelli.ch, Stand 1. Dezember 2026). Siehe _unterlagen/FAKTEN.md. */
window.MARTINELLI = (function () {
  'use strict';

  /* Saisonstufen: 0 = Maerz/November, 1 = April–Juni, September, Oktober, 2 = Juli/August.
     Monatsindex 0..11; ausserhalb der Saison ist das Haus geschlossen. */
  var SAISON = [null, null, 0, 1, 1, 1, 2, 2, 1, 1, 0, null];

  var ZIMMER = [
    {
      id: 'dz',
      name: 'Doppelzimmer im Neubau',
      jahr: '2011 · Sichtbeton · Luigi Snozzi',
      anzahl: 8,
      basis: 2,
      max: 3,
      ab: 200,
      /* [1 Nacht, 2–4 Naechte, ab 5 Naechten] je Saisonstufe */
      preis: [[240, 220, 200], [260, 240, 220], [280, 260, 240]],
      wochenende: 10,
      allein: -10,
      zusatz: 65,
      kurz: '8 Zimmer, Doppelbett 180 cm (trennbar in 2 × 90 cm), Glasschiebetür nach Süden.',
      fakt: '2 Personen · Zustellbett möglich · Bad mit Dusche/WC',
      text: 'Alle Doppelzimmer liegen im Neubau von Luigi Snozzi. Sie sind aus natürlichen Materialien ' +
        'gebaut, funktional und mit Schweizer Qualität eingerichtet. Die raumhohe Glasschiebetür geht nach ' +
        'Süden ins Grüne und zum Fluss Salto hin — im Erdgeschoss in den Garten, im Obergeschoss auf die ' +
        'Laube. Das Doppelbett misst 180 cm und lässt sich in zwei Einzelbetten zu je 90 cm trennen. ' +
        'Absolute Ruhe ist garantiert.',
      bilder: ['zi-dz-900', 'zi-dz-2-900'],
      alts: [
        'Doppelzimmer im Neubau: Bett, Holzboden, weit geöffnete Glasschiebetür mit Tisch und Stühlen im Garten davor',
        'Der Betonbau von aussen: offene Glasschiebetür eines Zimmers, Liegestuhl und Blumen auf der Wiese davor'
      ],
      ausstattung: ['Bad mit Dusche und WC', 'Bodenheizung', 'Kleiner TV', 'Kühlschrank',
        'Freies WLAN', 'Glasschiebetür nach Süden', 'Zustellbett oder Babybett auf Anfrage']
    },
    {
      id: 'ez',
      name: 'Einzelzimmer im Altbau',
      jahr: '1687 · Stein · sanft restauriert',
      anzahl: 2,
      basis: 1,
      max: 2,
      ab: 100,
      preis: [[120, 110, 100], [130, 120, 110], [140, 130, 120]],
      wochenende: 5,
      allein: 0,
      zusatz: 55,
      kurz: '2 Zimmer im historischen Gebäude, Bett 120 cm, auf Wunsch mit Durchgangstüre verbunden.',
      fakt: '1 Person · zweite Person möglich · Bad mit Dusche/WC',
      text: 'Die beiden Einzelzimmer liegen im historischen Gebäude von 1687. Sie wurden sanft restauriert, ' +
        'um je ein eigenes Bad mit Dusche und WC ergänzt und mit Schweizer Qualität eingerichtet. Geheizt ' +
        'wird im Schlafzimmer mit Radiatoren, im Bad mit einem Infrarotspiegel. Die Betten sind 120 cm ' +
        'breit. Die beiden Zimmer lassen sich auf Wunsch mit einer Durchgangstüre verbinden — praktisch für ' +
        'zwei, die getrennt schlafen und zusammen reisen.',
      bilder: ['zi-ez-900', 'zi-ez-2-900'],
      alts: [
        'Einzelzimmer im Altbau: Bett mit schmiedeeisernem Kopfteil, Holzbalkendecke, Spiegel und Kleiderhaken',
        'Zweites Einzelzimmer mit schmiedeeisernem Bett unter einer dunklen Holzbalkendecke'
      ],
      ausstattung: ['Bad mit Dusche und WC', 'Radiatoren, Infrarotspiegel im Bad', 'Kleiner TV',
        'Kühlschrank', 'Freies WLAN', 'Bett 120 cm breit', 'Durchgangstüre zum zweiten Einzelzimmer']
    },
    {
      id: 'app',
      name: 'Apartment im Altbau',
      jahr: '1687 · Stein · zwei Zimmer',
      anzahl: 1,
      basis: 5,
      max: 5,
      ab: 350,
      preis: [[350, 350, 350], [350, 350, 350], [350, 350, 350]],
      wochenende: 0,
      allein: 0,
      zusatz: 0,
      minNaechte: 3,
      ohneFruehstueck: true,
      kurz: 'Zwei Zimmer, kleine Küche und eine Sitzecke auf der durchgehenden Veranda.',
      fakt: '1–5 Personen · Mindestaufenthalt 3 Nächte · ohne Frühstück',
      text: 'Im historischen Gebäude vermietet das Haus ein einfaches Zwei-Zimmer-Apartment: ein Schlafzimmer ' +
        'mit kleinem Badezimmer (Dusche/WC), ein Wohn- und Esszimmer mit Ausziehsofa und kleiner Küche, dazu ' +
        'eine Sitzecke auf der durchgehenden Veranda. Sie entscheiden selbst, ob Sie im Hotel frühstücken ' +
        'oder sich selbst versorgen. Ideal für ein Paar, eine kleine Familie oder eine Einzelperson, die das ' +
        'Vallemaggia etwas länger erkunden möchte. Hunde sind im Apartment nicht erlaubt.',
      bilder: ['zi-app-640', 'zi-app-2-404'],
      alts: [
        'Sitzecke im Apartment: Sofa, zwei alte Stühle und ein Tischchen vor dem Verandafenster, Holzboden',
        'Wohn- und Schlafbereich des Apartments mit Holzbalkendecke, Bett und Esstisch'
      ],
      ausstattung: ['Schlafzimmer mit Bad (Dusche/WC)', 'Wohn- und Esszimmer mit Ausziehsofa',
        'Kleine Küche', 'Sitzecke auf der Veranda', 'Freies WLAN',
        'Frühstücksbuffet auf Wunsch: CHF 20 pro Person', 'Keine Hunde']
    }
  ];

  var SAISONSTART = [2, 20];  /* 20. Maerz  */
  var SAISONENDE = [10, 2];   /* 2. November */

  return { ZIMMER: ZIMMER, SAISON: SAISON, SAISONSTART: SAISONSTART, SAISONENDE: SAISONENDE };
})();
