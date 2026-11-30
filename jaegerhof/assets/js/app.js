/* Landhaus Jägerhof — Beta-Vorschau. Ohne Backend: Verfügbarkeit und Anfrage werden im Browser simuliert.
   Datumsangaben werden selbst formatiert (TT.MM.JJJJ) – kein type="date", keine Browser-Locale. */
(function () {
  'use strict';

  var D = window.JAEGERHOF;
  var UNITS = D.UNITS, RULES = D.RULES;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Sprache ---------- */
  var lang = 'de';
  var memStore = {};
  function store(key, val) {
    try {
      if (val === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, val);
    } catch (e) {
      if (val === undefined) return memStore[key] || null;
      memStore[key] = val;
    }
    return val;
  }
  function t(key) { return D.UI[lang][key] !== undefined ? D.UI[lang][key] : key; }
  function L(u) { return u[lang]; }

  var META = {
    de: { title: document.title, desc: ($('meta[name="description"]') || {}).content },
    en: {
      title: 'Landhaus Jägerhof · Börnsdorf near Plön · guesthouse in Holstein Switzerland',
      desc: 'Family guesthouse in the Holstein Switzerland nature park: rooms and apartments for 2 to 7 guests, ' +
        'breakfast buffet, garden with playground and barbecue area, dogs welcome. The farm has been in the ' +
        'family since 1819.'
    }
  };

  function rememberGerman() {
    $$('[data-i18n]').forEach(function (el) { el._de = el.innerHTML; });
    $$('[data-i18n-alt]').forEach(function (el) { el._deAlt = el.alt; });
    $$('[data-i18n-aria]').forEach(function (el) { el._deAria = el.getAttribute('aria-label'); });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (el) {
      var v = lang === 'de' ? el._de : D.EN[el.getAttribute('data-i18n')];
      if (v !== undefined) el.innerHTML = v;
    });
    $$('[data-i18n-alt]').forEach(function (el) {
      var v = lang === 'de' ? el._deAlt : D.EN[el.getAttribute('data-i18n-alt')];
      if (v !== undefined) el.alt = v;
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      var v = lang === 'de' ? el._deAria : D.EN[el.getAttribute('data-i18n-aria')];
      if (v !== undefined) el.setAttribute('aria-label', v);
    });
    $$('[data-lang]').forEach(function (b) {
      if (b.getAttribute('data-lang') === lang) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    document.title = META[lang].title;
    var md = $('meta[name="description"]');
    if (md) md.content = META[lang].desc;
    renderUnits();
    renderPriceTable();
    renderWidgets();
    if (!$('#bookModal').hidden) renderBook();
    if (!$('#roomModal').hidden && unitOpen) renderUnitModal();
    typo(document.body);
    revealScan();
  }

  function setLang(l) {
    lang = l === 'en' ? 'en' : 'de';
    store('jaegerhof-lang', lang);
    applyLang();
  }

  /* ---------- Typografie: kurze Wörter und Zahlen nicht am Zeilenende hängen lassen ---------- */
  var TYPO_WORDS = 'der|die|das|den|dem|des|ein|und|mit|von|vom|bis|für|auf|aus|bei|zum|zur|vor|als|wie|pro|je|' +
    'the|and|for|but|not|per';
  var TYPO_RE = new RegExp('(^|[\\s\\u00a0(„“"])([A-Za-zÄÖÜäöüß]{1,2}|' + TYPO_WORDS +
    '|\\d[\\d.,–]*)[ \\t\\n]+(?=\\S)', 'gi');
  function typo(root) {
    if (window.innerWidth < 400) return;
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
      s = s.replace(/[ \t\n]+([–—])[ \t\n]+/g, '\u00a0$1 ');
      if (s !== n.nodeValue) n.nodeValue = s;
    }
  }

  /* ---------- Datum und Geld (selbst formatiert, nie über die Browser-Locale) ---------- */
  var WD = { de: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
  var WDS = { de: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] };
  var MON = {
    de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober',
      'November', 'Dezember'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
      'November', 'December']
  };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseYmd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function dayIdx(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function nightsBetween(a, b) { return dayIdx(b) - dayIdx(a); }
  /* TT.MM.JJJJ, auf Wunsch mit Wochentag davor */
  function fmtDate(d, withDay) {
    var s = pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
    return withDay ? WD[lang][d.getDay()] + ' ' + s : s;
  }
  function fmtMoney(n) {
    var v = Math.round(n * 100) / 100;
    var s = (v % 1 === 0 ? String(v) : v.toFixed(2).replace('.', ','));
    s = s.replace(/\B(?=(\d{3})+(?!\d))/, '.');
    return lang === 'de' ? s + '\u00a0€' : '€' + s;
  }
  var TODAY = (function () { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();
  var FIRST = addDays(TODAY, 1);

  /* ---------- Zeitfenster der Preisliste ---------- */
  var SEASONS = D.SEASONS.map(function (s) { return { id: s.id, from: parseYmd(s.from), to: parseYmd(s.to) }; });
  function inList(d) {
    for (var i = 0; i < SEASONS.length; i++) if (d >= SEASONS[i].from && d < SEASONS[i].to) return true;
    return false;
  }
  function rangeInList(from, to) {
    for (var d = from; d < to; d = addDays(d, 1)) if (!inList(d)) return false;
    return true;
  }
  function monthOf(d) { return new Date(d.getFullYear(), d.getMonth(), 1); }
  var LAST_MONTH = monthOf(SEASONS[SEASONS.length - 1].to);
  function firstBookable() {
    for (var d = FIRST, i = 0; i < 400; i++, d = addDays(d, 1)) if (inList(d) && !houseFull(d)) return d;
    return FIRST;
  }

  /* ---------- Demo-Verfügbarkeit (deterministisch, ohne Backend) ---------- */
  function hash(n) { return ((n * 2654435761) >>> 0) >>> 8; }
  function unitBusy(u, d) {
    var i = UNITS.indexOf(u);
    return hash(Math.floor((dayIdx(d) + i * 3) / 7) + i * 57 + 11) % 5 < 2;
  }
  function houseFull(d) {
    for (var i = 0; i < UNITS.length; i++) if (!unitBusy(UNITS[i], d)) return false;
    return true;
  }
  function unitFree(u, from, to) {
    for (var d = from; d < to; d = addDays(d, 1)) if (unitBusy(u, d)) return false;
    return true;
  }
  function rangeHasFull(from, to) {
    for (var d = from; d < to; d = addDays(d, 1)) if (houseFull(d)) return true;
    return false;
  }

  /* ---------- Preis ---------- */
  var state = { from: null, to: null, guests: 2, pet: false, bf: false, prefer: null, unit: null,
    step: 1, month: null, form: {} };

  function rateOf(u, nights) { return nights <= 3 ? u.price.s : u.price.l; }
  function fits(u) { return state.guests <= u.max; }
  function calc(u, from, to) {
    var nights = nightsBetween(from, to);
    var rate = rateOf(u, nights);
    var base = rate * nights;
    var extraP = (u.kind === 'app' && state.guests > 2) ? (state.guests - 2) * RULES.extra * nights : 0;
    var bf = (u.kind === 'app' && state.bf) ? state.guests * RULES.breakfast * nights : 0;
    var pet = state.pet ? RULES.pet * nights : 0;
    return { nights: nights, rate: rate, base: base, extraP: extraP, bf: bf, pet: pet,
      total: base + extraP + bf + pet };
  }
  function guestsLabel() { return state.guests + '\u00a0' + (state.guests === 1 ? t('guest1') : t('guestN')); }
  function nightsLabel(n) { return n + '\u00a0' + (n === 1 ? t('night1') : t('nightN')); }
  function perNight(u) { return u.kind === 'zimmer' ? t('u.pnFr') : t('u.pnNo'); }

  /* ---------- Bilder ---------- */
  function pic(pair, alt, cls, eager) {
    var name = pair[0], w = pair[1];
    return '<picture' + (cls ? ' class="' + cls + '"' : '') + '>' +
      '<source type="image/webp" srcset="assets/img/' + name + '-' + w + '.webp">' +
      '<img src="assets/img/' + name + '-' + w + '.jpg" alt="' + esc(alt || '') + '"' +
      (eager ? '' : ' loading="lazy"') + '></picture>';
  }

  /* ---------- Einheitenzeilen ---------- */
  function unitRow(u, i) {
    var l = L(u);
    var flip = i % 2 === 1 ? ' unit--flip' : '';
    return '<li class="unit rv' + flip + '">' +
      '<figure class="unit__media">' +
      '<button class="unit__btn" type="button" data-unit-open="' + u.id + '" aria-label="' +
      esc(l.name + ': ' + l.cap + ' – ' + t('u.details')) + '">' +
      pic(u.imgs[0], l.alts[0]) + '</button>' +
      '<span class="unit__count">' + u.imgs.length + ' ' + t('u.photos') + '</span>' +
      '</figure>' +
      '<div class="unit__body">' +
      '<p class="unit__meta">' + esc(l.cap) + '</p>' +
      '<h3>' + esc(l.name) + '</h3>' +
      '<p>' + esc(l.text) + '</p>' +
      '<ul class="chips">' + l.equip.slice(0, 4).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') +
      '</ul>' +
      '<div class="unit__foot">' +
      '<div>' +
      '<p class="unit__price">' + (u.ab ? '<span>' + t('u.from') + '</span> ' : '') +
      '<b>' + fmtMoney(u.price.s) + '</b> <span>' + perNight(u) + '</span></p>' +
      '<p class="unit__price--long">' + t('u.long') + ': ' + (u.ab ? t('u.from') + ' ' : '') +
      fmtMoney(u.price.l) + '</p>' +
      '</div>' +
      '<div class="unit__actions">' +
      '<button class="btn btn--small" type="button" data-unit-open="' + u.id + '">' + t('u.details') + '</button>' +
      '<button class="btn btn--primary btn--small" type="button" data-book data-unit="' + u.id + '">' +
      t('u.book') + '</button></div>' +
      '</div></div></li>';
  }
  function renderUnits() {
    var z = UNITS.filter(function (u) { return u.kind === 'zimmer'; });
    var a = UNITS.filter(function (u) { return u.kind === 'app'; });
    $('#rooms').innerHTML = z.map(unitRow).join('');
    $('#apts').innerHTML = a.map(unitRow).join('');
  }

  function renderPriceTable() {
    var box = $('#priceRows');
    if (!box) return;
    box.innerHTML = UNITS.map(function (u) {
      var l = L(u);
      return '<tr><th scope="row">' + esc(l.short) + '<span class="tafel__sub">' + esc(l.cap) + '</span></th>' +
        '<td class="n">' + (u.ab ? t('u.from') + ' ' : '') + fmtMoney(u.price.s) + '</td>' +
        '<td class="n">' + (u.ab ? t('u.from') + ' ' : '') + fmtMoney(u.price.l) + '</td></tr>';
    }).join('');
  }

  /* ---------- Anfrageleiste ---------- */
  function renderWidgets() {
    var html =
      '<button class="bw__field" type="button" data-book><svg class="ico" aria-hidden="true"><use href="#i-cal"/></svg>' +
      '<span class="bw__txt"><span class="bw__label">' + t('bw.in') + '</span>' +
      '<span class="bw__value' + (state.from ? '' : ' is-empty') + '">' +
      (state.from ? fmtDate(state.from) : t('bw.pick')) + '</span></span></button>' +
      '<button class="bw__field" type="button" data-book><svg class="ico" aria-hidden="true"><use href="#i-cal"/></svg>' +
      '<span class="bw__txt"><span class="bw__label">' + t('bw.out') + '</span>' +
      '<span class="bw__value' + (state.to ? '' : ' is-empty') + '">' +
      (state.to ? fmtDate(state.to) : t('bw.pick')) + '</span></span></button>' +
      '<button class="bw__field" type="button" data-book><svg class="ico" aria-hidden="true"><use href="#i-users"/></svg>' +
      '<span class="bw__txt"><span class="bw__label">' + t('bw.guests') + '</span>' +
      '<span class="bw__value">' + guestsLabel() + '</span></span></button>' +
      '<button class="btn btn--primary bw__btn" type="button" data-book>' + t('bw.btn') + '</button>';
    $$('[data-bw]').forEach(function (el) { el.innerHTML = html; });
  }

  /* ---------- Modale Fenster ---------- */
  var lastFocus = null;
  function openModal(m) {
    $$('.modal').forEach(function (x) { if (x !== m) x.hidden = true; });
    if (!document.body.classList.contains('is-locked')) lastFocus = document.activeElement;
    m.hidden = false;
    document.body.classList.add('is-locked');
    var dlg = $('.modal__dialog', m);
    dlg.scrollTop = 0;
    dlg.focus();
  }
  function closeModals() {
    $$('.modal').forEach(function (x) { x.hidden = true; });
    document.body.classList.remove('is-locked');
    unitOpen = null;
    if (lastFocus && lastFocus !== document.body && lastFocus.focus) lastFocus.focus();
    else if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  function trapFocus(e) {
    var m = $$('.modal').filter(function (x) { return !x.hidden; })[0];
    if (!m || e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled]), input, select, textarea', m).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === $('.modal__dialog', m))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  /* ---------- Einheit im Detail ---------- */
  var unitOpen = null, galIdx = 0;
  function openUnit(id) {
    unitOpen = UNITS.filter(function (u) { return u.id === id; })[0];
    galIdx = 0;
    renderUnitModal();
    openModal($('#roomModal'));
  }
  function renderUnitModal() {
    var u = unitOpen, l = L(u);
    var thumbs = u.imgs.map(function (p, i) {
      return '<button type="button" class="gal__thumb' + (i === galIdx ? ' is-active' : '') + '" data-gal="' + i +
        '" aria-label="' + t('u.photo') + ' ' + (i + 1) + '">' + pic(p, '') + '</button>';
    }).join('');
    $('#roomBody').innerHTML =
      '<div class="rd">' +
      '<div class="gal">' +
      '<div class="gal__main">' + pic(u.imgs[galIdx], l.alts[galIdx], '', true) +
      '<button type="button" class="gal__nav gal__nav--prev" data-gal-step="-1" aria-label="' + t('gal.prev') + '">' +
      '<svg class="ico" aria-hidden="true"><use href="#i-left"/></svg></button>' +
      '<button type="button" class="gal__nav gal__nav--next" data-gal-step="1" aria-label="' + t('gal.next') + '">' +
      '<svg class="ico" aria-hidden="true"><use href="#i-right"/></svg></button>' +
      '<span class="gal__count">' + (galIdx + 1) + ' / ' + u.imgs.length + '</span></div>' +
      '<div class="gal__thumbs">' + thumbs + '</div></div>' +
      '<div class="rd__info">' +
      '<p class="kicker">' + esc(l.cap) + '</p>' +
      '<h2 class="modal__title" id="roomTitle">' + esc(l.name) + '</h2>' +
      '<p>' + esc(l.text) + '</p>' +
      '<h3 class="rd__sub">' + t('u.equip') + '</h3>' +
      '<ul class="ticks">' + l.equip.map(function (e) {
        return '<li><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg><span>' + esc(e) + '</span></li>';
      }).join('') + '</ul>' +
      '<p class="unit__price" style="margin-top:1.2em">' + (u.ab ? '<span>' + t('u.from') + '</span> ' : '') +
      '<b>' + fmtMoney(u.price.s) + '</b> <span>' + perNight(u) + '</span></p>' +
      '<p class="rd__note">' + esc(t('u.priceNote').replace('{s}', fmtMoney(u.price.s))
        .replace('{l}', fmtMoney(u.price.l))) + '</p>' +
      '<p style="margin-top:1.2em"><button class="btn btn--primary" type="button" data-book data-unit="' + u.id +
      '">' + t('u.book') + '</button></p>' +
      '</div></div>';
    typo($('#roomBody'));
  }
  function galStep(n) {
    if (!unitOpen) return;
    galIdx = (galIdx + n + unitOpen.imgs.length) % unitOpen.imgs.length;
    renderUnitModal();
  }

  /* ---------- Anfrage in drei Schritten ---------- */
  function openBooking(preferId) {
    state.prefer = preferId || null;
    unitOpen = null;
    state.step = 1;
    state.unit = null;
    if (!state.month) state.month = monthOf(state.from || firstBookable());
    renderBook();
    openModal($('#bookModal'));
  }

  function renderBook() {
    $$('#bookSteps li').forEach(function (li, i) {
      li.classList.toggle('is-active', i + 1 === state.step);
      li.classList.toggle('is-done', i + 1 < state.step);
      if (i + 1 === state.step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
    var body = $('#bookBody');
    if (state.step === 1) {
      body.innerHTML = '<div class="bk"><div><div class="cal" id="cal"></div><div class="guests" id="guests"></div>' +
        '</div><div id="bkUnits"></div></div>';
      renderCal(); renderGuests(); renderUnitList();
    } else if (state.step === 2) {
      body.innerHTML = step2Html();
    } else {
      body.innerHTML = step3Html();
    }
    typo(body);
  }

  function renderCal() {
    var m = state.month, y = m.getFullYear(), mo = m.getMonth();
    var title = MON[lang][mo] + ' ' + y;
    var minMonth = monthOf(TODAY);
    var wd = WDS[lang].map(function (w) { return '<span>' + w + '</span>'; }).join('');
    var lead = (new Date(y, mo, 1).getDay() + 6) % 7;
    var days = new Date(y, mo + 1, 0).getDate();
    var cells = '', i;
    for (i = 0; i < lead; i++) cells += '<span></span>';
    for (var d = 1; d <= days; d++) {
      var date = new Date(y, mo, d), cls = 'cal__day', dis = false;
      var okAsEnd = state.from && !state.to && date > state.from && rangeInList(state.from, date) &&
        !rangeHasFull(state.from, date);
      if (date < FIRST || !inList(date)) { dis = true; }
      else if (houseFull(date)) { if (!okAsEnd) dis = true; cls += ' is-busy'; }
      if (state.from && +date === +state.from) cls += ' is-start';
      if (state.to && +date === +state.to) cls += ' is-end';
      if (state.from && state.to && date > state.from && date < state.to) cls += ' is-in';
      if (+date === +TODAY) cls += ' is-today';
      cells += '<button type="button" class="' + cls + '" data-day="' + ymd(date) + '"' + (dis ? ' disabled' : '') +
        ' aria-label="' + fmtDate(date, true) + '">' + d + '</button>';
    }
    var hint = !state.from ? t('cal.hintIn') : (!state.to ? t('cal.hintOut')
      : fmtDate(state.from) + ' – ' + fmtDate(state.to) + ' · ' + nightsLabel(nightsBetween(state.from, state.to)));
    $('#cal').innerHTML =
      '<div class="cal__head">' +
      '<button type="button" class="cal__nav" data-cal="-1" aria-label="' + t('cal.prev') + '"' +
      (m <= minMonth ? ' disabled' : '') + '><svg class="ico" aria-hidden="true"><use href="#i-left"/></svg></button>' +
      '<p class="cal__title" aria-live="polite">' + title + '</p>' +
      '<button type="button" class="cal__nav" data-cal="1" aria-label="' + t('cal.next') + '"' +
      (m >= LAST_MONTH ? ' disabled' : '') + '><svg class="ico" aria-hidden="true"><use href="#i-right"/></svg></button>' +
      '</div><div class="cal__wd" aria-hidden="true">' + wd + '</div><div class="cal__grid">' + cells + '</div>' +
      '<p class="cal__hint" aria-live="polite">' + hint +
      (state.from ? ' <button type="button" class="link" data-cal-reset>' + t('cal.reset') + '</button>' : '') + '</p>' +
      '<ul class="cal__legend"><li class="lg-free">' + t('cal.free') + '</li><li class="lg-busy">' + t('cal.busy') +
      '</li><li class="lg-sel">' + t('cal.sel') + '</li></ul>';
  }

  function pickDay(s) {
    var d = parseYmd(s);
    var asEnd = state.from && !state.to && d > state.from && rangeInList(state.from, d) && !rangeHasFull(state.from, d);
    if (asEnd) {
      state.to = d;
    } else {
      if (!inList(d) || houseFull(d) || d < FIRST) return;
      state.from = d; state.to = null;
    }
    renderCal(); renderUnitList(); renderWidgets();
    typo($('#bookBody'));
    refocus('[data-day="' + s + '"]');
  }

  function refocus(sel) {
    var el = $(sel, $('#bookBody'));
    if (el && !el.disabled) el.focus();
  }

  function renderGuests() {
    var val = state.guests, label = t('bk.persons');
    $('#guests').innerHTML = '<h3 class="bk__h">' + t('bk.guests') + '</h3>' +
      '<div class="stepper"><span class="stepper__label">' + label + '</span>' +
      '<span class="stepper__ctl"><button type="button" data-step="-1" aria-label="' + label + ': ' +
      t('bk.less') + '"' + (val <= 1 ? ' disabled' : '') + '>&minus;</button><output>' + val + '</output>' +
      '<button type="button" data-step="1" aria-label="' + label + ': ' + t('bk.more') + '"' +
      (val >= RULES.maxGuests ? ' disabled' : '') + '>+</button></span></div>' +
      '<div class="stepper"><label class="switch"><input type="checkbox" data-opt="pet"' +
      (state.pet ? ' checked' : '') + '><span>' + t('bk.pet') + '</span></label></div>' +
      '<div class="stepper"><label class="switch"><input type="checkbox" data-opt="bf"' +
      (state.bf ? ' checked' : '') + '><span>' + t('bk.bf') + '</span></label></div>' +
      '<p class="bk__fine">' + t('bk.max') + '</p>';
  }

  function renderUnitList() {
    var box = $('#bkUnits');
    if (!box) return;
    var ready = state.from && state.to;
    var nights = ready ? nightsBetween(state.from, state.to) : 0;
    var list = UNITS.slice().sort(function (a, b) {
      return (b.id === state.prefer) - (a.id === state.prefer);
    });
    var anyFree = false, anyFits = false;
    var rows = list.map(function (u) {
      var l = L(u), ok = fits(u), free = ready && ok && unitFree(u, state.from, state.to);
      if (ok) anyFits = true;
      if (free) anyFree = true;
      var right;
      if (!ok) right = '<p class="bkr__state">' + t('bk.tooMany') + '</p>';
      else if (!ready) right = '<p class="bkr__price">' + (u.ab ? t('u.from') + ' ' : '') + '<b>' +
        fmtMoney(u.price.s) + '</b><span>' + perNight(u) + '</span></p>';
      else if (!free) right = '<p class="bkr__state">' + t('bk.busy') + '</p>';
      else {
        var c = calc(u, state.from, state.to);
        right = '<p class="bkr__price"><b>' + fmtMoney(c.total) + '</b><span>' + t('bk.total') + ' · ' +
          nightsLabel(nights) + '</span></p>' +
          '<button class="btn btn--primary btn--small" type="button" data-pick="' + u.id + '">' +
          t('bk.select') + '</button>';
      }
      return '<li class="bkr' + (!ok || (ready && !free) ? ' is-off' : '') + '">' +
        pic(u.imgs[0], '', 'bkr__img') +
        '<div class="bkr__info"><h4>' + esc(l.short) + '</h4><p>' + esc(l.cap) + '</p></div>' +
        '<div class="bkr__right">' + right + '</div></li>';
    }).join('');
    var sub = ready
      ? fmtDate(state.from) + ' – ' + fmtDate(state.to) + ' · ' + nightsLabel(nights) + ' · ' + guestsLabel()
      : t('bk.pickDates');
    box.innerHTML = '<h3 class="bk__h">' + t('bk.units') + '</h3><p class="bk__sub">' + sub + '</p>' +
      (!anyFits ? '<p class="bk__none" role="status">' + t('bk.ask') + '</p>' : '') +
      '<ul class="bkr-list">' + rows + '</ul>' +
      (ready && anyFits && !anyFree ? '<p class="bk__none" role="status" style="margin:1em 0 0">' +
        t('bk.none') + '</p>' : '') +
      '<p class="bk__fine">' + t('bk.incl') + ' ' + t('bk.fine') + '</p>';
  }

  function summaryHtml() {
    var u = state.unit, c = calc(u, state.from, state.to), l = L(u);
    var lines = '<div><dt>' + t('bk.unit') + '</dt><dd>' + esc(l.short) + '</dd></div>' +
      '<div><dt>' + t('bk.stay') + '</dt><dd>' + fmtDate(state.from) + ' – ' + fmtDate(state.to) + '</dd></div>' +
      '<div><dt>' + t('bk.persons') + '</dt><dd>' + guestsLabel() + '</dd></div>' +
      '<div><dt>' + t('bk.nights') + ' · ' + nightsLabel(c.nights) + ' × ' + fmtMoney(c.rate) + '</dt><dd>' +
      fmtMoney(c.base) + '</dd></div>';
    if (c.extraP) lines += '<div><dt>' + t('bk.extraLine') + ' · ' + (state.guests - 2) + ' × ' + c.nights +
      ' × ' + fmtMoney(RULES.extra) + '</dt><dd>' + fmtMoney(c.extraP) + '</dd></div>';
    if (c.bf) lines += '<div><dt>' + t('bk.bfLine') + ' · ' + state.guests + ' × ' + c.nights + ' × ' +
      fmtMoney(RULES.breakfast) + '</dt><dd>' + fmtMoney(c.bf) + '</dd></div>';
    if (c.pet) lines += '<div><dt>' + t('bk.petLine') + ' · ' + c.nights + ' × ' + fmtMoney(RULES.pet) +
      '</dt><dd>' + fmtMoney(c.pet) + '</dd></div>';
    lines += '<div class="sum__total"><dt>' + t('bk.price') + '</dt><dd>' + fmtMoney(c.total) + '</dd></div>';
    return '<aside class="sum"><h3 class="bk__h">' + t('bk.summary') + '</h3>' +
      pic(u.imgs[0], '', 'sum__img') + '<dl>' + lines + '</dl>' +
      '<p class="bk__fine">' + t('bk.fine') + '</p></aside>';
  }

  function field(name, type, label, auto, required) {
    var v = state.form[name] || '';
    var tag = type === 'textarea'
      ? '<textarea id="f-' + name + '" name="' + name + '" rows="3">' + esc(v) + '</textarea>'
      : '<input id="f-' + name + '" name="' + name + '" type="' + type + '" value="' + esc(v) + '" autocomplete="' +
        auto + '"' + (required ? ' required aria-describedby="e-' + name + '"' : '') + '>';
    return '<div class="field"><label for="f-' + name + '">' + label + (required ? ' *' : '') + '</label>' + tag +
      (required ? '<p class="field__err" id="e-' + name + '" hidden></p>' : '') + '</div>';
  }
  function step2Html() {
    return '<div class="bk bk--form"><form class="form" id="bookForm" novalidate>' +
      field('name', 'text', t('f.name'), 'name', true) +
      field('email', 'email', t('f.email'), 'email', true) +
      field('phone', 'tel', t('f.phone'), 'tel', true) +
      field('msg', 'textarea', t('f.msg'), 'off', false) +
      '<div class="field field--check"><input id="f-consent" name="consent" type="checkbox" ' +
      'aria-describedby="e-consent"><label for="f-consent">' + t('f.consent') + '</label>' +
      '<p class="field__err" id="e-consent" hidden></p></div>' +
      '<div class="form__actions"><button class="link" type="button" data-back>' + t('bk.back') + '</button>' +
      '<button class="btn btn--primary" type="submit">' + t('f.submit') + '</button></div></form>' +
      summaryHtml() + '</div>';
  }
  function step3Html() {
    var no = 'JH-' + ymd(state.from).replace(/-/g, '').slice(2) + '-' +
      (1000 + hash(dayIdx(state.from) + state.guests) % 9000);
    return '<div class="ok"><span class="ok__ico"><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg>' +
      '</span><h3 class="ok__title">' + esc(t('ok.title').replace('{name}', state.form.name.split(' ')[0])) +
      '</h3><p>' + esc(t('ok.text').replace('{email}', state.form.email)) + '</p>' +
      '<p class="ok__no">' + t('ok.no') + ': <b>' + no + '</b></p>' + summaryHtml() +
      '<p class="ok__demo">' + t('ok.demo') + '</p>' +
      '<p style="margin-top:1.2em"><button class="btn btn--primary" type="button" data-close>' + t('ok.close') +
      '</button></p></div>';
  }

  function validate(form) {
    var ok = true, first = null;
    function check(name, valid, msg) {
      var el = form.elements[name], err = $('#e-' + name, form);
      err.hidden = valid;
      err.textContent = valid ? '' : msg;
      el.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (!valid) { ok = false; if (!first) first = el; }
    }
    var v = form.elements;
    check('name', v.name.value.trim().length >= 3 && /\s/.test(v.name.value.trim()), t('e.name'));
    check('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.value.trim()), t('e.email'));
    check('phone', v.phone.value.replace(/[^\d]/g, '').length >= 6, t('e.phone'));
    check('consent', v.consent.checked, t('e.consent'));
    if (first) first.focus();
    return ok;
  }

  /* ---------- Karte (erst nach Einwilligung) ---------- */
  function loadMap() {
    var box = $('#map');
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = 'assets/vendor/leaflet/leaflet.css';
    document.head.appendChild(css);
    var js = document.createElement('script');
    js.src = 'assets/vendor/leaflet/leaflet.js';
    js.onload = function () {
      var Lf = window.L, pos = [54.11857, 10.47250];
      box.innerHTML = '<div class="map__canvas" id="mapCanvas"></div>' +
        '<a class="map__link" target="_blank" rel="noopener noreferrer" ' +
        'href="https://www.openstreetmap.org/?mlat=54.11857&mlon=10.47250#map=15/54.11857/10.47250">' +
        t('map.link') + '</a>';
      Lf.Icon.Default.imagePath = 'assets/vendor/leaflet/images/';
      var map = Lf.map('mapCanvas', { scrollWheelZoom: false }).setView(pos, 14);
      Lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
      Lf.marker(pos).addTo(map).bindPopup('<b>Landhaus Jägerhof</b><br>' + t('map.popup'));
    };
    document.head.appendChild(js);
  }

  /* ---------- Menü und Kopfzeile ---------- */
  function toggleMenu(open) {
    var menu = $('#menu'), btn = $('#menuBtn');
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    $('use', btn).setAttribute('href', open ? '#i-close' : '#i-menu');
    document.body.classList.toggle('menu-open', open);
  }
  function onScroll() { $('#header').classList.toggle('is-scrolled', window.scrollY > 8); }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-lang]'))) { setLang(el.getAttribute('data-lang')); return; }
    if ((el = e.target.closest('[data-book]'))) {
      toggleMenu(false);
      openBooking(el.getAttribute('data-unit'));
      return;
    }
    if ((el = e.target.closest('[data-unit-open]'))) { openUnit(el.getAttribute('data-unit-open')); return; }
    if ((el = e.target.closest('[data-gal]'))) { galIdx = +el.getAttribute('data-gal'); renderUnitModal(); return; }
    if ((el = e.target.closest('[data-gal-step]'))) { galStep(+el.getAttribute('data-gal-step')); return; }
    if (e.target.closest('[data-close]') || e.target.classList.contains('modal')) { closeModals(); return; }
    if ((el = e.target.closest('[data-day]'))) { pickDay(el.getAttribute('data-day')); return; }
    if ((el = e.target.closest('[data-cal]'))) {
      state.month = new Date(state.month.getFullYear(), state.month.getMonth() + (+el.getAttribute('data-cal')), 1);
      renderCal(); typo($('#cal'));
      refocus('[data-cal="' + el.getAttribute('data-cal') + '"]');
      return;
    }
    if (e.target.closest('[data-cal-reset]')) {
      state.from = state.to = null;
      renderCal(); renderUnitList(); renderWidgets(); typo($('#bookBody')); return;
    }
    if ((el = e.target.closest('[data-step]'))) {
      var d = +el.getAttribute('data-step');
      state.guests = Math.min(RULES.maxGuests, Math.max(1, state.guests + d));
      renderGuests(); renderUnitList(); renderWidgets(); typo($('#bookBody'));
      refocus('[data-step="' + d + '"]');
      return;
    }
    if ((el = e.target.closest('[data-pick]'))) {
      state.unit = UNITS.filter(function (u) { return u.id === el.getAttribute('data-pick'); })[0];
      state.step = 2; renderBook();
      $('#bookModal .modal__dialog').scrollTop = 0;
      var f = $('#f-name'); if (f) f.focus();
      return;
    }
    if (e.target.closest('[data-back]')) { saveForm(); state.step = 1; renderBook(); return; }
    if (e.target.closest('#menuBtn')) { toggleMenu($('#menu').hidden); return; }
    if (e.target.closest('#menu a')) { toggleMenu(false); return; }
    if (e.target.closest('#mapLoad')) { loadMap(); return; }
  });

  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-opt]');
    if (!el) return;
    state[el.getAttribute('data-opt')] = el.checked;
    renderUnitList(); typo($('#bookBody'));
  });

  function saveForm() {
    var form = $('#bookForm');
    if (!form) return;
    ['name', 'email', 'phone', 'msg'].forEach(function (n) { state.form[n] = form.elements[n].value.trim(); });
  }

  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'bookForm') return;
    e.preventDefault();
    if (!validate(e.target)) return;
    saveForm();
    state.step = 3;
    renderBook();
    $('#bookModal .modal__dialog').scrollTop = 0;
    $('#bookModal .modal__dialog').focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if ($$('.modal').some(function (m) { return !m.hidden; })) closeModals();
      else if (!$('#menu').hidden) { toggleMenu(false); $('#menuBtn').focus(); }
    }
    if (unitOpen && e.key === 'ArrowLeft') galStep(-1);
    if (unitOpen && e.key === 'ArrowRight') galStep(1);
    trapFocus(e);
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1200) toggleMenu(false); });

  /* ---------- Leichte Bewegung: Einblenden beim Scrollen ---------- */
  var revealScan = function () {};
  (function () {
    var root = document.documentElement;
    if (!('IntersectionObserver' in window)) { root.className = root.className.replace(/\bjs\b/, ''); return; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (it) {
        if (!it.isIntersecting) return;
        var el = it.target, g = el.parentNode, step = 0;
        while (g && g !== document.body && !g.hasAttribute('data-rv-group')) g = g.parentNode;
        if (g && g.hasAttribute && g.hasAttribute('data-rv-group')) {
          step = Math.min($$('.rv', g).indexOf(el), 5) * 75;
        }
        el.style.setProperty('--rv-d', step + 'ms');
        el.classList.add('rv--in');
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealScan = function () { $$('.rv:not(.rv--in)').forEach(function (el) { io.observe(el); }); };
  })();

  /* ---------- Start ---------- */
  rememberGerman();
  var q = /[?&]lang=(de|en)/.exec(window.location.search);
  lang = q ? q[1] : (store('jaegerhof-lang') === 'en' ? 'en' : 'de');
  if (q) store('jaegerhof-lang', lang);
  applyLang();
  revealScan();
  onScroll();
})();
