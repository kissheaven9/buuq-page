/* Sprachwechsel ohne Neuladen: data-i18n (Inhalt), data-i18n-attr (Attribute), data-i18n-title (Titel). */
(function () {
  'use strict';
  var T = window.LC_I18N || {};
  var LANGS = ['ru', 'de', 'en'];
  var STORE = 'lc_lang';

  function apply(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'ru';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var row = T[el.getAttribute('data-i18n')];
      if (row && row[lang] != null) el.innerHTML = row[lang];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split('|').forEach(function (pair) {
        var cut = pair.indexOf('=');
        if (cut < 1) return;
        var row = T[pair.slice(cut + 1)];
        if (row && row[lang] != null) el.setAttribute(pair.slice(0, cut), row[lang]);
      });
    });
    var titleKey = document.documentElement.getAttribute('data-i18n-title');
    if (titleKey && T[titleKey] && T[titleKey][lang]) document.title = T[titleKey][lang];
    document.querySelectorAll('[data-lang-btn]').forEach(function (button) {
      if (button.getAttribute('data-lang-btn') === lang) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    try { localStorage.setItem(STORE, lang); } catch (error) {}
    document.dispatchEvent(new CustomEvent('lc:lang', {detail: lang}));
  }

  var fromUrl = (location.search.match(/[?&]lang=([a-z]{2})/i) || [])[1];
  var saved = null;
  try { saved = localStorage.getItem(STORE); } catch (error) {}
  var browser = (navigator.language || '').slice(0, 2).toLowerCase();
  var initial = (fromUrl || saved || (LANGS.indexOf(browser) !== -1 ? browser : 'ru')).toLowerCase();
  apply(LANGS.indexOf(initial) !== -1 ? initial : 'ru');

  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-lang-btn]');
    if (!button) return;
    event.preventDefault();
    apply(button.getAttribute('data-lang-btn'));
  });

  window.__lcLang = apply;
})();
