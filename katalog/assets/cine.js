(function () {
  'use strict';
  // Erster Bildschirm: der Film laeuft einfach - stumm, in der Schleife, ohne Ton.
  // (Frueher lief er am Scrollrad; das hielt die Seite oben fest und war am Telefon
  // schwer zu treffen. Jetzt macht JavaScript nur noch drei Dinge: die richtige
  // Fassung waehlen, die Buehnenhoehe setzen und hochkant die Texthoehe messen.)
  var section = document.querySelector('[data-cine]');
  if (!section) return;
  var plate = section.querySelector('[data-cine-plate]');
  var still = section.querySelector('[data-cine-still]');
  var copy = section.querySelector('[data-cine-copy]');
  var header = document.querySelector('.site-header');
  var root = document.documentElement;
  if (!plate) return;

  var portraitQuery = window.matchMedia(section.getAttribute('data-portrait-query') || '(max-aspect-ratio: 85/100)');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var sources = {
    landscape: {
      src: section.getAttribute('data-video-landscape'),
      panel: section.getAttribute('data-panel-landscape') === '1'
    },
    portrait: {
      src: section.getAttribute('data-video-portrait'),
      panel: section.getAttribute('data-panel-portrait') === '1'
    }
  };
  var mode = null;
  var width = 0, height = 0;

  var video = document.createElement('video');
  video.className = 'cine__film';
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = reduced.matches ? 'none' : 'auto';
  video.tabIndex = -1;
  video.setAttribute('muted', '');
  video.setAttribute('loop', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  plate.insertBefore(video, plate.firstChild);

  video.addEventListener('playing', function () { section.classList.add('cine--video-ready'); });
  video.addEventListener('error', function () { section.classList.remove('cine--video-ready'); });

  function play() {
    if (reduced.matches) return;
    var started = video.play();
    if (started && started.catch) started.catch(function () {});
  }

  function load(next) {
    if (next === mode) return;
    mode = next;
    section.classList.remove('cine--video-ready');
    var src = sources[mode].src;
    if (!src || reduced.matches) return;
    video.src = src;
    video.load();
    play();
  }

  // 100svh kennen alte Browser nicht; ein Messklotz liefert denselben Wert zu Fuss.
  var yard = document.createElement('div');
  yard.setAttribute('aria-hidden', 'true');
  yard.style.cssText = 'position:absolute;top:0;left:0;width:0;height:100svh;pointer-events:none;visibility:hidden';
  section.appendChild(yard);
  function screenHeight() {
    var tall = yard.offsetHeight;
    return tall > 100 ? tall : (window.innerHeight || root.clientHeight);
  }

  function measure(force) {
    var w = root.clientWidth;
    var h = screenHeight();
    if (!force && w === width && Math.abs(h - height) < 2) return;
    width = w;
    height = h;
    var head = header ? Math.round(header.getBoundingClientRect().height) : 0;
    var stage = Math.max(320, h - head);
    root.style.setProperty('--cine-hdr', head + 'px');
    root.style.setProperty('--cine-stage', stage + 'px');
    load(portraitQuery.matches ? 'portrait' : 'landscape');
    // Hochkant steht die Schrift ueber dem Film auf Papier. Wie hoch sie baut, weiss
    // nur die Seite: einmal frei messen, den Rest bekommt das Video.
    var space = 0;
    if (sources[mode].panel && copy) {
      copy.style.height = 'auto';
      var inner = copy.firstElementChild;
      space = inner ? Math.ceil(inner.getBoundingClientRect().height) : 0;
      copy.style.height = '';
      space = Math.min(space, Math.round(stage * 0.62));
    }
    root.style.setProperty('--cine-panel-space', space + 'px');
  }

  measure(true);
  section.classList.add('cine--on');
  if (still) still.setAttribute('aria-hidden', 'true');

  var pending = null;
  window.addEventListener('resize', function () {
    if (pending) clearTimeout(pending);
    pending = setTimeout(function () { pending = null; measure(false); }, 120);
  }, {passive: true});
  if (portraitQuery.addEventListener) {
    portraitQuery.addEventListener('change', function () { measure(true); });
  } else if (portraitQuery.addListener) {
    portraitQuery.addListener(function () { measure(true); });
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { measure(true); });
  }

  // Ausserhalb des Bildes braucht niemand einen laufenden Film.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) play(); else video.pause(); });
    }, {threshold: 0}).observe(plate);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) video.pause(); else play();
  });

  // Der Hinweis zum Weiterscrollen gehoert zum Stillstand: beim ersten Scrollen weg.
  var cue = section.querySelector('[data-cine-cue]');
  if (cue) {
    window.addEventListener('scroll', function () {
      var gone = Math.min(1, window.pageYOffset / 180);
      cue.style.opacity = String(1 - gone);
      cue.style.visibility = gone > 0.98 ? 'hidden' : 'visible';
    }, {passive: true});
  }
})();
