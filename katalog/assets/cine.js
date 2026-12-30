/* Kinematischer Startbildschirm.
   Das Video laeuft nicht von selbst: der Scroll-Fortschritt in der Hero-Sektion ist die
   Abspielposition. Danach wandert das Video in die Karte "Automobile" (geteiltes Element).
   Ohne JavaScript, bei prefers-reduced-motion oder im Datensparmodus bleibt das Standbild.

   Stellschrauben stehen in TUNING: Scroll-Weg (Dauer), Glaettung, Ein- und Ausblenden. */
(function () {
  'use strict';

  var TUNING = {
    scrubLandscape: 2.0,   // Scroll-Weg fuer das Video, in Hoehen des ersten Bildschirms
    scrubPortrait: 1.2,    // auf dem Telefon kuerzer
    landingGap: 24,        // Abstand Header -> Karte am Ende des Uebergangs (px)
    ease: 0.14,            // Glaettung je Bild: kleiner = weicher, traeger
    cueOut: 0.1,           // Anteil des Scroll-Wegs, bis der Scroll-Hinweis weg ist
    gateIn: [0.45, 0.9],   // Uhren-Karte blendet in diesem Abschnitt des Uebergangs auf
    photoIn: [0.84, 0.9],  // Standbild der Automobil-Karte (liegt da unter dem Video)
    videoOut: [0.9, 1],    // Video blendet in die Karte aus
    maxZoom: 1.45          // hoechstens so viel Breite wegschneiden
                           // (1.45 = mindestens 69 % des Bildes bleibt sichtbar)
  };

  var section = document.querySelector('[data-cine]');
  if (!section) return;
  var plate = section.querySelector('[data-cine-plate]');
  var still = section.querySelector('[data-cine-still]');
  var copy = section.querySelector('[data-cine-copy]');
  var cue = section.querySelector('[data-cine-cue]');
  var header = document.querySelector('.site-header');
  var target = document.querySelector('[data-cine-target]');
  var root = document.documentElement;
  // Ohne Uebergabe an die Karte gibt es kein Ziel - der erste Bildschirm laeuft trotzdem.
  if (!plate) return;

  if (/[?&]herotext=html/.test(location.search) && copy) {
    copy.classList.remove('screen-reader-text');
    copy.classList.add('cine__copy--shown');
    section.classList.add('cine--copy-in');
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var connection = navigator.connection || navigator.webkitConnection || {};
  var thrifty = connection.saveData === true || /(^|-)2g$/.test(connection.effectiveType || '');
  if (reduced.matches || thrifty || !('IntersectionObserver' in window)) return;

  // Uebergabe an die Karte: 0 = das Video laeuft nur am Scroll und zieht dann
  // mit der Seite weiter, ohne in die Kachel zu fahren.
  var handover = section.getAttribute('data-handover') !== '0';
  var portraitQuery = window.matchMedia(section.getAttribute('data-portrait-query') || '(max-aspect-ratio: 85/100)');
  // fill: 0 = Bild ganz zu sehen (Raender bleiben), 1 = Bildschirm gefuellt (seitlich beschnitten)
  var sources = {
    portrait: {src: section.getAttribute('data-video-portrait'), rect: numbers(section.getAttribute('data-rect-portrait')),
               fill: Number(section.getAttribute('data-fill-portrait')) || 0, ar: 9 / 16,
               panel: Number(section.getAttribute('data-panel-portrait')) || 0},
    landscape: {src: section.getAttribute('data-video-landscape'), rect: numbers(section.getAttribute('data-rect-landscape')),
                fill: Number(section.getAttribute('data-fill-landscape')) || 0, ar: 1440 / 615,
                panel: Number(section.getAttribute('data-panel-landscape')) || 0}
  };

  function numbers(value) {
    var parts = (value || '0 0 1 1').split(/\s+/).map(Number);
    return parts.length === 4 && parts.every(function (n) { return isFinite(n); }) ? parts : [0, 0, 1, 1];
  }
  function clamp(value, low, high) { return value < low ? low : (value > high ? high : value); }
  function span(value, from, to) { return clamp((value - from) / (to - from), 0, 1); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function round(value) { return Math.round(value * 100) / 100; }

  var frame = document.createElement('div');
  frame.className = 'cine-frame';
  frame.setAttribute('aria-hidden', 'true');
  var video = document.createElement('video');
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.preload = 'auto';
  video.tabIndex = -1;
  frame.appendChild(video);
  document.body.appendChild(frame);

  // 100svh = Bildschirm mit eingeblendeter Adressleiste. Daran bleibt die Buehne haengen,
  // damit das Bild nicht springt, wenn das Telefon die Leiste beim Scrollen ausblendet.
  var yardstick = document.createElement('div');
  yardstick.style.cssText = 'position:absolute;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
  document.body.appendChild(yardstick);
  function screenHeight() {
    var h = yardstick.offsetHeight;
    return h > 200 ? h : window.innerHeight;
  }

  var mode = '';
  var ready = false;
  var scrubEnd = 0;
  var box = {x: 0, y: 0, w: 0, h: 0};   // das ganze Videobild (bei "cover" groesser als der Bildschirm)
  var view = {x: 0, y: 0, w: 0, h: 0};  // was davon am Anfang zu sehen ist
  var geometry = {header: 0, stage: 0, scrub: 0, hand: 0, width: 0, height: 0, space: 0};
  var smooth = 0;
  var running = false;
  var inView = false;
  var visible = false;
  var dead = false;
  var patience = 0;

  function load(next) {
    if (mode === next) return;
    mode = next;
    ready = false;
    smooth = 0;
    // Erst laden, wenn die Seite steht: das Video soll nichts anderes ausbremsen.
    var start = function () {
      if (mode !== next) return;
      video.removeAttribute('src');
      video.src = sources[next].src;
      video.load();
      clearTimeout(patience);
      patience = setTimeout(function () { if (!ready) giveUp(); }, 12000);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, {once: true});
  }

  // Kommt das Video nicht, bleibt das Standbild stehen und der lange Scrollweg entfaellt.
  function giveUp() {
    section.classList.remove('cine--on');
    show(false);
    if (still) { still.style.opacity = ''; section.classList.remove('cine--video-ready'); }
    root.style.removeProperty('--cine-scrub');
    root.style.removeProperty('--cine-hand');
    root.style.setProperty('--cine-gate', '1');
    root.style.setProperty('--cine-photo', '1');
    if (cue) { cue.style.opacity = ''; cue.style.visibility = ''; }
    inView = false;
    dead = true;
  }

  video.addEventListener('error', function () { if (!ready) giveUp(); });

  video.addEventListener('loadeddata', function () {
    if (dead) return;
    ready = true;
    clearTimeout(patience);
    scrubEnd = Math.max(0, (video.duration || 10) - 1 / 24);
    if (still) { still.style.opacity = '0'; section.classList.add('cine--video-ready'); }
    // iOS zeichnet Einzelbilder erst, wenn das Video einmal gelaufen ist.
    var started = video.play();
    if (started && started.then) started.then(function () { video.pause(); }).catch(function () {});
    else video.pause();
    tick();
  });

  function measure(force) {
    var width = root.clientWidth;
    var height = screenHeight();
    if (!force && width === geometry.width && Math.abs(height - geometry.height) < 2) return false;
    geometry.width = width;
    geometry.height = height;
    geometry.header = header ? Math.round(header.getBoundingClientRect().height) : 0;
    geometry.stage = Math.max(320, height - geometry.header);
    var portrait = portraitQuery.matches;
    geometry.scrub = Math.round(geometry.stage * (portrait ? TUNING.scrubPortrait : TUNING.scrubLandscape));
    geometry.hand = handover ? Math.max(260, Math.round(geometry.stage - TUNING.landingGap)) : 0;
    root.style.setProperty('--cine-hdr', geometry.header + 'px');
    root.style.setProperty('--cine-stage', geometry.stage + 'px');
    root.style.setProperty('--cine-scrub', geometry.scrub + 'px');
    root.style.setProperty('--cine-hand', geometry.hand + 'px');
    load(portrait ? 'portrait' : 'landscape');
    var ratio = (video.videoWidth && video.videoHeight) ? video.videoWidth / video.videoHeight : sources[mode].ar;
    var fill = sources[mode].fill;
    // Im Panel-Modus steht die Schrift ueber dem Video auf Papier. Wie hoch sie baut,
    // weiss nur die Seite selbst: einmal frei messen, dann bekommt das Video den Rest.
    var space = 0;
    if (sources[mode].panel && copy) {
      root.style.setProperty('--cine-copy-left', '0px');
      root.style.setProperty('--cine-copy-width', width + 'px');
      root.style.setProperty('--cine-copy-top', geometry.header + 'px');
      copy.style.height = 'auto';
      var inner = copy.firstElementChild;
      space = inner ? Math.ceil(inner.getBoundingClientRect().height) : 0;
      copy.style.height = '';
      space = Math.min(space, Math.round(geometry.stage * 0.55));
      root.style.setProperty('--cine-copy-height', space + 'px');
    }
    geometry.space = space;
    root.style.setProperty('--cine-panel-space', space + 'px');
    var fieldTop = geometry.header + space;
    var fieldH = Math.max(200, geometry.stage - space);
    var inside = Math.min(width, fieldH * ratio);     // ganz im Bild
    var filling = Math.max(width, fieldH * ratio);    // Feld gefuellt
    var w = Math.min(inside + (filling - inside) * fill, width * TUNING.maxZoom);
    var h = w / ratio;
    box = {x: (width - w) / 2, y: fieldTop + (fieldH - h) / 2, w: w, h: h};
    // Sichtbar ist, was Videobild und Buehne gemeinsam haben: bei "cover" die ganze
    // Buehne, bei "contain" (und bei gedeckeltem Zoom) das Bild mit schmalem Rand.
    view = {
      x: Math.max(box.x, 0),
      y: Math.max(box.y, fieldTop),
      w: Math.min(box.x + w, width) - Math.max(box.x, 0),
      h: Math.min(box.y + h, fieldTop + fieldH) - Math.max(box.y, fieldTop)
    };
    frame.style.left = box.x + 'px';
    frame.style.top = box.y + 'px';
    frame.style.width = w + 'px';
    frame.style.height = h + 'px';
    root.style.setProperty('--cine-view-top', Math.round(view.y) + 'px');
    root.style.setProperty('--cine-view-height', Math.round(view.h) + 'px');
    root.style.setProperty('--cine-view-left', Math.round(view.x) + 'px');
    root.style.setProperty('--cine-view-width', Math.round(view.w) + 'px');
    if (!sources[mode].panel) {
      // Quer haengt der Textkasten am Videobild.
      root.style.setProperty('--cine-copy-top', Math.round(view.y) + 'px');
      root.style.setProperty('--cine-copy-height', Math.round(view.h) + 'px');
      root.style.setProperty('--cine-copy-left', Math.round(view.x) + 'px');
      root.style.setProperty('--cine-copy-width', Math.round(view.w) + 'px');
    }
    if (cue) cue.style.bottom = Math.max(14, Math.round(height - (view.y + view.h) + 24)) + 'px';
    return true;
  }

  function show(state) {
    if (visible === state) return;
    visible = state;
    frame.style.visibility = state ? 'visible' : 'hidden';
    // Die Schrift liegt fest am Bildschirm. Springt die Seite in einem Satz an den
    // Film vorbei, bleibt sie sonst stehen und liegt ueber dem naechsten Abschnitt.
    if (copy) copy.style.visibility = state ? '' : 'hidden';
    if (!state) {
      root.style.setProperty('--cine-gate', '1');
      root.style.setProperty('--cine-photo', '1');
      if (cue) cue.style.visibility = 'hidden';
    }
  }

  function render() {
    if (dead) return false;
    var y = -section.getBoundingClientRect().top;
    // Ohne Uebergabe bleibt das Bild so lange stehen, bis die Buehne oben raus ist.
    var reach = geometry.scrub + geometry.hand + geometry.header + (handover ? 0 : geometry.stage);
    if (y < -geometry.stage || y > reach + 40) { show(false); return false; }
    show(true);

    var p = clamp(y / geometry.scrub, 0, 1);
    var q = geometry.hand ? clamp((y - geometry.scrub) / geometry.hand, 0, 1) : 0;
    // Ist der Film durch, faehrt er mit der Seite weiter nach oben.
    var over = handover ? 0 : Math.max(0, y - geometry.scrub);
    root.style.setProperty('--cine-lift', Math.round(over) + 'px');
    if (cue) {
      var cueOpacity = 1 - span(p, 0, TUNING.cueOut);
      cue.style.opacity = String(round(cueOpacity));
      cue.style.visibility = cueOpacity < 0.02 ? 'hidden' : 'visible';
    }
    if (copy) {
      var fade = handover ? (sources[mode].panel ? 1 - span(q, 0, 0.3) : 1 - span(p, 0, 0.3))
                          : 1;   // ohne Uebergabe faehrt die Schrift einfach mit hinaus
      root.style.setProperty('--cine-copy', String(round(fade)));
    }

    if (ready) {
      var wanted = p * scrubEnd;
      smooth += (wanted - smooth) * TUNING.ease;
      if (Math.abs(wanted - smooth) < 0.004) smooth = wanted;
      if (!video.seeking && Math.abs(video.currentTime - smooth) > 1 / 60) {
        try { video.currentTime = smooth; } catch (error) {}
      }
    }

    if (handover) {
      var gate = span(q, TUNING.gateIn[0], TUNING.gateIn[1]);
      root.style.setProperty('--cine-gate', String(round(gate * gate * (3 - 2 * gate))));
      root.style.setProperty('--cine-photo', String(round(span(q, TUNING.photoIn[0], TUNING.photoIn[1]))));
    } else {
      root.style.setProperty('--cine-gate', '1');
      root.style.setProperty('--cine-photo', '1');
    }

    var e = q <= 0 ? 0 : q * q * (3 - 2 * q);
    var rect = sources[mode].rect;
    var rx = rect[0] * box.w, ry = rect[1] * box.h;
    var rw = (rect[2] - rect[0]) * box.w, rh = (rect[3] - rect[1]) * box.h;
    // Ziel ist die Karte; vor dem Uebergang ist das Ziel der sichtbare Ausschnitt selbst.
    var card = (e > 0 && target) ? target.getBoundingClientRect() : null;
    // Das Fenster faehrt mit der Platte hinaus - sonst bleibt oben ein leeres Feld
    // stehen und der Film rutscht aus einem Rahmen heraus, der an Ort und Stelle klebt.
    var viewY = view.y - over;
    var cardLeft = card ? card.left : view.x, cardTop = card ? card.top : viewY;
    var cardW = card ? card.width : view.w, cardH = card ? card.height : view.h;
    var scale = lerp(1, Math.max(cardW / rw, cardH / rh), e);
    // Startpunkt ist der sichtbare Ausschnitt, Ziel die Mitte des Kartenbildes.
    var focusX = lerp(view.x - box.x + view.w / 2, rx + rw / 2, e);
    var focusY = lerp(viewY - box.y + view.h / 2, ry + rh / 2, e);
    var vx = lerp(view.x, cardLeft, e), vy = lerp(viewY, cardTop, e);
    var vw = lerp(view.w, cardW, e), vh = lerp(view.h, cardH, e);
    var tx = (vx + vw / 2) - (box.x + focusX * scale);
    var ty = (vy + vh / 2) - (box.y + focusY * scale) - over;
    var left = (vx - box.x - tx) / scale, top = (vy - box.y - ty) / scale;
    var cw = vw / scale, ch = vh / scale;
    frame.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')';
    frame.style.clipPath = 'inset(' + top.toFixed(2) + 'px ' + (box.w - left - cw).toFixed(2) + 'px '
      + (box.h - top - ch).toFixed(2) + 'px ' + left.toFixed(2) + 'px)';
    frame.style.opacity = String(round(1 - span(q, TUNING.videoOut[0], TUNING.videoOut[1])));
    return ready ? Math.abs(p * scrubEnd - smooth) > 0.004 : false;
  }

  function tick() {
    if (running || dead) return;
    running = true;
    requestAnimationFrame(function step() {
      var again = render();
      if (again || inView) requestAnimationFrame(step);
      else running = false;
    });
  }

  new IntersectionObserver(function (entries) {
    inView = entries[0].isIntersecting;
    if (inView) tick(); else { render(); }
  }, {rootMargin: '120px 0px'}).observe(section);

  window.addEventListener('scroll', tick, {passive: true});
  window.addEventListener('resize', function () { if (measure(false)) render(); tick(); }, {passive: true});
  window.addEventListener('orientationchange', function () { measure(true); render(); });
  portraitQuery.addEventListener('change', function () { measure(true); render(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });

  section.classList.add('cine--on');
  measure(true);
  render();
  tick();
})();
