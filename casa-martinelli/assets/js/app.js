/* Boutique-Hotel Casa Martinelli — Beta-Vorschau (BUUQ).
   Ohne Backend: Verfuegbarkeit und Anfrage werden im Browser simuliert.
   Preise rechnen nach der veroeffentlichten Preisliste des Hauses. */
(function () {
  'use strict';

  var D = window.MARTINELLI;
  var ZIMMER = D.ZIMMER;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Typografie: kurze Woerter nicht am Zeilenende haengen lassen ---------- */
  var TYPO_WORDS = 'der|die|das|den|dem|des|ein|eine|und|mit|von|vom|bis|für|auf|aus|bei|zum|zur|vor|als|wie|pro|ab|im|in';
  var TYPO_RE = new RegExp('(^|[\\s\\u00a0(„“"])([A-Za-zÄÖÜäöü]{1,2}|' + TYPO_WORDS +
    '|\\d[\\d.,–]*)[ \\t\\n]+(?=\\S)', 'gi');
  function typo(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA' || p === 'OPTION') return NodeFilter.FILTER_REJECT;
        return /\S\s+\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var n;
    while ((n = walker.nextNode())) {
      var s = n.nodeValue, prev, pass = 0;
      do { prev = s; s = s.replace(TYPO_RE, '$1$2\u00a0'); pass++; } while (s !== prev && pass < 1);
      if (s !== n.nodeValue) n.nodeValue = s;
    }
  }

  /* ---------- Datum ---------- */
  function ymd(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function parseYmd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function tagIdx(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function naechte(a, b) { return tagIdx(b) - tagIdx(a); }
  function fmtDatum(d, lang) {
    return new Intl.DateTimeFormat('de-CH', lang
      ? { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }
      : { weekday: 'short', day: '2-digit', month: '2-digit' }).format(d);
  }
  function fmtGeld(n) {
    return 'CHF\u00a0' + new Intl.NumberFormat('de-CH', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
  }
  function fmtGeld2(n) {
    return 'CHF\u00a0' + new Intl.NumberFormat('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  }
  var HEUTE = (function () { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();

  /* ---------- Saison ---------- */
  function inSaison(d) {
    var j = d.getFullYear();
    var von = new Date(j, D.SAISONSTART[0], D.SAISONSTART[1]);
    var bis = new Date(j, D.SAISONENDE[0], D.SAISONENDE[1]);
    return d >= von && d <= bis;
  }
  function stufe(d) { return D.SAISON[d.getMonth()]; }
  /* erster buchbarer Tag ab heute */
  var ERSTER = (function () {
    var d = addDays(HEUTE, 1);
    for (var i = 0; i < 500; i++) { if (inSaison(d)) return d; d = addDays(d, 1); }
    return d;
  })();

  /* ---------- Demo-Verfuegbarkeit (deterministisch) ---------- */
  function hash(n) { return ((n * 2654435761) >>> 0) >>> 8; }
  function hausVoll(d) { return inSaison(d) && hash(Math.floor(tagIdx(d) / 5) + 41) % 13 === 0; }
  function belegt(zimmer, d) {
    if (!inSaison(d)) return true;
    if (hausVoll(d)) return true;
    var i = ZIMMER.indexOf(zimmer);
    return hash(Math.floor((tagIdx(d) + i * 7) / 6) + i * 211) % 9 < (zimmer.anzahl > 1 ? 2 : 3);
  }
  function frei(zimmer, von, bis) {
    for (var d = von; d < bis; d = addDays(d, 1)) if (belegt(zimmer, d)) return false;
    return true;
  }
  function spanneGesperrt(von, bis) {
    for (var d = von; d < bis; d = addDays(d, 1)) if (!inSaison(d) || hausVoll(d)) return true;
    return false;
  }

  /* ---------- Zustand ---------- */
  var z = {
    von: null, bis: null, erwachsene: 2, kinder: [], wunsch: null, zimmer: null,
    schritt: 1, monat: new Date(ERSTER.getFullYear(), ERSTER.getMonth(), 1), formular: {}
  };

  function passt(r, erw, kin) { return erw >= 1 && erw + kin <= r.max; }
  function gaesteText() {
    var a = z.erwachsene + '\u00a0' + (z.erwachsene === 1 ? 'Erwachsener' : 'Erwachsene');
    var k = z.kinder.length;
    return k ? a + ', ' + k + '\u00a0' + (k === 1 ? 'Kind' : 'Kinder') : a;
  }
  function naechteText(n) { return n + '\u00a0' + (n === 1 ? 'Nacht' : 'Nächte'); }

  /* ---------- Preis nach der Preisliste des Hauses ---------- */
  function stufenIndex(n) { return n >= 5 ? 2 : (n >= 2 ? 1 : 0); }
  function zimmerPreis(r, von, bis) {
    var n = naechte(von, bis), idx = stufenIndex(n), summe = 0;
    for (var d = von; d < bis; d = addDays(d, 1)) {
      var s = stufe(d);
      if (s === null) s = 0;
      var p = r.preis[s][idx];
      var wt = d.getDay();
      if (r.wochenende && (wt === 5 || wt === 6)) p += r.wochenende;
      if (r.allein && z.erwachsene + z.kinder.length === 1) p += r.allein;
      summe += p;
    }
    return summe;
  }
  function zusatzPreis(r, von, bis) {
    var n = naechte(von, bis);
    var personen = z.erwachsene + z.kinder.length;
    var ueber = Math.max(0, personen - r.basis);
    if (!ueber || !r.zusatz) return { betrag: 0, text: '' };
    /* Kinder bis 4 Jahre: erste Nacht CHF 30, danach gratis */
    var kleine = z.kinder.filter(function (a) { return a <= 4; }).length;
    var betrag = 0, teile = [];
    var kleineGezaehlt = Math.min(kleine, ueber);
    if (kleineGezaehlt) {
      betrag += 30 * kleineGezaehlt;
      teile.push(kleineGezaehlt + '\u00a0Kind bis 4 Jahre, erste Nacht');
    }
    var grosse = ueber - kleineGezaehlt;
    if (grosse) {
      betrag += r.zusatz * grosse * n;
      teile.push(grosse + '\u00a0Person × ' + fmtGeld(r.zusatz) + ' × ' + naechteText(n));
    }
    return { betrag: betrag, text: teile.join(', ') };
  }
  function kurtaxe(von, bis) {
    var n = naechte(von, bis);
    var zahlende = z.erwachsene + z.kinder.filter(function (a) { return a >= 15; }).length;
    return { betrag: 3.4 * zahlende * n, personen: zahlende, naechte: n };
  }
  function gesamt(r, von, bis) {
    var a = zimmerPreis(r, von, bis), b = zusatzPreis(r, von, bis), c = kurtaxe(von, bis);
    return { zimmer: a, zusatz: b, taxe: c, summe: a + b.betrag + c.betrag };
  }

  /* ---------- Bilder ---------- */
  function bild(name, alt, cls, sofort) {
    return '<picture' + (cls ? ' class="' + cls + '"' : '') + '>' +
      '<source type="image/webp" srcset="assets/img/' + name + '.webp">' +
      '<img src="assets/img/' + name + '.jpg" alt="' + esc(alt) + '"' + (sofort ? '' : ' loading="lazy"') +
      '></picture>';
  }

  /* ---------- Zimmerkarten ---------- */
  function renderZimmer() {
    var box = $('#zimmerListe');
    if (!box) return;
    box.innerHTML = ZIMMER.map(function (r) {
      return '<article class="zi rv">' +
        '<button class="zi__bild" type="button" data-zimmer-auf="' + r.id + '" aria-label="' +
        esc(r.name + ': Details und Fotos') + '">' + bild(r.bilder[0], r.alts[0]) + '</button>' +
        '<div class="zi__in">' +
        '<p class="zi__jahr">' + esc(r.jahr) + '</p>' +
        '<h3>' + esc(r.name) + '</h3>' +
        '<p class="zi__fakt">' + esc(r.fakt) + '</p>' +
        '<p>' + esc(r.kurz) + '</p>' +
        '<p class="zi__preis">ab <b>' + fmtGeld(r.ab) + '</b> pro Nacht' +
        (r.ohneFruehstueck ? ' · ohne Frühstück' : ' · mit Frühstücksbuffet') + '</p>' +
        '<div class="zi__akt">' +
        '<button class="link" type="button" data-zimmer-auf="' + r.id + '">Details &amp; Fotos</button>' +
        '<button class="btn btn--primaer btn--klein" type="button" data-anfrage data-zimmer="' + r.id + '">Anfragen</button>' +
        '</div></div></article>';
    }).join('');
    typo(box);
  }

  /* ---------- Anfrageleiste ---------- */
  function renderLeiste() {
    var html =
      '<button class="al__feld" type="button" data-anfrage><span class="al__label">Anreise</span>' +
      '<span class="al__wert' + (z.von ? '' : ' ist-leer') + '">' +
      (z.von ? fmtDatum(z.von, true) : 'Datum wählen') + '</span></button>' +
      '<button class="al__feld" type="button" data-anfrage><span class="al__label">Abreise</span>' +
      '<span class="al__wert' + (z.bis ? '' : ' ist-leer') + '">' +
      (z.bis ? fmtDatum(z.bis, true) : 'Datum wählen') + '</span></button>' +
      '<button class="al__feld" type="button" data-anfrage><span class="al__label">Gäste</span>' +
      '<span class="al__wert">' + gaesteText() + '</span></button>' +
      '<button class="btn btn--primaer" type="button" data-anfrage>Anfragen</button>';
    $$('[data-leiste]').forEach(function (el) { el.innerHTML = html; });
  }

  /* ---------- Modale ---------- */
  var letzterFokus = null;
  function modalAuf(m) {
    $$('.modal').forEach(function (x) { if (x !== m) x.hidden = true; });
    if (!document.body.classList.contains('is-locked')) letzterFokus = document.activeElement;
    m.hidden = false;
    document.body.classList.add('is-locked');
    var dlg = $('.modal__dialog', m);
    dlg.scrollTop = 0;
    dlg.focus();
  }
  function modaleZu() {
    $$('.modal').forEach(function (x) { x.hidden = true; });
    document.body.classList.remove('is-locked');
    zimmerOffen = null;
    if (letzterFokus && letzterFokus !== document.body && letzterFokus.focus) letzterFokus.focus();
  }
  function fokusFalle(e) {
    var m = $$('.modal').filter(function (x) { return !x.hidden; })[0];
    if (!m || e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled]), input, select, textarea', m).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!f.length) return;
    var erste = f[0], letzte = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === erste || document.activeElement === $('.modal__dialog', m))) {
      e.preventDefault(); letzte.focus();
    } else if (!e.shiftKey && document.activeElement === letzte) {
      e.preventDefault(); erste.focus();
    }
  }

  /* ---------- Zimmerdetails ---------- */
  var zimmerOffen = null, galIdx = 0;
  function zimmerAuf(id) {
    zimmerOffen = ZIMMER.filter(function (r) { return r.id === id; })[0];
    galIdx = 0;
    renderZimmerModal();
    modalAuf($('#zimmerModal'));
  }
  function renderZimmerModal() {
    var r = zimmerOffen;
    var thumbs = r.bilder.map(function (n, i) {
      return '<button type="button" class="gal__thumb' + (i === galIdx ? ' ist-aktiv' : '') + '" data-gal="' + i +
        '" aria-label="Foto ' + (i + 1) + '">' + bild(n, '') + '</button>';
    }).join('');
    $('#zimmerKoerper').innerHTML =
      '<div class="zd"><div class="gal"><div class="gal__haupt">' + bild(r.bilder[galIdx], r.alts[galIdx], '', true) +
      '<button type="button" class="gal__nav gal__nav--vor" data-gal-schritt="-1" aria-label="Vorheriges Foto">' +
      '<svg class="ico" aria-hidden="true"><use href="#i-left"/></svg></button>' +
      '<button type="button" class="gal__nav gal__nav--zur" data-gal-schritt="1" aria-label="Nächstes Foto">' +
      '<svg class="ico" aria-hidden="true"><use href="#i-right"/></svg></button>' +
      '<span class="gal__zahl">' + (galIdx + 1) + ' / ' + r.bilder.length + '</span></div>' +
      '<div class="gal__thumbs">' + thumbs + '</div></div>' +
      '<div class="zd__info"><h2 class="modal__titel" id="zimmerTitel">' + esc(r.name) + '</h2>' +
      '<p class="zd__sub">' + esc(r.jahr) + ' · ' + esc(r.fakt) + '</p>' +
      '<p>' + esc(r.text) + '</p>' +
      '<h3>Ausstattung</h3><ul class="liste">' + r.ausstattung.map(function (e) {
        return '<li><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg><span>' + esc(e) + '</span></li>';
      }).join('') + '</ul>' +
      '<p class="zi__preis">ab <b>' + fmtGeld(r.ab) + '</b> pro Zimmer und Nacht' +
      (r.ohneFruehstueck ? ' · ohne Frühstück' : ' · inklusive Frühstücksbuffet') + '</p>' +
      '<p class="klein">Ohne Kurtaxe von CHF 3.40 pro Person und Nacht. Bei Barzahlung in Franken oder ' +
      'Vorauszahlung gewährt das Haus 2,5 % Rabatt.</p>' +
      '<button class="btn btn--primaer" type="button" data-anfrage data-zimmer="' + r.id + '">Dieses Zimmer anfragen</button>' +
      '</div></div>';
    typo($('#zimmerKoerper'));
  }
  function galSchritt(n) {
    if (!zimmerOffen) return;
    galIdx = (galIdx + n + zimmerOffen.bilder.length) % zimmerOffen.bilder.length;
    renderZimmerModal();
  }

  /* ---------- Anfrage ---------- */
  function anfrageAuf(wunschId) {
    z.wunsch = wunschId || null;
    zimmerOffen = null;
    z.schritt = 1;
    z.zimmer = null;
    renderAnfrage();
    modalAuf($('#anfrageModal'));
  }

  function renderAnfrage() {
    $$('#anfrageSchritte li').forEach(function (li, i) {
      li.classList.toggle('ist-aktiv', i + 1 === z.schritt);
      li.classList.toggle('ist-fertig', i + 1 < z.schritt);
      if (i + 1 === z.schritt) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    var k = $('#anfrageKoerper');
    if (z.schritt === 1) {
      k.innerHTML = '<div class="bk"><div><div class="kal" id="kal"></div><div class="gaeste" id="gaeste"></div></div>' +
        '<div id="bkZimmer"></div></div>';
      renderKal(); renderGaeste(); renderZimmerliste();
    } else if (z.schritt === 2) {
      k.innerHTML = schritt2();
    } else {
      k.innerHTML = schritt3();
    }
    typo(k);
  }

  function renderKal() {
    var m = z.monat, j = m.getFullYear(), mo = m.getMonth();
    var titel = new Intl.DateTimeFormat('de-CH', { month: 'long', year: 'numeric' }).format(m);
    var minMonat = new Date(ERSTER.getFullYear(), ERSTER.getMonth(), 1);
    var maxMonat = new Date(ERSTER.getFullYear(), ERSTER.getMonth() + 14, 1);
    var wt = [], i;
    for (i = 0; i < 7; i++) {
      wt.push('<span>' + new Intl.DateTimeFormat('de-CH', { weekday: 'short' })
        .format(new Date(2024, 0, 1 + i)).slice(0, 2) + '</span>');
    }
    var vorlauf = (new Date(j, mo, 1).getDay() + 6) % 7;
    var tage = new Date(j, mo + 1, 0).getDate();
    var zellen = '';
    for (i = 0; i < vorlauf; i++) zellen += '<span></span>';
    for (var t = 1; t <= tage; t++) {
      var datum = new Date(j, mo, t), cls = 'kal__tag', aus = false;
      if (datum <= HEUTE || !inSaison(datum)) { aus = true; }
      else if (hausVoll(datum)) {
        var alsEnde = z.von && !z.bis && datum > z.von && !spanneGesperrt(z.von, datum);
        if (!alsEnde) aus = true;
      }
      if (z.von && +datum === +z.von) cls += ' ist-start';
      if (z.bis && +datum === +z.bis) cls += ' ist-ende';
      if (z.von && z.bis && datum > z.von && datum < z.bis) cls += ' ist-drin';
      if (+datum === +HEUTE) cls += ' ist-heute';
      zellen += '<button type="button" class="' + cls + '" data-tag="' + ymd(datum) + '"' +
        (aus ? ' disabled' : '') + ' aria-label="' + fmtDatum(datum, true) + '">' + t + '</button>';
    }
    var hinweis = !z.von ? 'Anreise wählen'
      : (!z.bis ? 'Abreise wählen'
        : fmtDatum(z.von) + ' – ' + fmtDatum(z.bis, true) + ' · ' + naechteText(naechte(z.von, z.bis)));
    $('#kal').innerHTML =
      '<div class="kal__kopf">' +
      '<button type="button" class="kal__nav" data-kal="-1" aria-label="Vorheriger Monat"' +
      (m <= minMonat ? ' disabled' : '') + '><svg class="ico" aria-hidden="true"><use href="#i-left"/></svg></button>' +
      '<p class="kal__titel" aria-live="polite">' + titel + '</p>' +
      '<button type="button" class="kal__nav" data-kal="1" aria-label="Nächster Monat"' +
      (m >= maxMonat ? ' disabled' : '') + '><svg class="ico" aria-hidden="true"><use href="#i-right"/></svg></button>' +
      '</div><div class="kal__wt">' + wt.join('') + '</div><div class="kal__gitter">' + zellen + '</div>' +
      '<p class="kal__hinweis" aria-live="polite"><span>' + hinweis + '</span>' +
      (z.von ? ' <button type="button" class="link" data-kal-reset>zurücksetzen</button>' : '') + '</p>' +
      '<ul class="kal__legende"><li class="lg-frei">frei</li><li class="lg-belegt">belegt oder ausserhalb der Saison</li>' +
      '<li class="lg-gewaehlt">gewählt</li></ul>';
  }

  function tagWaehlen(s) {
    var d = parseYmd(s);
    if (!z.von || z.bis || d <= z.von || spanneGesperrt(z.von, d)) {
      if (hausVoll(d) || !inSaison(d)) return;
      z.von = d; z.bis = null;
    } else {
      z.bis = d;
    }
    renderKal(); renderZimmerliste(); renderLeiste();
    typo($('#anfrageKoerper'));
    var el = $('[data-tag="' + s + '"]', $('#anfrageKoerper'));
    if (el && !el.disabled) el.focus();
  }

  function stepper(key, wert, min, max, label) {
    return '<div class="stepper"><span class="stepper__label">' + label + '</span>' +
      '<span class="stepper__ctl"><button type="button" data-stepper="' + key + '" data-d="-1" aria-label="' +
      label + ': weniger"' + (wert <= min ? ' disabled' : '') + '>−</button><output>' + wert + '</output>' +
      '<button type="button" data-stepper="' + key + '" data-d="1" aria-label="' + label + ': mehr"' +
      (wert >= max ? ' disabled' : '') + '>+</button></span></div>';
  }
  function renderGaeste() {
    var alter = z.kinder.map(function (a, i) {
      var opts = '';
      for (var x = 0; x <= 16; x++) opts += '<option value="' + x + '"' + (x === a ? ' selected' : '') + '>' + x + '</option>';
      return '<label class="alter"><span>Alter Kind ' + (i + 1) + '</span><select data-alter="' + i + '">' + opts + '</select></label>';
    }).join('');
    $('#gaeste').innerHTML = '<h3 class="bk__h">Gäste</h3>' +
      stepper('erwachsene', z.erwachsene, 1, 5, 'Erwachsene') +
      stepper('kinder', z.kinder.length, 0, 3, 'Kinder') +
      (alter ? '<div class="alter-liste">' + alter + '</div>' : '');
  }

  function renderZimmerliste() {
    var box = $('#bkZimmer');
    if (!box) return;
    var bereit = z.von && z.bis;
    var n = bereit ? naechte(z.von, z.bis) : 0;
    var liste = ZIMMER.slice().sort(function (a, b) { return (b.id === z.wunsch) - (a.id === z.wunsch); });
    var etwasFrei = false;
    var zeilen = liste.map(function (r) {
      var ok = passt(r, z.erwachsene, z.kinder.length);
      var zuKurz = bereit && r.minNaechte && n < r.minNaechte;
      var istFrei = bereit && ok && !zuKurz && frei(r, z.von, z.bis);
      if (istFrei) etwasFrei = true;
      var rechts;
      if (!ok) rechts = '<p class="zl__zustand">zu klein für ' + esc(gaesteText()) + '</p>';
      else if (!bereit) rechts = '<p class="zl__preis"><b>' + fmtGeld(r.ab) + '</b>ab · pro Nacht</p>';
      else if (zuKurz) rechts = '<p class="zl__zustand">Mindestaufenthalt ' + r.minNaechte + '\u00a0Nächte</p>';
      else if (!istFrei) rechts = '<p class="zl__zustand">in diesem Zeitraum belegt</p>';
      else rechts = '<p class="zl__preis"><b>' + fmtGeld2(gesamt(r, z.von, z.bis).summe) + '</b>Gesamt · ' +
        naechteText(n) + '</p><button class="btn btn--primaer btn--klein" type="button" data-waehlen="' + r.id + '">Wählen</button>';
      return '<li class="zl-zeile' + ((bereit && !istFrei) || !ok ? ' ist-aus' : '') + '">' +
        bild(r.bilder[0], '') +
        '<div class="zl__info"><h4>' + esc(r.name) + '</h4><p>' + esc(r.fakt) + '</p></div>' +
        '<div class="zl__rechts">' + rechts + '</div></li>';
    }).join('');
    var sub = bereit
      ? fmtDatum(z.von) + ' – ' + fmtDatum(z.bis, true) + ' · ' + naechteText(n) + ' · ' + gaesteText()
      : 'Bitte zuerst Anreise und Abreise wählen';
    box.innerHTML = '<h3 class="bk__h">Zimmer</h3><p class="bk__sub">' + sub + '</p>' +
      '<ul class="zl">' + zeilen + '</ul>' +
      (bereit && !etwasFrei ? '<p class="bk__keine" role="status">Für diesen Zeitraum ist nichts frei. ' +
        'Verschieben Sie die Daten um ein paar Tage oder rufen Sie an: +41 91 760 90 51.</p>' : '') +
      '<p class="bk__fein">Preise pro Zimmer und Nacht nach der Preisliste des Hauses, Doppel- und Einzelzimmer ' +
      'inklusive Frühstücksbuffet. Kurtaxe CHF 3.40 pro Person und Nacht ist in der Gesamtsumme enthalten, ' +
      'Kinder bis 14 Jahre zahlen keine. Verfügbarkeit in dieser Vorschau simuliert.</p>';
  }

  function zusammenfassung() {
    var r = z.zimmer, n = naechte(z.von, z.bis), g = gesamt(r, z.von, z.bis);
    return '<aside class="zus"><h3 class="bk__h">Ihre Anfrage</h3>' +
      bild(r.bilder[0], '') +
      '<dl><div><dt>Zimmer</dt><dd>' + esc(r.name) + '</dd></div>' +
      '<div><dt>Zeitraum</dt><dd>' + fmtDatum(z.von) + ' – ' + fmtDatum(z.bis, true) + '</dd></div>' +
      '<div><dt>Nächte</dt><dd>' + naechteText(n) + '</dd></div>' +
      '<div><dt>Gäste</dt><dd>' + esc(gaesteText()) + '</dd></div>' +
      '<div><dt>Zimmer, ' + naechteText(n) + '</dt><dd>' + fmtGeld(g.zimmer) + '</dd></div>' +
      (g.zusatz.betrag ? '<div><dt>Zusatzperson<br><span class="klein">' + esc(g.zusatz.text) + '</span></dt><dd>' +
        fmtGeld(g.zusatz.betrag) + '</dd></div>' : '') +
      '<div><dt>Kurtaxe<br><span class="klein">' + g.taxe.personen + '\u00a0× CHF 3.40 × ' + naechteText(g.taxe.naechte) +
      '</span></dt><dd>' + fmtGeld2(g.taxe.betrag) + '</dd></div>' +
      '<div class="zus__summe"><dt>Gesamt</dt><dd>' + fmtGeld2(g.summe) + '</dd></div></dl>' +
      '<p class="bk__fein">' + (r.ohneFruehstueck ? 'Ohne Frühstück; das Buffet kostet CHF 20 pro Person und Tag.'
        : 'Frühstücksbuffet inbegriffen.') + ' Mehrwertsteuer und Tassa Promomento sind im Zimmerpreis enthalten. ' +
      'Bei Barzahlung in Franken oder Vorauszahlung gewährt das Haus 2,5 % Rabatt auf den Zimmerpreis.</p></aside>';
  }

  function feld(name, typ, label, auto, pflicht) {
    var v = z.formular[name] || '';
    var tag = typ === 'textarea'
      ? '<textarea id="f-' + name + '" name="' + name + '" rows="3">' + esc(v) + '</textarea>'
      : '<input id="f-' + name + '" name="' + name + '" type="' + typ + '" value="' + esc(v) +
        '" autocomplete="' + auto + '"' + (pflicht ? ' required aria-describedby="e-' + name + '"' : '') + '>';
    return '<div class="feld"><label for="f-' + name + '">' + label + (pflicht ? ' *' : '') + '</label>' + tag +
      (pflicht ? '<p class="feld__fehler" id="e-' + name + '" hidden></p>' : '') + '</div>';
  }
  function schritt2() {
    return '<div class="bk"><form class="form" id="anfrageForm" novalidate>' +
      feld('name', 'text', 'Vor- und Nachname', 'name', true) +
      feld('email', 'email', 'E-Mail', 'email', true) +
      feld('telefon', 'tel', 'Telefon', 'tel', true) +
      feld('text', 'textarea', 'Ihre Nachricht (Ankunftszeit, Hund, Zustellbett …)', 'off', false) +
      '<div class="feld feld--check"><input id="f-einwilligung" name="einwilligung" type="checkbox" aria-describedby="e-einwilligung">' +
      '<label for="f-einwilligung">Ich bin einverstanden, dass meine Angaben zur Beantwortung der Anfrage ' +
      'verwendet werden.</label><p class="feld__fehler" id="e-einwilligung" hidden></p></div>' +
      '<div class="form__akt"><button class="link" type="button" data-zurueck>Zurück</button>' +
      '<button class="btn btn--primaer" type="submit">Anfrage senden</button></div></form>' +
      zusammenfassung() + '</div>';
  }
  function schritt3() {
    var nr = 'CM-' + ymd(z.von).replace(/-/g, '').slice(2) + '-' + (1000 + hash(tagIdx(z.von) + z.erwachsene) % 9000);
    return '<div class="ok"><span class="ok__ico"><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg></span>' +
      '<h3 class="ok__titel">Danke, ' + esc(z.formular.name.split(' ')[0]) + '!</h3>' +
      '<p>Wir haben Ihre Anfrage notiert und melden uns an ' + esc(z.formular.email) + '.</p>' +
      '<p class="ok__nr">Vorgangsnummer: <b>' + nr + '</b></p>' + zusammenfassung() +
      '<p class="ok__demo">Dies ist eine Beta-Vorschau von BUUQ. Es wurde nichts gebucht, nichts bezahlt und ' +
      'keine Nachricht verschickt. Auf der fertigen Website ginge diese Anfrage direkt an das Haus.</p>' +
      '<button class="btn btn--primaer" type="button" data-zu>Schliessen</button></div>';
  }

  function pruefen(form) {
    var ok = true, erstes = null;
    function check(name, gueltig, text) {
      var el = form.elements[name], err = $('#e-' + name, form);
      err.hidden = gueltig;
      err.textContent = gueltig ? '' : text;
      el.setAttribute('aria-invalid', gueltig ? 'false' : 'true');
      if (!gueltig) { ok = false; if (!erstes) erstes = el; }
    }
    var v = form.elements;
    check('name', v.name.value.trim().length >= 3 && /\s/.test(v.name.value.trim()),
      'Bitte Vor- und Nachnamen angeben.');
    check('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.value.trim()), 'Bitte eine gültige E-Mail-Adresse angeben.');
    check('telefon', v.telefon.value.replace(/[^\d]/g, '').length >= 6, 'Bitte eine Telefonnummer angeben.');
    check('einwilligung', v.einwilligung.checked, 'Ohne Einwilligung können wir die Anfrage nicht beantworten.');
    if (erstes) erstes.focus();
    return ok;
  }
  function formularSichern() {
    var form = $('#anfrageForm');
    if (!form) return;
    ['name', 'email', 'telefon', 'text'].forEach(function (n) { z.formular[n] = form.elements[n].value.trim(); });
  }

  /* ---------- Karte (erst nach Einwilligung) ---------- */
  var POS = [46.2482041, 8.7041318];
  function karteLaden() {
    var box = $('#karte');
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = 'assets/vendor/leaflet/leaflet.css';
    document.head.appendChild(css);
    var js = document.createElement('script');
    js.src = 'assets/vendor/leaflet/leaflet.js';
    js.onload = function () {
      var Lf = window.L;
      box.innerHTML = '<div class="karteBox__leinwand" id="karteLeinwand"></div>' +
        '<a class="karteBox__link" target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=' +
        POS[0] + '&mlon=' + POS[1] + '#map=16/' + POS[0] + '/' + POS[1] + '">Grössere Karte öffnen</a>';
      Lf.Icon.Default.imagePath = 'assets/vendor/leaflet/images/';
      var karte = Lf.map('karteLeinwand', { scrollWheelZoom: false }).setView(POS, 15);
      Lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(karte);
      Lf.marker(POS).addTo(karte).bindPopup('<b>Casa Martinelli</b><br>Via al Stradòn 96, 6673 Maggia');
    };
    document.head.appendChild(js);
  }

  /* ---------- Menü und Kopfzeile ---------- */
  function menu(auf) {
    var m = $('#menu'), b = $('#menuBtn');
    if (!m || !b) return;
    m.hidden = !auf;
    b.setAttribute('aria-expanded', auf ? 'true' : 'false');
    $('use', b).setAttribute('href', auf ? '#i-close' : '#i-menu');
    document.body.classList.toggle('menu-offen', auf);
  }
  function beimScrollen() {
    var h = $('#header');
    if (h) h.classList.toggle('is-fest', window.scrollY > 24);
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-anfrage]'))) {
      menu(false); anfrageAuf(el.getAttribute('data-zimmer')); return;
    }
    if ((el = e.target.closest('[data-zimmer-auf]'))) { zimmerAuf(el.getAttribute('data-zimmer-auf')); return; }
    if ((el = e.target.closest('[data-gal]'))) { galIdx = +el.getAttribute('data-gal'); renderZimmerModal(); return; }
    if ((el = e.target.closest('[data-gal-schritt]'))) { galSchritt(+el.getAttribute('data-gal-schritt')); return; }
    if (e.target.closest('[data-zu]') || e.target.classList.contains('modal')) { modaleZu(); return; }
    if ((el = e.target.closest('[data-tag]'))) { tagWaehlen(el.getAttribute('data-tag')); return; }
    if ((el = e.target.closest('[data-kal]'))) {
      z.monat = new Date(z.monat.getFullYear(), z.monat.getMonth() + (+el.getAttribute('data-kal')), 1);
      renderKal();
      var nav = $('[data-kal="' + el.getAttribute('data-kal') + '"]', $('#anfrageKoerper'));
      if (nav && !nav.disabled) nav.focus();
      return;
    }
    if (e.target.closest('[data-kal-reset]')) {
      z.von = z.bis = null; renderKal(); renderZimmerliste(); renderLeiste(); typo($('#anfrageKoerper')); return;
    }
    if ((el = e.target.closest('[data-stepper]'))) {
      var d = +el.getAttribute('data-d'), key = el.getAttribute('data-stepper');
      if (key === 'erwachsene') z.erwachsene = Math.min(5, Math.max(1, z.erwachsene + d));
      else if (d > 0 && z.kinder.length < 3) z.kinder.push(8);
      else if (d < 0) z.kinder.pop();
      renderGaeste(); renderZimmerliste(); renderLeiste(); typo($('#anfrageKoerper'));
      var st = $('[data-stepper="' + key + '"][data-d="' + d + '"]', $('#anfrageKoerper'));
      if (st && !st.disabled) st.focus();
      return;
    }
    if ((el = e.target.closest('[data-waehlen]'))) {
      z.zimmer = ZIMMER.filter(function (r) { return r.id === el.getAttribute('data-waehlen'); })[0];
      z.schritt = 2; renderAnfrage();
      $('#anfrageModal .modal__dialog').scrollTop = 0;
      var f = $('#f-name'); if (f) f.focus();
      return;
    }
    if (e.target.closest('[data-zurueck]')) { formularSichern(); z.schritt = 1; renderAnfrage(); return; }
    if (e.target.closest('#menuBtn')) { menu($('#menu').hidden); return; }
    if (e.target.closest('#menu a')) { menu(false); return; }
    if (e.target.closest('#karteLaden')) { karteLaden(); return; }
  });

  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-alter]');
    if (!el) return;
    z.kinder[+el.getAttribute('data-alter')] = +el.value;
    renderZimmerliste(); typo($('#anfrageKoerper'));
  });

  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'anfrageForm') return;
    e.preventDefault();
    if (!pruefen(e.target)) return;
    formularSichern();
    z.schritt = 3;
    renderAnfrage();
    var dlg = $('#anfrageModal .modal__dialog');
    dlg.scrollTop = 0; dlg.focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if ($$('.modal').some(function (m) { return !m.hidden; })) modaleZu();
      else if ($('#menu') && !$('#menu').hidden) { menu(false); $('#menuBtn').focus(); }
    }
    if (zimmerOffen && e.key === 'ArrowLeft') galSchritt(-1);
    if (zimmerOffen && e.key === 'ArrowRight') galSchritt(1);
    fokusFalle(e);
  });

  window.addEventListener('scroll', beimScrollen, { passive: true });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1280) menu(false); });

  /* ---------- Reveal beim Scrollen ---------- */
  function initReveal() {
    var alle = $$('.rv');
    if (!alle.length) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      alle.forEach(function (el) { el.classList.add('rv--in'); });
      return;
    }
    $$('[data-rv-group]').forEach(function (g) {
      $$('.rv', g).forEach(function (el, i) { el.style.transitionDelay = Math.min(i * 75, 450) + 'ms'; });
    });
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('rv--in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
    alle.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Start ---------- */
  renderZimmer();
  renderLeiste();
  typo(document.body);
  beimScrollen();
  initReveal();
})();
