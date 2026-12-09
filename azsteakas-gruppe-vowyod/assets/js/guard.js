/* Entwurfsschutz: läuft nur auf den freigegebenen Adressen und bis zum Ablaufdatum.
   Gespeicherte Kopien oder fremde Server zeigen nur einen Hinweis. */
(function () {
  'use strict';
  var EXPIRES = '2027-01-15';
  var HOSTS = ['buuq.de', 'www.buuq.de', 'kissheaven9.github.io'];
  var l = window.location, ok;
  if (l.protocol === 'file:') ok = /\/buuq-page\//.test(decodeURIComponent(l.pathname));
  else ok = HOSTS.indexOf(l.hostname) >= 0;
  var expired = new Date() > new Date(EXPIRES + 'T23:59:59');
  if (ok && !expired) {
    document.documentElement.classList.add('is-draft');
    document.addEventListener('contextmenu', function (e) { if (e.target.closest('img, picture')) e.preventDefault(); });
    document.addEventListener('dragstart', function (e) { if (e.target.closest('img')) e.preventDefault(); });
    return;
  }
  var st = document.createElement('style');
  st.textContent = 'body>*{display:none!important}body{margin:0;background:#1b1410}';
  document.head.appendChild(st);
  document.addEventListener('DOMContentLoaded', function () {
    var box = document.createElement('div');
    box.setAttribute('style', 'display:flex!important;min-height:100vh;align-items:center;justify-content:center;padding:24px;font:16px/1.6 Georgia,serif;color:#efe6d6;text-align:center');
    box.innerHTML = '<div><p style="letter-spacing:.2em;text-transform:uppercase;font-size:12px;opacity:.7">Geschützte Vorschau</p>' +
      '<p style="font-size:22px">' + (expired ? 'Diese Vorschau ist abgelaufen.' : 'Diese Vorschau ist nur unter der freigegebenen Adresse verfügbar.') + '</p>' +
      '<p style="opacity:.7">Entwurf © ATREA GmbH · BUUQ – Nutzung erst nach Vertragsschluss.</p></div>';
    document.body.appendChild(box);
  });
})();
