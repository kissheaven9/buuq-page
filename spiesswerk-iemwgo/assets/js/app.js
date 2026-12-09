/* SPIESSWERK — Entwurf. Ohne Backend: Reservierung und Verfügbarkeit werden im Browser simuliert. */
(function () {
  'use strict';

  var D = window.SM;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Typografie: kurze Funktionswörter nicht am Zeilenende ---------- */
  var SHORT = 'in|im|an|am|auf|aus|bei|bis|der|die|das|dem|den|des|ein|eine|einem|einen|einer|eines|für|mit|nach|von|vom|vor|zu|zum|zur|und|oder|als|ab|um|so|je|pro|ca|per|wie|ist|es|er|sie|wir|Sie|ich|du|ihr|ob|da|hier|dort|nur|noch|auch|sehr|ganz|' +
    'a|an|at|by|in|of|on|or|to|the|and|for|with|from';
  var TYPO_RE = new RegExp('(^|[\\s(„"\'])(' + SHORT + ')\\s+(?=\\S)', 'g');
  function typo(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA' || p === 'OPTION' || p === 'BUTTON') return NodeFilter.FILTER_REJECT;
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

  /* ---------- Zeit und Öffnungszeiten ---------- */
  var DAYS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var DAYS_SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  function mins(hm) { var p = hm.split(':'); return +p[0] * 60 + +p[1]; }
  function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
  function fmtMoney(n) {
    return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(n);
  }
  function fmtDate(d) {
    return new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }
  function ymd(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function parseYmd(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }

  function windows(h) { var w = [[mins(h.open), mins(h.close)]]; if (h.open2) w.push([mins(h.open2), mins(h.close2)]); return w; }
  function openState(now) {
    var day = now.getDay(), h = D.HOURS[day], m = now.getHours() * 60 + now.getMinutes(), ws = windows(h);
    for (var i = 0; i < ws.length; i++) {
      if (m >= ws[i][0] && m < ws[i][1]) {
        var left = ws[i][1] - m, until = hm(ws[i][1]);
        return left <= 60
          ? { open: true, text: 'Jetzt geöffnet · Küche schließt in ' + left + ' Min', short: 'Schließt in ' + left + ' Min' }
          : { open: true, text: 'Jetzt geöffnet · Küche bis ' + until + ' Uhr', short: 'Geöffnet · bis ' + until };
      }
      if (m < ws[i][0]) return { open: false, text: 'Gerade Pause · wieder ab ' + hm(ws[i][0]) + ' Uhr', short: 'Wieder ab ' + hm(ws[i][0]) };
    }
    var next = D.HOURS[(day + 1) % 7];
    return { open: false, text: 'Jetzt geschlossen · morgen ab ' + next.open + ' Uhr', short: 'Morgen ab ' + next.open };
  }

  function renderStatus() {
    var st = openState(new Date());
    $$('[data-status]').forEach(function (el) {
      el.textContent = el.getAttribute('data-status') === 'short' ? st.short : st.text;
      el.classList.toggle('is-open', st.open);
      el.classList.toggle('is-closed', !st.open);
    });
  }

  function renderHours() {
    var today = new Date().getDay(), order = [1, 2, 3, 4, 5, 6, 0];
    var html = order.map(function (i) {
      var h = D.HOURS[i];
      return '<div' + (i === today ? ' class="is-today"' : '') + '><dt>' + DAYS[i] + '</dt>' +
        '<dd>' + h.open + '–' + h.close + '</dd><dd>' + (h.open2 ? h.open2 + '–' + h.close2 : 'durchgehend') + '</dd></div>';
    }).join('');
    $$('[data-hours]').forEach(function (el) { el.innerHTML = html; });
  }

  /* ---------- Speisekarte ---------- */
  var menuState = { tab: D.MENU[0].id, filters: {} };
  var TAG_LABEL = { veg: 'vegetarisch', vegan: 'vegan', scharf: 'scharf' };

  function itemMatches(it) {
    var t = it.t || [];
    var f = menuState.filters;
    if (f.veg && t.indexOf('veg') < 0 && t.indexOf('vegan') < 0) return false;
    if (f.vegan && t.indexOf('vegan') < 0) return false;
    if (f.scharf && t.indexOf('scharf') < 0) return false;
    return true;
  }
  function tagsHtml(t) {
    return (t || []).map(function (k) { return '<span class="tag tag--' + k + '">' + TAG_LABEL[k] + '</span>'; }).join('');
  }
  function dishHtml(it) {
    var price = '';
    if (it.w) {
      price = '<div class="weights">' + it.w.map(function (w) {
        return '<span>' + esc(w[0]) + '</span><span class="price">' + fmtMoney(w[1]).replace(/\s€/, '') + '</span>';
      }).join('') + '</div>';
    } else if (it.p !== undefined) {
      price = '<span class="price">' + fmtMoney(it.p).replace(/\s€/, '') + '</span>';
    } else if (it.ptext) {
      price = '<span class="price"><small>' + esc(it.ptext) + '</small></span>';
    } else {
      price = '<span class="price"></span>';
    }
    return '<li class="dish"><span class="dish__name">' + esc(it.n) + tagsHtml(it.t) + '</span>' + price +
      (it.d ? '<span class="dish__desc">' + esc(it.d) + '</span>' : '') + '</li>';
  }

  function renderTabs() {
    $('[data-tabs]').innerHTML = D.MENU.map(function (c) {
      var sel = c.id === menuState.tab;
      var n = c.groups.reduce(function (k, g) { return k + g.items.length; }, 0);
      return '<button type="button" role="tab" id="tab-' + c.id + '" aria-selected="' + sel + '" aria-controls="panel-karte" data-tab="' + c.id + '"' +
        (sel ? '' : ' tabindex="-1"') + '><span>' + esc(c.tab) + '</span><small>' + n + '</small></button>';
    }).join('');
  }

  function renderMenu() {
    var cat = D.MENU.filter(function (c) { return c.id === menuState.tab; })[0];
    var panel = $('[data-panel]');
    panel.id = 'panel-karte';
    panel.setAttribute('aria-labelledby', 'tab-' + cat.id);
    var any = false;
    var groups = cat.groups.map(function (g) {
      var items = g.items.filter(itemMatches);
      if (!items.length) return '';
      any = true;
      return '<div class="menu__group"><h4>' + esc(g.h) + '</h4>' +
        (g.note ? '<p class="menu__group-note">' + esc(g.note) + '</p>' : '') +
        '<ul class="dishes">' + items.map(dishHtml).join('') + '</ul></div>';
    }).join('');
    var active = Object.keys(menuState.filters).filter(function (k) { return menuState.filters[k]; }).map(function (k) { return TAG_LABEL[k]; });
    var photos = '';
    panel.innerHTML = '<div class="menu__title"><h3>' + esc(cat.title) + '</h3>' + (cat.intro ? '<p>' + esc(cat.intro) + '</p>' : '') + '</div>' + photos +
      (any ? groups : '<p class="menu__empty">In dieser Kategorie gibt es nichts, das „' + esc(active.join(', ')) + '“ ist. Schauen Sie unter „Vegetarisch &amp; vegan“.</p>') +
      (cat.foot ? '<p class="menu__foot">' + esc(cat.foot) + '</p>' : '');
    typo(panel);
  }

  function initMenu() {
    renderTabs(); renderMenu();
    $('[data-tabs]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]'); if (!b) return;
      menuState.tab = b.getAttribute('data-tab'); renderTabs(); renderMenu();
      b = $('[data-tab="' + menuState.tab + '"]'); b.focus();
      if (typeof b.scrollIntoView === 'function') b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    $('[data-tabs]').addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var ids = D.MENU.map(function (c) { return c.id; });
      var i = ids.indexOf(menuState.tab);
      i = (i + (e.key === 'ArrowRight' ? 1 : ids.length - 1)) % ids.length;
      menuState.tab = ids[i]; renderTabs(); renderMenu(); $('[data-tab="' + menuState.tab + '"]').focus(); e.preventDefault();
    });
    $('[data-filters]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]'); if (!b) return;
      var k = b.getAttribute('data-filter');
      menuState.filters[k] = !menuState.filters[k];
      if (k === 'vegan' && menuState.filters.vegan) menuState.filters.veg = false;
      if (k === 'veg' && menuState.filters.veg) menuState.filters.vegan = false;
      $$('[data-filter]').forEach(function (c) { c.setAttribute('aria-pressed', String(!!menuState.filters[c.getAttribute('data-filter')])); });
      renderMenu();
    });
  }

  /* ---------- Gästefotos ---------- */
  function pic(name, caption, src) {
    return '<figure class="pic"><picture><source type="image/webp" srcset="assets/img/' + name + '.webp">' +
      '<img src="assets/img/' + name + '.jpg" alt="' + esc(caption) + '" loading="lazy"></picture>' +
      '<figcaption>' + esc(caption) + (src ? '<span class="pic__src">' + esc(src) + '</span>' : '') + '</figcaption></figure>';
  }
  function gotoTab(id) {
    if (window.KarteM && window.KarteM.active()) { window.KarteM.goto(id); return; }
    var ch = document.getElementById('k-' + id) || $('#karte');
    if (ch) ch.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Gedruckte Karte: alle Kapitel auf einen Blick (Schreibmaschine, Punktlinien) ---------- */
  var DOODLES = {"burger": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 47c2-20 64-20 66 0z\"/><path d=\"M36 34l3-1M50 30h3M62 34l3 1M44 40l2-1M58 40l2 1\"/><path d=\"M14 54c5-5 9 5 14 0s9 5 14 0s9 5 14 0s9 5 14 0s9 5 14 0\"/><rect x=\"16\" y=\"58\" width=\"68\" height=\"11\" rx=\"5.5\"/><path d=\"M20 69l8 7l8-7\"/><path d=\"M18 74h64c0 9-5 13-12 13H30c-7 0-12-4-12-13z\"/></g></svg>", "chili": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 74c10-30 38-44 56-40c-4 20-26 44-56 40z\"/><path d=\"M78 34c3-9 0-15-6-19\"/><path d=\"M70 30c4 2 8 2 12 0\"/><path d=\"M38 64c8-10 18-16 28-19\"/></g></svg>", "cocktail": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 24h56L50 54z\"/><path d=\"M30 32h40\"/><path d=\"M50 54v28\"/><path d=\"M36 84h28\"/><path d=\"M62 12L46 38\"/><circle cx=\"48\" cy=\"34\" r=\"4\"/></g></svg>", "fries": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M28 48h44l-7 38H35z\"/><path d=\"M34 48l-4-30M42 48l-1-34M50 48V16M58 48l1-32M66 48l4-28\"/><path d=\"M33 60c10 6 24 6 34 0\"/></g></svg>", "flame": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M50 88C30 78 28 58 41 45c2 11 8 14 11 7c4-12-2-22 6-34c12 18 19 34 13 50c-4 12-10 18-21 20z\"/><path d=\"M50 82c-8-4-9-14-3-20c1 5 5 7 7 3c2-5 0-9 3-14c6 9 8 17 5 23c-2 5-6 8-12 8z\"/></g></svg>", "skewer": "<svg viewBox=\"0 0 120 170\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 14h92\"/><path d=\"M60 14v12\"/><circle cx=\"60\" cy=\"31\" r=\"5\"/><path d=\"M60 36v122\"/><path d=\"M60 158l-3 6M60 158l3 6\"/><rect x=\"47\" y=\"46\" width=\"26\" height=\"18\" rx=\"5\"/><circle cx=\"60\" cy=\"74\" r=\"8\"/><path d=\"M44 88c6-5 26-5 32 0c-6 5-26 5-32 0z\"/><rect x=\"46\" y=\"98\" width=\"28\" height=\"20\" rx=\"6\"/><path d=\"M48 128c4-6 20-6 24 0c-4 6-20 6-24 0z\"/><circle cx=\"60\" cy=\"143\" r=\"7\"/></g></svg>"};
  var CH_DOODLE = {"vorspeisen": "chili", "spiesse": "skewer", "steaks": "burger", "vegan": "fries", "dessert": "cocktail"};
  function carteRow(it) {
    var price = it.w ? it.w.map(function (w) { return '<span class="cw"><small>' + esc(w[0]) + '</small> ' + money(w[1]) + '</span>'; }).join('')
      : (it.p !== undefined ? money(it.p) : '');
    return '<li class="cr"><div class="cr__line"><span class="cr__name">' + esc(it.n) + tagsHtml(it.t) + '</span><i class="cr__dots"></i><span class="cr__price">' + price + '</span></div>' +
      (it.d ? '<p class="cr__desc">' + esc(it.d) + '</p>' : '') + '</li>';
  }
  function renderCarte() {
    var box = $('[data-carte]'); if (!box) return;
    var any = false;
    box.innerHTML = D.MENU.map(function (cat) {
      var groups = cat.groups.map(function (g) {
        var items = g.items.filter(itemMatches);
        if (!items.length) return '';
        any = true;
        return '<div class="cg"><h4>' + esc(g.h) + '</h4>' + (g.note ? '<p class="cg__note">' + esc(g.note) + '</p>' : '') + '<ul>' + items.map(carteRow).join('') + '</ul></div>';
      }).join('');
      if (!groups) return '';
      return '<section class="ch" id="k-' + cat.id + '"><header class="ch__head"><span class="dd">' + (DOODLES[CH_DOODLE[cat.id]] || '') + '</span><h3>' + esc(cat.title) + '</h3>' +
        (cat.intro ? '<p class="mono">' + esc(cat.intro) + '</p>' : '') + '</header><div class="ch__cols">' + groups + '</div></section>';
    }).join('') || '<p class="menu__empty">Keine Gerichte mit diesem Filter.</p>';
    $('[data-jump]').innerHTML = D.MENU.map(function (c) { return '<a href="#k-' + c.id + '">' + esc(c.tab) + '</a>'; }).join('');
    typo(box);
  }
  function initCarte() {
    renderCarte();
    $('[data-filters]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]'); if (!b) return;
      var k = b.getAttribute('data-filter');
      menuState.filters[k] = !menuState.filters[k];
      if (k === 'vegan' && menuState.filters.vegan) menuState.filters.veg = false;
      if (k === 'veg' && menuState.filters.veg) menuState.filters.vegan = false;
      $$('[data-filter]').forEach(function (c) { c.setAttribute('aria-pressed', String(!!menuState.filters[c.getAttribute('data-filter')])); });
      renderCarte();
    });
    $('[data-jump]').addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return; e.preventDefault();
      var el = document.querySelector(a.getAttribute('href')); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- Ladebild + Bild-Enthüllung wie Fabbrica ---------- */
  function initLoader() {
    var L = document.getElementById('loader'), root = document.documentElement, t0 = Date.now(), done = false;
    function finish() {
      if (done) return; done = true;
      root.classList.add('is-loaded');
      if (L) setTimeout(function () { L.hidden = true; }, 700);
    }
    if (!L || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) { finish(); return; }
    function later() { setTimeout(finish, Math.max(0, 1600 - (Date.now() - t0))); }
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
    setTimeout(finish, 4000);
    L.addEventListener('click', finish);
  }
  function initImgReveal() {
    var els = $$('.u-img');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (e) { if (!e.classList.contains('hero__photo')) io.observe(e); });
  }
  function renderFavs() {
    var box = $('[data-favs]'); if (!box) return;
    box.innerHTML = D.FAVS.map(function (f) {
      return '<li><span class="sk-name">' + esc(f.n) + ' <small>' + esc(f.w) + '</small></span><span class="sk-price">' + esc(f.p) + '</span><span class="sk-desc">' + esc(f.d) + '</span></li>';
    }).join('');
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-goto-tab]'); if (b) { e.preventDefault(); gotoTab(b.getAttribute('data-goto-tab')); }
  });

  /* ---------- Mittagskarte ---------- */
  function renderLunch() {
    var L = D.LUNCH; if (!L || !$('[data-lunch]')) return;
    var today = new Date().getDay();
    $('[data-lunch-from]').textContent = L.validFrom;
    $('[data-lunch-prices]').innerHTML = L.prices.map(function (p) {
      return '<li><span>' + esc(p[0]) + (p[2] ? ' <small>(' + esc(p[2]) + ')</small>' : '') + '</span><b>' + esc(p[1]) + ' €</b></li>';
    }).join('');
    $('[data-lunch]').innerHTML = L.days.map(function (d, i) {
      var isToday = (i + 1) === today;
      return '<li class="lunch__day' + (isToday ? ' is-today' : '') + '"><h3>' + d.d + (isToday ? ' <small>heute</small>' : '') + '</h3>' +
        '<p><span class="mono lbl">Burger</span>' + esc(d.burger) + '</p><p><span class="mono lbl">Gericht</span>' + esc(d.dish) + '</p>' +
        '<p><span class="mono lbl">' + TAG_LABEL[d.vegTag] + '</span>' + esc(d.veg) + '</p></li>';
    }).join('');
  }

  /* ---------- Reservierung (Simulation) ---------- */
  var book = { date: null, time: null };
  var TODAY = (function () { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); })();

  function hash(n) { return ((n * 2654435761) >>> 0) >>> 8; }
  function dayIdx(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  /* deterministisch „ausgebucht“: Fr/Sa-Abend häufiger, große Gruppen öfter */
  function slotFull(d, m, guests) {
    var wd = d.getDay(), evening = m >= mins('18:30') && m <= mins('20:00');
    var base = (wd === 5 || wd === 6) && evening ? 2 : evening ? 4 : 8;
    if (guests >= 6) base = Math.max(2, base - 2);
    return hash(dayIdx(d) * 97 + m) % base === 0;
  }
  function slotsFor(d) {
    var h = D.HOURS[d.getDay()], out = [];
    windows(h).forEach(function (w) { for (var m = w[0]; m <= w[1] - (D.LAST_SLOT_BEFORE_CLOSE || 30); m += 30) out.push(m); });
    return out;
  }

  function renderSlots() {
    var box = $('[data-slots]');
    var guests = +$('#b-guests').value;
    if (!book.date) { box.innerHTML = '<p class="slots__msg">Bitte zuerst ein Datum wählen.</p>'; return; }
    var d = parseYmd(book.date);
    if (d < TODAY) { box.innerHTML = '<p class="slots__msg">Das Datum liegt in der Vergangenheit.</p>'; return; }
    var now = new Date();
    var sameDay = ymd(d) === ymd(TODAY);
    if (sameDay && now.getHours() * 60 + now.getMinutes() >= mins(D.SAME_DAY_UNTIL)) {
      box.innerHTML = '<p class="slots__msg">Für heute Abend nehmen wir nach ' + D.SAME_DAY_UNTIL + ' Uhr Reservierungen nur telefonisch an: <a href="' + D.PHONE_HREF + '">' + D.PHONE + '</a>. ' +
        'Online geht es ab morgen: <button class="slots__link" type="button" data-morgen>Morgen wählen</button></p>';
      book.time = null; return;
    }
    if (guests > 8) {
      box.innerHTML = '<p class="slots__msg">Ab neun Personen reservieren wir gern persönlich: <a href="' + D.PHONE_HREF + '">' + D.PHONE + '</a>.</p>';
      book.time = null; return;
    }
    var nowM = now.getHours() * 60 + now.getMinutes();
    var list = slotsFor(d);
    var html = list.map(function (m) {
      var past = sameDay && m < nowM + 60;
      var full = slotFull(d, m, guests);
      var dis = past || full;
      var sel = book.time === m;
      return '<button class="slot" type="button" aria-pressed="' + sel + '" data-slot="' + m + '"' + (dis ? ' disabled' : '') +
        (full ? ' title="ausgebucht"' : '') + '>' + hm(m) + '</button>';
    }).join('');
    var freeCount = list.filter(function (m) { return !(sameDay && m < nowM + 60) && !slotFull(d, m, guests); }).length;
    if (!freeCount) html += '<p class="slots__msg">An diesem Tag ist online nichts mehr frei – rufen Sie uns an: <a href="' + D.PHONE_HREF + '">' + D.PHONE + '</a>.</p>';
    else html += '<p class="slots__msg">Durchgestrichen = ausgebucht. Tisch bleibt 15 Minuten nach der gewählten Zeit reserviert.</p>';
    box.innerHTML = html;
    if (book.time !== null && !$('[data-slot="' + book.time + '"]:not([disabled])', box)) book.time = null;
    renderSummary();
  }

  function renderSummary() {
    var s = $('[data-summary]');
    if (book.date && book.time !== null) {
      s.textContent = fmtDate(parseYmd(book.date)) + ', ' + hm(book.time) + ' Uhr, ' + $('#b-guests').value + ' ' + (+$('#b-guests').value === 1 ? 'Person' : 'Personen');
    } else s.textContent = '';
  }

  function setErr(name, msg) {
    var err = $('#e-' + name), field = err && err.closest('.field');
    if (!err) return;
    if (msg) { err.textContent = msg; err.hidden = false; field.classList.add('is-invalid'); }
    else { err.hidden = true; field.classList.remove('is-invalid'); }
  }

  function validate() {
    var ok = true;
    function check(name, cond, msg) { setErr(name, cond ? '' : msg); if (!cond) ok = false; }
    var guests = +$('#b-guests').value;
    check('date', !!book.date && parseYmd(book.date) >= TODAY, 'Bitte ein Datum ab heute wählen.');
    check('guests', guests >= 1 && guests <= 8, 'Ab neun Personen bitte telefonisch reservieren.');
    check('time', book.time !== null, 'Bitte eine Uhrzeit wählen.');
    check('name', $('#b-name').value.trim().length >= 2, 'Bitte Ihren Namen eintragen.');
    check('phone', /^[+0-9][0-9 \/()-]{5,}$/.test($('#b-phone').value.trim()), 'Bitte eine Telefonnummer eintragen.');
    check('mail', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#b-mail').value.trim()), 'Bitte eine gültige E-Mail-Adresse eintragen.');
    check('consent', $('#b-consent').checked, 'Bitte stimmen Sie der Verarbeitung zu.');
    return ok;
  }

  function initBook() {
    var dateEl = $('#b-date');
    dateEl.min = ymd(TODAY);
    var max = new Date(TODAY.getFullYear(), TODAY.getMonth() + 3, TODAY.getDate());
    dateEl.max = ymd(max);
    function onDate() { if (book.date === (dateEl.value || null)) return; book.date = dateEl.value || null; book.time = null; setErr('date', ''); renderSlots(); }
    dateEl.addEventListener('change', onDate); dateEl.addEventListener('input', onDate);
    $('[data-slots]').addEventListener('click', function (e) {
      if (!e.target.closest('[data-morgen]')) return;
      var tm = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 1); dateEl.value = ymd(tm); onDate();
    });
    $('#b-guests').addEventListener('change', function () { setErr('guests', ''); renderSlots(); });
    $('[data-slots]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-slot]'); if (!b || b.disabled) return;
      book.time = +b.getAttribute('data-slot'); setErr('time', '');
      $$('[data-slot]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.getAttribute('data-slot') === book.time)); });
      renderSummary();
    });
    ['name', 'phone', 'mail'].forEach(function (k) { $('#b-' + k).addEventListener('input', function () { setErr(k, ''); }); });
    $('#b-consent').addEventListener('change', function () { setErr('consent', ''); });
    renderSlots();

    $('#bookForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) {
        var first = $('.field.is-invalid');
        if (first) { var f = $('input, select, button', first); if (f) f.focus(); }
        return;
      }
      var guests = +$('#b-guests').value;
      $('#okBody').innerHTML =
        '<p>Vielen Dank, ' + esc($('#b-name').value.trim()) + '. Wir haben Ihre Anfrage erhalten und bestätigen die Reservierung per E-Mail an ' + esc($('#b-mail').value.trim()) + '.</p>' +
        '<dl><dt>Datum</dt><dd>' + esc(fmtDate(parseYmd(book.date))) + '</dd><dt>Uhrzeit</dt><dd>' + hm(book.time) + ' Uhr</dd>' +
        '<dt>Personen</dt><dd>' + guests + '</dd>' + ($('#b-note').value.trim() ? '<dt>Anmerkung</dt><dd>' + esc($('#b-note').value.trim()) + '</dd>' : '') + '</dl>' +
        '<p class="modal__note">Dies ist eine Vorschau der neuen Website. Es wurde kein Tisch reserviert und keine Daten wurden gesendet.</p>';
      closeModal($('#bookModal'));
      openModal($('#okModal'));
      $('#bookForm').reset(); book.date = null; book.time = null; renderSlots();
    });
  }

  /* ---------- Modal ---------- */
  /* Jede „Reservieren“-Schaltfläche öffnet das Formular als Fenster (Olga, 04.12.2026) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#reservieren"]'); if (!a) return;
    e.preventDefault();
    var nav = document.getElementById('nav'), burger = document.querySelector('.burger');
    if (nav && nav.classList.contains('is-open') && burger) burger.click();
    openModal(document.getElementById('bookModal'));
  });
  var lastFocus = null;
  function openModal(m) {
    lastFocus = document.activeElement;
    m.hidden = false; document.body.style.overflow = 'hidden';
    var dlg = $('.modal__dialog', m); dlg.focus();
  }
  function closeModal(m) {
    m.hidden = true; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var m = e.target.closest('.modal'); if (!m) return;
    if (e.target.closest('[data-close]') || e.target === m) closeModal(m);
  });
  document.addEventListener('keydown', function (e) {
    var m = $('.modal:not([hidden])'); if (!m) return;
    if (e.key === 'Escape') { closeModal(m); return; }
    if (e.key === 'Tab') {
      var f = $$('button, [href], input, select, textarea', m).filter(function (x) { return !x.disabled; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === $('.modal__dialog', m))) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });

  /* ---------- Navigation ---------- */
  function initNav() {
    var burger = $('.burger'), nav = $('#nav');
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && nav.classList.contains('is-open')) burger.click();
    });
    var links = $$('.nav a[href^="#"]'), sections = links.map(function (a) { return $(a.getAttribute('href')); });
    if ('IntersectionObserver' in window) {
      var current = null;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) current = en.target.id; });
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
      sections.forEach(function (s) { if (s) io.observe(s); });
    }
  }

  /* ---------- Karte (nur nach Klick) ---------- */
  function loadMap() {
    var box = $('#map');
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'assets/vendor/leaflet/leaflet.css';
    document.head.appendChild(css);
    var js = document.createElement('script'); js.src = 'assets/vendor/leaflet/leaflet.js';
    js.onload = function () {
      var Lf = window.L, pos = [48.3707, 10.8931];
      box.style.position = 'relative'; box.innerHTML = '<div class="map__canvas" id="mapCanvas"></div>' +
        '<a class="map__link" style="right:12px;bottom:12px;z-index:500;background:#fff;padding:6px 12px" target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=48.3707&mlon=10.8931#map=17/48.3707/10.8931">Größere Karte</a>';
      Lf.Icon.Default.imagePath = 'assets/vendor/leaflet/images/';
      var map = Lf.map('mapCanvas', { scrollWheelZoom: false }).setView(pos, 16);
      Lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
      Lf.marker(pos).addTo(map).bindPopup('<b>SPIESSWERK</b><br>Ludwigstraße 21, 86152 Augsburg').openPopup();
    };
    document.body.appendChild(js);
  }

  /* ---------- Fleisch, Bar, Wein ---------- */
  var ROMAN = ['I', 'II', 'III', 'IV', 'V'];
  function renderOrigins() {
    var box = $('[data-origins]'); if (!box) return;
    box.innerHTML = D.ORIGINS.map(function (o, i) {
      return '<li class="rv"><span class="origin__num">' + ROMAN[i] + '</span><span class="origin__name">' + esc(o.n) + '</span>' +
        '<span class="origin__meta">' + esc(o.where) + ' · ' + esc(o.how) + '</span><p>' + esc(o.d) + '</p></li>';
    }).join('');
  }
  function money(n) { return fmtMoney(n).replace(/\s€/, ''); }
  function renderBar() {
    var b = $('[data-bar]'), w = $('[data-wine]');
    if (b) b.innerHTML = D.BAR.map(function (x) {
      return '<li><b>' + esc(x.n) + (x.sig ? '<i class="sig">Signature</i>' : '') + '</b><span class="price">' + money(x.p) + '</span><span>' + esc(x.d) + '</span></li>';
    }).join('');
    if (w) w.innerHTML = D.WINE.map(function (x) {
      return '<li><b>' + esc(x.n) + '</b><span class="price">' + money(x.p) + '</span><span>' + esc(x.c) + ' · ' + esc(x.o) + '</span></li>';
    }).join('');
  }

  /* ---------- Kopfzeile ---------- */
  function initHeader() {
    var h = $('.header'), nav = $('#nav');
    function on() { h.classList.toggle('is-scrolled', window.scrollY > 40); }
    function sync() { setTimeout(function () { h.classList.toggle('menu-open', nav.classList.contains('is-open')); }, 0); }
    on(); window.addEventListener('scroll', on, { passive: true });
    $('.burger').addEventListener('click', sync);
    nav.addEventListener('click', sync);
  }

  /* ---------- Credo: Wort für Wort beim Scrollen ---------- */
  function initCredo() {
    var p = $('[data-reveal]'); if (!p) return;
    var text = p.textContent.trim();
    p.setAttribute('aria-label', text);
    p.innerHTML = text.split(/\s+/).map(function (w) { return '<span class="w" aria-hidden="true">' + esc(w) + '</span>'; }).join(' ');
    var spans = $$('.w', p);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { p.classList.add('is-static'); return; }
    var ticking = false;
    function update() {
      ticking = false;
      var r = p.getBoundingClientRect(), vh = window.innerHeight;
      /* 0: Absatz kommt unten ins Bild · 1: Absatz hat die obere Bildhälfte erreicht */
      var prog = (vh * 0.9 - r.top) / (vh * 0.55 + r.height * 0.4);
      prog = Math.max(0, Math.min(1, prog));
      var n = Math.round(prog * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle('is-on', i < n); });
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    update(); window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req);
  }

  /* ---------- Sanftes Einblenden ---------- */
  function initReveal() {
    if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      $$('.rv').forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    $$('.section__head, .fav, .score, .quote, .voucher, .houses__list li, .mosaic .pic, .terrace .pic, .events__pic, .origin__pic').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add('rv');
    });
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (el) { io.observe(el); });
  }

  /* ---------- Kürzere Spalte fährt mit ---------- */
  function initStick() {
    var els = $$('.stick'); if (!els.length) return;
    var HEAD = 92, GAP = 24;
    function fit() {
      var vh = window.innerHeight;
      els.forEach(function (el) {
        var h = el.offsetHeight;
        el.style.top = (h + HEAD + GAP > vh ? Math.round(vh - h - GAP) : HEAD) + 'px';
      });
    }
    fit(); window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    $$('.stick img').forEach(function (i) { if (!i.complete) i.addEventListener('load', fit); });
  }

  /* ---------- Start ---------- */

  renderStatus(); renderHours(); setInterval(renderStatus, 60000);
  initLoader(); initImgReveal(); initCarte(); renderFavs(); renderLunch(); renderOrigins(); renderBar(); initBook(); initNav(); initHeader(); initCredo(); initReveal(); initStick();
  var ml = $('#mapLoad'); if (ml) ml.addEventListener('click', loadMap);
  typo(document.body);
})();
