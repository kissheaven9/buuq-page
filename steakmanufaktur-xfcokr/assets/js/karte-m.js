/* Speisekarte auf dem Telefon (≤ 760 px), gleich für alle Häuser der Gruppe.
   Oben eine mitlaufende Leiste mit den Hauptkategorien (gefüllte Felder, aktives hervorgehoben),
   darunter nur die gewählte Kategorie und am Ende „Weiter: …“.
   Daten: window.AZ oder window.SM (MENU, MOBILE_CATS, MOBILE_TAGS). Desktop-Karte bleibt unverändert;
   Elemente mit [data-km-hide] blendet das CSS auf dem Telefon aus. */
(function () {
  'use strict';
  var D = window.AZ || window.SM;
  if (!D || !D.MENU) return;
  var MQ = window.matchMedia ? window.matchMedia('(max-width: 760px)') : { matches: false };
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var anchor = document.querySelector('#karte [data-km-hide]');
  if (!anchor) return;

  var CH = {}; D.MENU.forEach(function (c) { CH[c.id] = c; });
  var CATS = (D.MOBILE_CATS || D.MENU.map(function (c) { return { label: c.tab, ch: c.id }; })).map(function (k, i) {
    var c = CH[k.ch], gi = k.g || c.groups.map(function (_, j) { return j; });
    return { i: i, label: k.label, ch: c, groups: gi };
  });
  var TAGS = D.MOBILE_TAGS || { veg: 'vegetarisch', vegan: 'vegan', scharf: 'scharf' };
  var used = {};
  D.MENU.forEach(function (c) { c.groups.forEach(function (g) { g.items.forEach(function (it) { (it.t || []).forEach(function (t) { used[t] = 1; }); }); }); });
  var state = { cat: 0, f: {} };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(p) { return p.toFixed(2).replace('.', ','); }
  function ok(it) {
    var t = it.t || [], f = state.f;
    if (f.veg && t.indexOf('veg') < 0 && t.indexOf('vegan') < 0) return false;
    if (f.vegan && t.indexOf('vegan') < 0) return false;
    if (f.scharf && t.indexOf('scharf') < 0) return false;
    return true;
  }
  function filtering() { return !!(state.f.veg || state.f.vegan || state.f.scharf); }
  function count(cat) {
    return cat.groups.reduce(function (n, j) { return n + cat.ch.groups[j].items.filter(ok).length; }, 0);
  }
  function dish(it) {
    var price;
    if (it.w) price = '<span class="km__w">' + it.w.map(function (w) { return '<span><small>' + esc(w[0]) + '</small> ' + money(w[1]) + '</span>'; }).join('') + '</span>';
    else if (it.p !== undefined) price = '<span class="km__p">' + money(it.p) + '</span>';
    else if (it.ptext) price = '<span class="km__p km__p--txt">' + esc(it.ptext) + '</span>';
    else price = '';
    var tags = (it.t || []).map(function (t) { return '<span class="km__tag km__tag--' + t + '">' + esc(TAGS[t] || t) + '</span>'; }).join('');
    return '<li class="km__dish' + (it.w ? ' km__dish--w' : '') + '"><span class="km__n">' + esc(it.n) + '</span>' + (it.w ? '' : price) +
      (it.d ? '<span class="km__d">' + esc(it.d) + '</span>' : '') + (it.w ? price : '') + (tags ? '<span class="km__tags">' + tags + '</span>' : '') + '</li>';
  }

  var root = document.createElement('div');
  root.className = 'km'; root.setAttribute('data-km', '');
  var chips = Object.keys(TAGS).filter(function (t) { return used[t]; }).map(function (t) {
    return '<button class="chip km__chip" type="button" data-km-f="' + t + '" aria-pressed="false">' + esc(TAGS[t]) + '</button>';
  }).join('');
  root.innerHTML =
    '<nav class="km__bar" aria-label="Kategorien der Speisekarte"><div class="km__track" data-km-track></div></nav>' +
    (chips ? '<div class="km__filters"><span class="km__flabel">Nur anzeigen:</span>' + chips + '</div>' : '') +
    '<div class="km__panel" data-km-panel aria-live="polite"></div>';
  anchor.parentNode.insertBefore(root, anchor);
  var track = root.querySelector('[data-km-track]'), panel = root.querySelector('[data-km-panel]'), bar = root.querySelector('.km__bar');

  function visible() { return CATS.filter(function (c) { return !filtering() || count(c) > 0; }); }
  function renderBar() {
    track.innerHTML = visible().map(function (c) {
      return '<button class="km__pill" type="button" data-km-cat="' + c.i + '" aria-pressed="' + (c.i === state.cat) + '">' + esc(c.label) + '</button>';
    }).join('');
  }
  function renderPanel() {
    var cat = CATS[state.cat], c = cat.ch, many = cat.groups.length > 1;
    var html = '<h3 class="km__title">' + esc(cat.label) + '</h3>';
    if (cat.groups[0] === 0 && c.intro && !filtering()) html += '<p class="km__intro">' + esc(c.intro) + '</p>';
    cat.groups.forEach(function (j) {
      var g = c.groups[j], items = g.items.filter(ok);
      if (!items.length && (filtering() || !g.note)) return;
      if (many || g.h.toLowerCase() !== cat.label.toLowerCase()) html += '<h4 class="km__h">' + esc(g.h) + '</h4>';
      if (g.note && !filtering()) html += '<p class="km__note">' + esc(g.note) + '</p>';
      if (items.length) html += '<ul class="km__list">' + items.map(dish).join('') + '</ul>';
    });
    if (cat.groups[cat.groups.length - 1] === c.groups.length - 1 && c.foot && !filtering()) html += '<p class="km__note">' + esc(c.foot) + '</p>';
    var vis = visible(), k = vis.indexOf(cat), nx = vis[k + 1], pv = vis[k - 1];
    html += '<div class="km__nav">' +
      (pv ? '<button class="km__prev" type="button" data-km-cat="' + pv.i + '" data-km-jump><span aria-hidden="true">←</span> ' + esc(pv.label) + '</button>' : '<span></span>') +
      (nx ? '<button class="km__next" type="button" data-km-cat="' + nx.i + '" data-km-jump>Weiter: ' + esc(nx.label) + ' <span aria-hidden="true">→</span></button>' : '') + '</div>';
    panel.innerHTML = html;
  }
  function centerPill() {
    var b = track.querySelector('[aria-pressed="true"]'); if (!b) return;
    var left = b.offsetLeft - (track.clientWidth - b.offsetWidth) / 2;
    if (track.scrollTo) track.scrollTo({ left: Math.max(0, left), behavior: REDUCED ? 'auto' : 'smooth' }); else track.scrollLeft = left;
  }
  function topOffset() {
    var h = document.querySelector('.header'); return h ? h.getBoundingClientRect().bottom : 0;
  }
  function toStart(force) {
    var y = root.getBoundingClientRect().top;
    var stuck = y < topOffset() + 1;
    if (!stuck && !force) return;
    var target = window.pageYOffset + y - topOffset();
    window.scrollTo({ top: Math.max(0, target), behavior: REDUCED ? 'auto' : 'smooth' });
  }
  function select(i, scroll) {
    state.cat = i; renderBar(); renderPanel(); centerPill();
    if (scroll) toStart(scroll === 'force');
  }
  function setTop() { root.style.setProperty('--km-top', Math.max(0, Math.round(topOffset())) + 'px'); }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-km-cat]');
    if (b) { select(+b.getAttribute('data-km-cat'), b.hasAttribute('data-km-jump') ? 'force' : true); return; }
    var f = e.target.closest('[data-km-f]');
    if (f) {
      var k = f.getAttribute('data-km-f');
      state.f[k] = !state.f[k];
      if (k === 'vegan' && state.f.vegan) state.f.veg = false;
      if (k === 'veg' && state.f.veg) state.f.vegan = false;
      root.querySelectorAll('[data-km-f]').forEach(function (c) { c.setAttribute('aria-pressed', String(!!state.f[c.getAttribute('data-km-f')])); });
      var vis = visible();
      if (vis.indexOf(CATS[state.cat]) < 0 && vis.length) state.cat = vis[0].i;
      select(state.cat, false);
    }
  });

  /* Für „In der Karte ansehen“: Text der Karte merken, um die passende Unterkategorie zu treffen */
  var lastCtx = '';
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-goto-tab]');
    var box = b && b.closest('article, li, .fav, figure');
    var nm = box && box.querySelector('[class*="name"], h3, h4, strong');
    lastCtx = (nm || box) ? (nm || box).textContent.replace(/[\s\u00a0\u202f\u00ad]+/g, ' ').trim() : '';
  }, true);

  window.KarteM = {
    active: function () { return MQ.matches; },
    goto: function (chId) {
      var inCh = CATS.filter(function (k) { return k.ch.id === chId; });
      var low = lastCtx.toLowerCase();
      var c = inCh.filter(function (k) { return low && low.indexOf(k.label.toLowerCase()) >= 0; })[0] || inCh.filter(function (k) {
        return lastCtx && k.groups.some(function (j) { return k.ch.groups[j].items.some(function (it) { var n = it.n.replace(/\s+/g, ' '); return lastCtx.indexOf(n) >= 0 || n.indexOf(lastCtx) >= 0; }); });
      })[0] || inCh[0] || CATS[0];
      state.f = {}; root.querySelectorAll('[data-km-f]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      select(c.i, false);
      var sec = document.getElementById('karte');
      var y = root.getBoundingClientRect().top + window.pageYOffset - topOffset() - 8;
      window.scrollTo({ top: Math.max(0, y), behavior: REDUCED ? 'auto' : 'smooth' });
      return !!sec;
    }
  };
  setTop(); select(0, false);
  window.addEventListener('resize', setTop);
  var tick = false;
  window.addEventListener('scroll', function () { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; setTop(); }); }, { passive: true });
  window.addEventListener('load', setTop);
})();
