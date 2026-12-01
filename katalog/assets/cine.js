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
    videoOut: [0.9, 1]     // Video blendet in die Karte aus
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
  if (!plate || !target) return;

  if (/[?&]herotext=html/.test(location.search) && copy) {
    copy.classList.remove('screen-reader-text');
    copy.classList.add('cine__copy--shown');
    section.classList.add('cine--copy-in');
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var connection = navigator.connection || navigator.webkitConnection || {};
  var thrifty = connection.saveData === true || /(^|-)2g$/.test(connection.effectiveType || '');
  if (reduced.matches || thrifty || !('IntersectionObserver' in window)) return;

  var portraitQuery = window.matchMedia(section.getAttribute('data-portrait-query') || '(max-aspect-ratio: 85/100)');
  var sources = {
    portrait: {src: section.getAttribute('data-video-portrait'), rect: numbers(section.getAttribute('data-rect-portrait')), ar: 9 / 16},
    landscape: {src: section.getAttribute('data-video-landscape'), rect: numbers(section.getAttribute('data-rect-landscape')), ar: 16 / 9}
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

  var mode = '';
  var ready = false;
  var scrubEnd = 0;
  var box = {x: 0, y: 0, w: 0, h: 0};
  var geometry = {header: 0, stage: 0, scrub: 0, hand: 0, width: 0, height: 0};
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
    if (still) still.style.opacity = '';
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
    if (still) still.style.opacity = '0';
    // iOS zeichnet Einzelbilder erst, wenn das Video einmal gelaufen ist.
    var started = video.play();
    if (started && started.then) started.then(function () { video.pause(); }).catch(function () {});
    else video.pause();
    tick();
  });

  function measure(force) {
    var width = root.clientWidth;
    var height = window.innerHeight;
    // Auf dem Telefon aendert die Adressleiste nur die Hoehe: dann nicht neu rechnen.
    if (!force && width === geometry.width && Math.abs(height - geometry.height) < 140) return false;
    geometry.width = width;
    geometry.height = height;
    geometry.header = header ? Math.round(header.getBoundingClientRect().height) : 0;
    geometry.stage = Math.max(320, height - geometry.header);
    var portrait = portraitQuery.matches;
    geometry.scrub = Math.round(geometry.stage * (portrait ? TUNING.scrubPortrait : TUNING.scrubLandscape));
    geometry.hand = Math.max(260, Math.round(geometry.stage - TUNING.landingGap));
    root.style.setProperty('--cine-hdr', geometry.header + 'px');
    root.style.setProperty('--cine-stage', geometry.stage + 'px');
    root.style.setProperty('--cine-scrub', geometry.scrub + 'px');
    root.style.setProperty('--cine-hand', geometry.hand + 'px');
    load(portrait ? 'portrait' : 'landscape');
    var ratio = (video.videoWidth && video.videoHeight) ? video.videoWidth / video.videoHeight : sources[mode].ar;
    var w = Math.min(width, geometry.stage * ratio);
    var h = w / ratio;
    box = {x: (width - w) / 2, y: geometry.header + (geometry.stage - h) / 2, w: w, h: h};
    frame.style.left = box.x + 'px';
    frame.style.top = box.y + 'px';
    frame.style.width = w + 'px';
    frame.style.height = h + 'px';
    if (cue) cue.style.bottom = Math.max(14, Math.round(height - (box.y + h) + 24)) + 'px';
    return true;
  }

  function show(state) {
    if (visible === state) return;
    visible = state;
    frame.style.visibility = state ? 'visible' : 'hidden';
    if (!state) {
      root.style.setProperty('--cine-gate', '1');
      root.style.setProperty('--cine-photo', '1');
      if (cue) cue.style.visibility = 'hidden';
    }
  }

  function render() {
    if (dead) return false;
    var y = -section.getBoundingClientRect().top;
    var reach = geometry.scrub + geometry.hand + geometry.header;
    if (y < -geometry.stage || y > reach + 40) { show(false); return false; }
    show(true);

    var p = clamp(y / geometry.scrub, 0, 1);
    var q = clamp((y - geometry.scrub) / geometry.hand, 0, 1);
    if (cue) {
      var cueOpacity = 1 - span(p, 0, TUNING.cueOut);
      cue.style.opacity = String(round(cueOpacity));
      cue.style.visibility = cueOpacity < 0.02 ? 'hidden' : 'visible';
    }
    if (copy) root.style.setProperty('--cine-copy', String(round(1 - span(p, 0, 0.3))));

    if (ready) {
      var wanted = p * scrubEnd;
      smooth += (wanted - smooth) * TUNING.ease;
      if (Math.abs(wanted - smooth) < 0.004) smooth = wanted;
      if (!video.seeking && Math.abs(video.currentTime - smooth) > 1 / 60) {
        try { video.currentTime = smooth; } catch (error) {}
      }
    }

    var gate = span(q, TUNING.gateIn[0], TUNING.gateIn[1]);
    root.style.setProperty('--cine-gate', String(round(gate * gate * (3 - 2 * gate))));
    root.style.setProperty('--cine-photo', String(round(span(q, TUNING.photoIn[0], TUNING.photoIn[1]))));

    if (q <= 0) {
      frame.style.transform = 'translate3d(0,0,0)';
      frame.style.clipPath = 'none';
      frame.style.opacity = '1';
    } else {
      var e = q * q * (3 - 2 * q);
      var rect = sources[mode].rect;
      var rx = rect[0] * box.w, ry = rect[1] * box.h;
      var rw = (rect[2] - rect[0]) * box.w, rh = (rect[3] - rect[1]) * box.h;
      var card = target.getBoundingClientRect();
      var scale = lerp(1, Math.max(card.width / rw, card.height / rh), e);
      var focusX = lerp(box.w / 2, rx + rw / 2, e);
      var focusY = lerp(box.h / 2, ry + rh / 2, e);
      var vx = lerp(box.x, card.left, e), vy = lerp(box.y, card.top, e);
      var vw = lerp(box.w, card.width, e), vh = lerp(box.h, card.height, e);
      var tx = (vx + vw / 2) - (box.x + focusX * scale);
      var ty = (vy + vh / 2) - (box.y + focusY * scale);
      var left = (vx - box.x - tx) / scale, top = (vy - box.y - ty) / scale;
      var cw = vw / scale, ch = vh / scale;
      frame.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')';
      frame.style.clipPath = 'inset(' + top.toFixed(2) + 'px ' + (box.w - left - cw).toFixed(2) + 'px '
        + (box.h - top - ch).toFixed(2) + 'px ' + left.toFixed(2) + 'px)';
      frame.style.opacity = String(round(1 - span(q, TUNING.videoOut[0], TUNING.videoOut[1])));
    }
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
