/* Azsteakas Restaurantgruppe – Vorschau. Reservierung und Anfragen werden nur simuliert. */
(function () {
  'use strict';
  var G = window.GR;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function house(id) { return G.HOUSES.filter(function (h) { return h.id === id; })[0]; }

  /* ---------- Zeit ---------- */
  function mins(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
  function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function parseYmd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var DAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function fmtDate(d) { return DAYS[d.getDay()] + ', ' + d.getDate() + '. ' + MONTHS[d.getMonth()]; }

  /* Status „jetzt geöffnet“ je Haus */
  function stateOf(h, now) {
    var day = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), wins = h.hours[day];
    for (var i = 0; i < wins.length; i++) {
      var o = mins(wins[i][0]), c = mins(wins[i][1]);
      if (m >= o && m < c) return { open: true, text: 'jetzt geöffnet bis ' + wins[i][1] };
      if (m < o) return { open: false, text: 'öffnet heute um ' + wins[i][0] };
    }
    var next = h.hours[(day + 1) % 7][0][0];
    return { open: false, text: 'geschlossen · morgen ab ' + next };
  }
  function todayText(h, now) {
    return h.hours[now.getDay()].map(function (w) { return w[0] + '–' + w[1]; }).join(' und ') + ' Uhr';
  }
  function renderStates() {
    var now = new Date();
    $$('[data-state]').forEach(function (el) {
      var s = stateOf(house(el.getAttribute('data-state')), now);
      el.textContent = s.text; el.classList.toggle('is-open', s.open);
    });
    $$('[data-state-addr]').forEach(function (el) {
      var s = stateOf(house(el.getAttribute('data-state-addr')), now);
      el.textContent = s.text; el.classList.toggle('is-open', s.open);
    });
  }

  /* ---------- Adressen ---------- */
  function renderAddr() {
    var box = $('[data-addr]'); if (!box) return;
    var now = new Date();
    box.innerHTML = G.HOUSES.map(function (h, i) {
      var route = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(h.name + ', ' + h.street + ', ' + h.zip);
      return '<article class="addr__item" id="ort-' + h.id + '" data-addr-id="' + h.id + '">' +
        '<span class="addr__no" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div><h3 class="addr__name"><a href="' + h.url + '">' + esc(h.name) + '</a></h3>' +
        '<p class="addr__meta">' + esc(h.street) + ', ' + esc(h.zip) + ' · <a href="' + h.phoneHref + '">' + esc(h.phone) + '</a></p>' +
        '<p class="addr__hours">' + esc(h.hoursText) + '<br>Heute ' + esc(todayText(h, now)) + ' · <span class="state" data-state-addr="' + h.id + '"></span></p>' +
        '<p class="addr__links"><a href="' + route + '" target="_blank" rel="noopener noreferrer">Route planen</a>' +
        '<a href="#reservieren" data-house="' + h.id + '">Tisch reservieren</a><a href="' + h.url + '">Zur Website</a></p></div></article>';
    }).join('');
  }
  function initPins() {
    function mark(id) {
      $$('[data-pin]').forEach(function (p) { p.classList.toggle('is-on', p.getAttribute('data-pin') === id); });
      $$('[data-addr-id]').forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('data-addr-id') === id); });
    }
    $$('[data-pin]').forEach(function (p) {
      p.addEventListener('mouseenter', function () { mark(p.getAttribute('data-pin')); });
      p.addEventListener('click', function (e) {
        e.preventDefault(); var id = p.getAttribute('data-pin'); mark(id);
        var t = document.getElementById('ort-' + id);
        if (t && window.innerWidth <= 900) t.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
      });
    });
    var box = $('[data-addr]');
    if (box) box.addEventListener('mouseover', function (e) { var a = e.target.closest('[data-addr-id]'); if (a) mark(a.getAttribute('data-addr-id')); });
  }

  /* ---------- Vollbild: Bild folgt dem Haus in der Liste ---------- */
  function initPlaces() {
    var imgs = $$('[data-bg]'); if (!imgs.length) return;
    function show(id) { imgs.forEach(function (i) { i.classList.toggle('is-on', i.getAttribute('data-bg') === id); }); }
    $$('[data-hover]').forEach(function (a) {
      a.addEventListener('mouseenter', function () { show(a.getAttribute('data-hover')); });
      a.addEventListener('focus', function () { show(a.getAttribute('data-hover')); });
    });
    var list = $('.places__list');
    list.addEventListener('mouseleave', function () { show('all'); });
  }

  /* ---------- Reservierung ---------- */
  var TODAY = (function () { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();
  var book = { house: null, date: null, time: null };
  function hash(n) { return ((n * 2654435761) >>> 0) >>> 8; }
  function dayIdx(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function slotFull(d, m, guests) {
    var wd = d.getDay(), evening = m >= mins('18:30') && m <= mins('20:00');
    var base = (wd === 5 || wd === 6) && evening ? 2 : evening ? 4 : 8;
    if (guests >= 6) base = Math.max(2, base - 2);
    return hash(dayIdx(d) * 97 + m + book.house.charCodeAt(0) * 13) % base === 0;
  }
  function slotsFor(d) {
    var out = [];
    house(book.house).hours[d.getDay()].forEach(function (w) {
      for (var m = mins(w[0]); m <= mins(w[1]) - 60; m += 30) out.push(m);
    });
    return out;
  }
  function renderPick() {
    var now = new Date();
    $('[data-pick]').innerHTML = G.HOUSES.map(function (h) {
      return '<button type="button" data-pick-id="' + h.id + '" aria-pressed="' + (book.house === h.id) + '"><b>' + esc(h.name) + '</b>' +
        '<small>' + esc(h.ort) + '</small><span>Heute ' + esc(todayText(h, now)) + '</span></button>';
    }).join('');
  }
  function selectHouse(id) {
    book.house = id; book.time = null;
    renderPick(); setErr('house', '');
    var h = house(id);
    $('[data-rest]').hidden = false;
    $('[data-lead]').innerHTML = '<b>' + esc(h.name) + '</b>, ' + esc(h.street) + ' · Für denselben Tag online bis ' + h.sameDayUntil +
      ' Uhr, danach telefonisch: <a href="' + h.phoneHref + '">' + esc(h.phone) + '</a>.';
    renderSlots();
  }
  function renderSlots() {
    var box = $('[data-slots]'); if (!book.house) return;
    var h = house(book.house), guests = +$('#b-guests').value;
    if (!book.date) { box.innerHTML = '<p class="slots__msg">Bitte zuerst ein Datum wählen.</p>'; renderSummary(); return; }
    var d = parseYmd(book.date);
    if (d < TODAY) { box.innerHTML = '<p class="slots__msg">Das Datum liegt in der Vergangenheit.</p>'; book.time = null; renderSummary(); return; }
    var now = new Date(), nowM = now.getHours() * 60 + now.getMinutes(), sameDay = ymd(d) === ymd(TODAY);
    if (sameDay && nowM >= mins(h.sameDayUntil)) {
      box.innerHTML = '<p class="slots__msg">Für heute nimmt ' + esc(h.nom) + ' nach ' + h.sameDayUntil + ' Uhr nur telefonisch Reservierungen an: <a href="' + h.phoneHref + '">' + esc(h.phone) + '</a>. ' +
        'Online geht es ab morgen: <button class="slots__link" type="button" data-morgen>Morgen wählen</button></p>';
      book.time = null; renderSummary(); return;
    }
    if (guests > 8) {
      box.innerHTML = '<p class="slots__msg">Ab neun Personen reservieren wir gern persönlich: <a href="' + h.phoneHref + '">' + esc(h.phone) + '</a> – oder senden Sie eine <a href="#anfrage" data-open="eventModal">Anfrage für Gruppen</a>.</p>';
      book.time = null; renderSummary(); return;
    }
    var list = slotsFor(d);
    var html = list.map(function (m) {
      var past = sameDay && m < nowM + 60, full = slotFull(d, m, guests);
      return '<button class="slot" type="button" aria-pressed="' + (book.time === m) + '" data-slot="' + m + '"' + (past || full ? ' disabled' : '') +
        (full ? ' title="ausgebucht"' : '') + '>' + hm(m) + '</button>';
    }).join('');
    var free = list.filter(function (m) { return !(sameDay && m < nowM + 60) && !slotFull(d, m, guests); }).length;
    html += free ? '<p class="slots__msg">Durchgestrichen = ausgebucht. Der Tisch bleibt 15 Minuten nach der gewählten Zeit reserviert.</p>'
      : '<p class="slots__msg">An diesem Tag ist online nichts mehr frei – rufen Sie uns an: <a href="' + h.phoneHref + '">' + esc(h.phone) + '</a>.</p>';
    box.innerHTML = html;
    if (book.time !== null && !$('[data-slot="' + book.time + '"]:not([disabled])', box)) book.time = null;
    renderSummary();
  }
  function renderSummary() {
    var s = $('[data-summary]'), g = +$('#b-guests').value;
    s.textContent = book.house && book.date && book.time !== null
      ? house(book.house).name + ' · ' + fmtDate(parseYmd(book.date)) + ', ' + hm(book.time) + ' Uhr, ' + g + ' ' + (g === 1 ? 'Person' : 'Personen') : '';
  }
  function setErr(name, msg) {
    var err = document.getElementById('e-' + name); if (!err) return;
    var field = err.closest('.field');
    err.textContent = msg || ''; err.hidden = !msg;
    if (field) field.classList.toggle('is-invalid', !!msg);
  }
  var MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, PHONE = /^[+0-9][0-9 \/()-]{5,}$/;
  function focusFirst(form) {
    var f = $('.field.is-invalid', form); if (!f) return;
    var el = $('input, select, textarea, button', f); if (el) el.focus();
  }
  function initBook() {
    var form = $('#bookForm'), dateEl = $('#b-date');
    dateEl.min = ymd(TODAY);
    dateEl.max = ymd(new Date(TODAY.getFullYear(), TODAY.getMonth() + 3, TODAY.getDate()));
    renderPick();
    $('[data-pick]').addEventListener('click', function (e) { var b = e.target.closest('[data-pick-id]'); if (b) selectHouse(b.getAttribute('data-pick-id')); });
    function onDate() { if (book.date === (dateEl.value || null)) return; book.date = dateEl.value || null; book.time = null; setErr('date', ''); renderSlots(); }
    dateEl.addEventListener('change', onDate); dateEl.addEventListener('input', onDate);
    $('#b-guests').addEventListener('change', function () { setErr('guests', ''); renderSlots(); });
    $('[data-slots]').addEventListener('click', function (e) {
      if (e.target.closest('[data-morgen]')) { dateEl.value = ymd(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 1)); onDate(); return; }
      var b = e.target.closest('[data-slot]'); if (!b || b.disabled) return;
      book.time = +b.getAttribute('data-slot'); setErr('time', '');
      $$('[data-slot]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.getAttribute('data-slot') === book.time)); });
      renderSummary();
    });
    ['name', 'phone', 'mail'].forEach(function (k) { $('#b-' + k).addEventListener('input', function () { setErr(k, ''); }); });
    $('#b-consent').addEventListener('change', function () { setErr('consent', ''); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!book.house) { setErr('house', 'Bitte wählen Sie zuerst ein Haus.'); focusFirst(form); return; }
      var ok = true;
      function check(n, c, m) { setErr(n, c ? '' : m); if (!c) ok = false; }
      var g = +$('#b-guests').value;
      check('date', !!book.date && parseYmd(book.date) >= TODAY, 'Bitte ein Datum ab heute wählen.');
      check('guests', g >= 1 && g <= 8, 'Ab neun Personen bitte telefonisch reservieren.');
      check('time', book.time !== null, 'Bitte eine Uhrzeit wählen.');
      check('name', $('#b-name').value.trim().length >= 2, 'Bitte Ihren Namen eintragen.');
      check('phone', PHONE.test($('#b-phone').value.trim()), 'Bitte eine Telefonnummer eintragen.');
      check('mail', MAIL.test($('#b-mail').value.trim()), 'Bitte eine gültige E-Mail-Adresse eintragen.');
      check('consent', $('#b-consent').checked, 'Bitte stimmen Sie der Verarbeitung zu.');
      if (!ok) { focusFirst(form); return; }
      var h = house(book.house), note = $('#b-note').value.trim();
      showOk('Vielen Dank, ' + esc($('#b-name').value.trim()) + '. Das Team ' + esc(h.gen) + ' bestätigt Ihre Reservierung per E-Mail an ' + esc($('#b-mail').value.trim()) + '.',
        [['Haus', h.name + ', ' + h.street], ['Datum', fmtDate(parseYmd(book.date))], ['Uhrzeit', hm(book.time) + ' Uhr'], ['Personen', String(g)]].concat(note ? [['Anmerkung', note]] : []));
      form.reset(); book = { house: null, date: null, time: null }; $('[data-rest]').hidden = true; renderPick();
    });
  }

  /* ---------- Anfrage Feiern / Gutschein ---------- */
  function initEvent() {
    var form = $('#eventForm'), d = $('#v-date');
    d.min = ymd(TODAY);
    $$('input, select', form).forEach(function (el) { el.addEventListener('input', function () { setErr(el.id, ''); }); el.addEventListener('change', function () { setErr(el.id, ''); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function check(n, c, m) { setErr(n, c ? '' : m); if (!c) ok = false; }
      var guests = +$('#v-guests').value;
      check('v-kind', !!$('#v-kind').value, 'Bitte den Anlass wählen.');
      check('v-date', !d.value || parseYmd(d.value) >= TODAY, 'Der Termin liegt in der Vergangenheit.');
      check('v-guests', guests >= 1 && guests <= 500, 'Bitte die ungefähre Zahl der Gäste angeben.');
      check('v-name', $('#v-name').value.trim().length >= 2, 'Bitte Ihren Namen eintragen.');
      check('v-mail', MAIL.test($('#v-mail').value.trim()), 'Bitte eine gültige E-Mail-Adresse eintragen.');
      check('v-consent', $('#v-consent').checked, 'Bitte stimmen Sie der Verarbeitung zu.');
      if (!ok) { focusFirst(form); return; }
      var rows = [['Anlass', $('#v-kind').value], ['Haus', $('#v-house').value || 'Beratung gewünscht'], ['Gäste', 'etwa ' + guests]];
      if (d.value) rows.push(['Termin', fmtDate(parseYmd(d.value))]);
      showOk('Vielen Dank, ' + esc($('#v-name').value.trim()) + '. Wir melden uns innerhalb von zwei Werktagen mit Vorschlägen bei ' + esc($('#v-mail').value.trim()) + '.', rows);
      form.reset();
    });
  }
  function initGift() {
    var form = $('#giftForm'), amount = 100;
    $('[data-amounts]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-amount]'); if (!b) return;
      amount = +b.getAttribute('data-amount');
      $$('[data-amount]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
    $$('input, select', form).forEach(function (el) { el.addEventListener('input', function () { setErr(el.id, ''); }); el.addEventListener('change', function () { setErr(el.id, ''); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      function check(n, c, m) { setErr(n, c ? '' : m); if (!c) ok = false; }
      check('g-house', !!$('#g-house').value, 'Bitte ein Haus wählen.');
      check('g-name', $('#g-name').value.trim().length >= 2, 'Bitte Ihren Namen eintragen.');
      check('g-mail', MAIL.test($('#g-mail').value.trim()), 'Bitte eine gültige E-Mail-Adresse eintragen.');
      check('g-consent', $('#g-consent').checked, 'Bitte stimmen Sie der Verarbeitung zu.');
      if (!ok) { focusFirst(form); return; }
      var rows = [['Haus', $('#g-house').value], ['Betrag', amount + ' €']];
      if ($('#g-for').value.trim()) rows.push(['Für', $('#g-for').value.trim()]);
      showOk('Vielen Dank, ' + esc($('#g-name').value.trim()) + '. Wir senden Ihnen die Details zum Gutschein an ' + esc($('#g-mail').value.trim()) + '.', rows);
      form.reset(); amount = 100;
      $$('[data-amount]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-amount') === '100')); });
    });
  }
  function showOk(text, rows) {
    $('#okBody').innerHTML = '<p>' + text + '</p><dl>' + rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' +
      '<p class="modal__note">Dies ist eine Vorschau der neuen Website. Es wurde nichts gesendet und nichts reserviert.</p>';
    $$('.modal:not([hidden])').forEach(function (m) { m.hidden = true; });
    openModal($('#okModal'), true);
  }

  /* ---------- Fenster ---------- */
  var lastFocus = null;
  function openModal(m, keepFocus) {
    if (!keepFocus) lastFocus = document.activeElement;
    $$('.modal:not([hidden])').forEach(function (x) { if (x !== m) x.hidden = true; });
    m.hidden = false; document.body.style.overflow = 'hidden';
    $('.modal__dialog', m).scrollTop = 0;
    $('.modal__dialog', m).focus();
  }
  function closeModal(m) {
    m.hidden = true; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  /* Jede „Reservieren“-Schaltfläche öffnet das Formular als Fenster (Regel Olga, 04.12.2026) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#reservieren"], [data-open]'); if (!a) return;
    e.preventDefault();
    var nav = $('#nav'); if (nav.classList.contains('is-open')) $('.burger').click();
    if (a.hasAttribute('data-open')) { openModal(document.getElementById(a.getAttribute('data-open'))); return; }
    openModal($('#bookModal'));
    var id = a.getAttribute('data-house');
    if (id) selectHouse(id);
  });
  document.addEventListener('click', function (e) {
    var m = e.target.closest('.modal'); if (!m) return;
    if (e.target.closest('[data-close]') || e.target === m) closeModal(m);
  });
  document.addEventListener('keydown', function (e) {
    var m = $('.modal:not([hidden])'); if (!m) return;
    if (e.key === 'Escape') { closeModal(m); return; }
    if (e.key !== 'Tab') return;
    var f = $$('button, [href], input, select, textarea', m).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === $('.modal__dialog', m))) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
  });

  /* ---------- Navigation ---------- */
  function initNav() {
    var burger = $('.burger'), nav = $('#nav'), header = $('.header');
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
      header.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && nav.classList.contains('is-open')) burger.click(); });
    var links = $$('.nav a[href^="#"], .nav-r a[href^="#"]');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        links.forEach(function (a) { if (a.getAttribute('href') === '#' + x.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['haeuser', 'geschichte', 'qualitaet', 'adressen', 'feiern', 'gutscheine', 'karriere'].forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Einblenden ---------- */
  function initReveal() {
    var els = $$('.rv');
    if (REDUCED || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Kürzere Spalte fährt mit: höher als der Bildschirm → erst bis zum eigenen Ende ---------- */
  function initStick() {
    var els = $$('.stick'); if (!els.length) return;
    function fit() {
      var vh = window.innerHeight, head = $('.header').offsetHeight + 24, gap = 24;
      els.forEach(function (el) {
        var h = el.offsetHeight;
        el.style.top = (h + head + gap > vh ? Math.round(vh - h - gap) : head) + 'px';
      });
    }
    fit(); window.addEventListener('resize', fit); window.addEventListener('load', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }

  /* ---------- Ladebild: vier Häuser nacheinander, dann die Gruppe ---------- */
  function initLoader() {
    var L = document.getElementById('loader'), root = document.documentElement, t0 = Date.now(), done = false;
    function finish() { if (done) return; done = true; root.classList.add('is-loaded'); if (L) setTimeout(function () { L.hidden = true; }, 1100); }
    if (!L || REDUCED) { done = true; root.classList.add('is-loaded'); if (L) L.hidden = true; return; }
    function later() { setTimeout(finish, Math.max(0, 3350 - (Date.now() - t0))); }
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
    setTimeout(finish, 5200); L.addEventListener('click', finish);
  }

  initLoader();
  renderAddr(); renderStates(); setInterval(renderStates, 60000);
  initPins(); initPlaces(); initBook(); initEvent(); initGift(); initNav(); initReveal(); initStick();
})();
