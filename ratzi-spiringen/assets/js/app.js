/* Berggasthaus Ratzi — Design-Vorschau (BUUQ).
   Ohne Backend: die Anfrage wird im Browser geprüft und bestätigt, es wird nichts verschickt. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Typografie: kurze Wörter und Zahlen nicht am Zeilenende ---------- */
  var TYPO_WORDS = 'der|die|das|den|dem|des|ein|und|mit|von|vom|bis|für|auf|aus|bei|zum|zur|vor|als|wie|pro|ab|im';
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
      do { prev = s; s = s.replace(TYPO_RE, '$1$2\u00a0'); pass++; } while (s !== prev && pass < 3);
      if (s !== n.nodeValue) n.nodeValue = s;
    }
  }

  /* ---------- Saison und Datum ---------- */
  /* Saison laut Haus: 20. Juni bis 19. Oktober 2027. Letzte mögliche Anreise: 18.10.2027. */
  var SEASON_FROM = new Date(2027, 5, 20);
  var SEASON_TO = new Date(2027, 9, 18);
  var MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  function fmt(d) {
    var p = function (v) { return (v < 10 ? '0' : '') + v; };
    return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear();
  }
  function parse(v) {
    var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(v).trim());
    if (!m) return null;
    var d = new Date(+m[3], +m[2] - 1, +m[1]);
    if (d.getDate() !== +m[1] || d.getMonth() !== +m[2] - 1) return null;
    return d;
  }
  function inSeason(d) { return d >= SEASON_FROM && d <= SEASON_TO; }

  /* ---------- Eigener Kalender (kein input type=date: der zeigt die Browser-Locale) ---------- */
  var calBox = null, calInput = null, calMonth = SEASON_FROM.getMonth(), calYear = SEASON_FROM.getFullYear();

  function closeCal() {
    if (calBox && calBox.parentNode) calBox.parentNode.removeChild(calBox);
    calBox = null; calInput = null;
  }

  function drawCal() {
    if (!calBox) return;
    var first = new Date(calYear, calMonth, 1);
    var start = (first.getDay() + 6) % 7;            /* Montag = 0 */
    var days = new Date(calYear, calMonth + 1, 0).getDate();
    var prevOk = new Date(calYear, calMonth - 1, 1) >= new Date(SEASON_FROM.getFullYear(), SEASON_FROM.getMonth(), 1);
    var nextOk = new Date(calYear, calMonth + 1, 1) <= new Date(SEASON_TO.getFullYear(), SEASON_TO.getMonth(), 1);
    var html = '<div class="cal__head">' +
      '<button class="cal__nav" type="button" data-cal-step="-1" aria-label="Voriger Monat"' + (prevOk ? '' : ' disabled') + '>' +
      '<svg class="ico" aria-hidden="true"><use href="#i-left"/></svg></button>' +
      '<b>' + MONTHS[calMonth] + ' ' + calYear + '</b>' +
      '<button class="cal__nav" type="button" data-cal-step="1" aria-label="Nächster Monat"' + (nextOk ? '' : ' disabled') + '>' +
      '<svg class="ico" aria-hidden="true"><use href="#i-right"/></svg></button></div><div class="cal__grid">';
    DAYS.forEach(function (d) { html += '<span>' + d + '</span>'; });
    for (var i = 0; i < start; i++) html += '<span></span>';
    for (var day = 1; day <= days; day++) {
      var d = new Date(calYear, calMonth, day);
      var ok = inSeason(d);
      html += '<button type="button" data-cal-pick="' + fmt(d) + '"' + (ok ? '' : ' disabled') + '>' + day + '</button>';
    }
    html += '</div><p class="cal__foot">Offen vom 20.&nbsp;Juni bis 19.&nbsp;Oktober&nbsp;2027. Ausserhalb der Saison ist das Haus geschlossen.</p>';
    calBox.innerHTML = html;
  }

  function openCal(input) {
    if (calInput === input) { closeCal(); return; }
    closeCal();
    calInput = input;
    var d = parse(input.value);
    calMonth = d ? d.getMonth() : SEASON_FROM.getMonth();
    calYear = d ? d.getFullYear() : SEASON_FROM.getFullYear();
    calBox = document.createElement('div');
    calBox.className = 'cal';
    calBox.setAttribute('role', 'dialog');
    calBox.setAttribute('aria-label', 'Anreisedatum wählen');
    input.parentNode.appendChild(calBox);
    drawCal();
  }

  /* ---------- Menü und Kopfzeile ---------- */
  function toggleMenu(open) {
    var menu = $('#menu'), btn = $('#menuBtn');
    if (!menu || !btn) return;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    $('use', btn).setAttribute('href', open ? '#i-close' : '#i-menu');
    document.body.classList.toggle('menu-open', open);
    if (open) { var f = $('a', menu); if (f) f.focus(); } else { btn.focus(); }
  }

  function onScroll() {
    var h = $('#header');
    if (h && !h.classList.contains('header--static')) h.classList.toggle('is-solid', window.scrollY > 90);
  }

  /* ---------- Karte, erst nach Einwilligung ---------- */
  var POS = [46.8854273, 8.7323701];
  function loadMap() {
    var box = $('#map');
    if (!box) return;
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = 'assets/vendor/leaflet/leaflet.css';
    document.head.appendChild(css);
    var js = document.createElement('script');
    js.src = 'assets/vendor/leaflet/leaflet.js';
    js.onload = function () {
      var Lf = window.L;
      box.innerHTML = '<div class="map__canvas" id="mapCanvas"></div>' +
        '<a class="map__link link" target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=' +
        POS[0] + '&mlon=' + POS[1] + '#map=15/' + POS[0] + '/' + POS[1] + '">Grössere Karte auf OpenStreetMap öffnen</a>';
      Lf.Icon.Default.imagePath = 'assets/vendor/leaflet/images/';
      var map = Lf.map('mapCanvas', { scrollWheelZoom: false }).setView(POS, 14);
      Lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
      Lf.marker(POS).addTo(map).bindPopup('<b>Berggasthaus Ratzi</b><br>1520 m ü. M., 6464 Spiringen');
    };
    document.head.appendChild(js);
  }

  /* ---------- Anfrage ---------- */
  function setBad(field, msg) {
    field.classList.add('is-bad');
    var old = $('.err', field);
    if (old) old.parentNode.removeChild(old);
    var s = document.createElement('span');
    s.className = 'err'; s.textContent = msg;
    field.appendChild(s);
  }
  function clearBad(form) {
    $$('.field', form).forEach(function (f) {
      f.classList.remove('is-bad');
      var e = $('.err', f);
      if (e) e.parentNode.removeChild(e);
    });
  }

  function submitAnfrage(e) {
    e.preventDefault();
    var form = $('#anfrageForm');
    clearBad(form);
    var ok = true, firstBad = null;
    function bad(id, msg) {
      var f = $('#' + id).closest('.field');
      setBad(f, msg); ok = false;
      if (!firstBad) firstBad = $('#' + id);
    }
    var d = parse($('#fAnreise').value);
    if (!d) bad('fAnreise', 'Bitte ein Anreisedatum wählen.');
    else if (!inSeason(d)) bad('fAnreise', 'Das Haus ist nur vom 20. Juni bis 19. Oktober 2027 offen.');
    if (!$('#fName').value.trim()) bad('fName', 'Bitte Ihren Namen angeben.');
    var k = $('#fKontakt').value.trim();
    if (!k) bad('fKontakt', 'Bitte E-Mail-Adresse oder Telefonnummer angeben.');
    else if (!/@/.test(k) && !/\d{6}/.test(k.replace(/\s/g, ''))) bad('fKontakt', 'Bitte eine gültige E-Mail-Adresse oder Telefonnummer angeben.');
    if (!ok) { if (firstBad) firstBad.focus(); return; }

    var naechte = +$('#fNaechte').value;
    var abreise = new Date(d.getTime());
    abreise.setDate(abreise.getDate() + naechte);
    var pers = +$('#fPersonen').value;
    var art = $('#fArt').value;
    var satz = art === 'Doppelzimmer' ? 100 : art === 'Mehrbettzimmer' ? 95 : art === 'Touristenlager' ? 80 : 0;
    var summe = satz ? satz * pers * naechte : 0;
    var preis = satz
      ? 'Richtpreis: ' + pers + ' × ' + naechte + ' × Fr. ' + satz + '.– = <b>Fr. ' + summe + '.–</b> mit Halbpension, zahlbar bar vor Ort.'
      : 'Den Preis nennen Ihnen die Gastgeber mit der Antwort — je nach gewählter Unterkunft Fr. 80.– bis Fr. 100.– pro Person und Nacht.';

    $('#okText').innerHTML = 'Anreise ' + esc(fmt(d)) + ', Abreise ' + esc(fmt(abreise)) + ' (' + naechte +
      (naechte === 1 ? ' Nacht' : ' Nächte') + '), ' + pers + (pers === 1 ? ' Person' : ' Personen') + ', ' + esc(art) + '. ' + preis;
    typo($('#okText'));
    form.hidden = true;
    $('#anfrageOk').hidden = false;
    $('#anfrageOk').scrollIntoView({ block: 'center' });
  }

  /* ---------- Reveal beim Scrollen ---------- */
  function initReveal() {
    var all = $$('.rv');
    if (!all.length) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      all.forEach(function (el) { el.classList.add('rv--in'); });
      return;
    }
    $$('[data-rv-group]').forEach(function (g) {
      $$('.rv', g).forEach(function (el, i) { el.style.transitionDelay = Math.min(i * 70, 420) + 'ms'; });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('rv--in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
    all.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('#menuBtn')) { toggleMenu($('#menu').hidden); return; }
    if (t.closest('#menu a')) { toggleMenu(false); return; }
    if (t.closest('#mapLoad')) { loadMap(); return; }
    if (t.closest('#okBack')) {
      $('#anfrageOk').hidden = true;
      $('#anfrageForm').hidden = false;
      $('#fName').focus();
      return;
    }
    var dateField = t.closest('[data-cal]');
    if (dateField) { openCal(dateField); return; }
    var step = t.closest('[data-cal-step]');
    if (step) { calMonth += +step.getAttribute('data-cal-step'); if (calMonth < 0) { calMonth = 11; calYear--; } if (calMonth > 11) { calMonth = 0; calYear++; } drawCal(); return; }
    var pick = t.closest('[data-cal-pick]');
    if (pick) {
      var v = pick.getAttribute('data-cal-pick');
      $$('[data-cal]').forEach(function (i) { i.value = v; });
      var f = calInput && calInput.closest('.field');
      if (f) { f.classList.remove('is-bad'); var er = $('.err', f); if (er) er.parentNode.removeChild(er); }
      closeCal();
      return;
    }
    if (calBox && !t.closest('.cal')) closeCal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (calBox) { var i = calInput; closeCal(); if (i) i.focus(); return; }
    if ($('#menu') && !$('#menu').hidden) toggleMenu(false);
  });

  var quick = $('#quick');
  if (quick) {
    quick.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#qAnreise').value;
      if (v) $('#fAnreise').value = v;
      $('#fNaechte').value = $('#qNaechte').value;
      $('#anfrage').scrollIntoView({ block: 'start' });
      setTimeout(function () { $('#fName').focus({ preventScroll: true }); }, 450);
    });
  }

  var af = $('#anfrageForm');
  if (af) af.addEventListener('submit', submitAnfrage);

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1040) toggleMenu(false); closeCal(); });

  /* ---------- Start ---------- */
  typo(document.body);
  onScroll();
  initReveal();
})();
