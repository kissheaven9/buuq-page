/* Nur für die statische Vorschau: ersetzt serverseitige Filter, Formulare und WhatsApp-Weitergabe. */
(() => {
  'use strict';
  const T = window.LC_I18N || {};
  const tx = (key) => {
    const row = T[key];
    return row ? (row[document.documentElement.lang] || row.en) : '';
  };
  const DATA = {movement:'mov', case_material:'caseMat', box:'box', papers:'papers', condition:'cond',
    powertrain:'powertrain', body_type:'body', fuel:'fuel', transmission:'transmission',
    steering:'steering', market_spec:'market', registration_status:'regStatus'};

  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      openDialog(link.dataset.whatsapp);
    });
  });

  let dialog;
  function openDialog(message) {
    if (!dialog) {
      dialog = document.createElement('div');
      dialog.className = 'lc-preview-dialog';
      dialog.innerHTML = '<div class="lc-preview-dialog__box" role="dialog" aria-modal="true" aria-label="WhatsApp">'
        + '<p class="eyebrow">WhatsApp</p><p class="lc-preview-dialog__hint"></p>'
        + '<p class="lc-preview-dialog__message"></p>'
        + '<button class="button button--outline" type="button"></button></div>';
      document.body.appendChild(dialog);
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog || event.target.tagName === 'BUTTON') dialog.classList.remove('is-open');
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') dialog.classList.remove('is-open');
      });
    }
    dialog.querySelector('.lc-preview-dialog__hint').textContent = tx('ms.dialog_hint#t');
    dialog.querySelector('button').textContent = tx('ms.dialog_close#t');
    dialog.querySelector('.lc-preview-dialog__message').textContent = message;
    dialog.classList.add('is-open');
    dialog.querySelector('button').focus();
  }

  document.querySelectorAll('[data-preview-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach((field) => {
        const ok = field.value.trim() !== '' && (field.type !== 'email' || /.+@.+\..+/.test(field.value));
        field.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && valid) { field.focus(); valid = false; }
      });
      if (!valid) return;
      const success = form.parentElement.querySelector('[data-form-success]');
      form.hidden = true;
      if (success) { success.hidden = false; success.scrollIntoView({block: 'nearest'}); }
    });
  });

  const searchForm = document.querySelector('[data-preview-search]');
  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const term = searchForm.querySelector('input[type="search"]').value.trim().toLowerCase();
      document.querySelectorAll('.search-section').forEach((section) => {
        let shown = 0;
        section.querySelectorAll('.listing-card').forEach((cardEl) => {
          const hit = !term || (cardEl.dataset.text || '').includes(term);
          cardEl.hidden = !hit;
          if (hit) shown += 1;
        });
        section.hidden = shown === 0;
      });
    });
  }

  // Zweiter Film: laeuft stumm in der Schleife, aber nur solange er im Bild steht.
  // So laedt niemand 1,7 MB, der den Abschnitt nie zu sehen bekommt.
  (() => {
    const film = document.querySelector('[data-detail-video]');
    if (!film) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const play = () => { const p = film.play(); if (p && p.catch) p.catch(() => {}); };
    if (!('IntersectionObserver' in window)) { play(); return; }
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) play(); else film.pause(); });
    }, {rootMargin: '150px 0px', threshold: 0.2}).observe(film);
  })();

  // Markenleiste auf der Startseite: filtert das Raster derselben Sparte an Ort
  // und Stelle. Kein Seitenwechsel - der erste Bildschirm soll stehen bleiben.
  // Dazu die Staffelung: der ganze Bestand steht auf der Seite, sichtbar sind
  // erst 24 Stueck je Sparte - sonst waere die Startseite 50 000 Pixel hoch.
  const LC_STUFE = 24;
  document.querySelectorAll('[data-brand-rail-home]').forEach((rail) => {
    const art = rail.dataset.brandRailHome;
    const grid = document.querySelector('[data-brand-grid="' + art + '"]');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.listing-card'));
    const counter = document.querySelector('[data-brand-count="' + art + '"]');
    const empty = document.querySelector('[data-brand-empty="' + art + '"]');
    const more = document.querySelector('[data-brand-more="' + art + '"]');
    const rest = more ? more.querySelector('[data-more-rest]') : null;
    let brand = '';
    let limit = LC_STUFE;
    const show = () => {
      let passend = 0;
      cards.forEach((cardEl) => {
        const ok = !brand || cardEl.dataset.brand === brand;
        if (ok) passend += 1;
        cardEl.hidden = !ok || passend > limit;
      });
      rail.querySelectorAll('[data-brand-pick]').forEach((link) => {
        if (link.dataset.brandPick === brand) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
      if (counter) counter.textContent = String(passend).padStart(2, '0');
      if (empty) empty.hidden = passend !== 0;
      grid.hidden = passend === 0;
      if (more) {
        const uebrig = Math.max(0, passend - limit);
        more.hidden = uebrig === 0;
        if (rest) rest.textContent = uebrig ? ' (' + uebrig + ')' : '';
      }
    };
    rail.addEventListener('click', (event) => {
      const link = event.target.closest('[data-brand-pick]');
      if (!link) return;
      event.preventDefault();
      brand = link.dataset.brandPick;
      limit = LC_STUFE;
      show();
    });
    if (more) {
      more.addEventListener('click', () => {
        limit += LC_STUFE * 2;
        show();
        const sichtbar = cards.filter((c) => !c.hidden);
        const ziel = sichtbar[Math.max(0, sichtbar.length - 1)];
        if (ziel) ziel.scrollIntoView({block: 'nearest'});
      });
    }
    show();
  });

  document.querySelectorAll('[data-preview-filters]').forEach((form) => {
    const grid = document.querySelector('[data-grid]');
    const empty = document.querySelector('[data-empty]');
    const countLabel = document.querySelector('[data-count]');
    const resultsCount = document.querySelector('[data-results-count]');
    const chips = document.querySelector('[data-active-filters]');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.listing-card'));
    cards.forEach((cardEl, index) => { cardEl.dataset.order = index; });

    const value = (name) => {
      const field = form.elements.namedItem(name);
      return field ? field.value.trim() : '';
    };
    const labelFor = (name) => {
      const field = form.elements.namedItem(name);
      if (!field) return name;
      const label = field.closest('label');
      if (!label) return name;
      const clone = label.cloneNode(true);
      clone.querySelectorAll('select, input, textarea, button').forEach((node) => node.remove());
      return clone.textContent.replace(/\s+/g, ' ').trim();
    };
    const shownLabel = (name) => {
      const field = form.elements.namedItem(name);
      if (field && field.tagName === 'SELECT') return field.options[field.selectedIndex].textContent;
      return field ? field.value : '';
    };

    const apply = () => {
      const q = value('q').toLowerCase();
      const availability = value('availability');
      const sort = value('sort') || 'newest';
      let shown = 0;
      cards.forEach((cardEl) => {
        const d = cardEl.dataset;
        let ok = true;
        if (q && !(d.text || '').includes(q)) ok = false;
        if (ok && value('brand') && d.brand !== value('brand')) ok = false;
        if (ok && value('model') && d.model !== value('model')) ok = false;
        const price = d.price ? Number(d.price) : null;
        if (ok && value('min_price')) ok = price !== null && price >= Number(value('min_price'));
        if (ok && value('max_price')) ok = price !== null && price <= Number(value('max_price'));
        const year = d.year ? Number(d.year) : null;
        if (ok && value('min_year')) ok = year !== null && year >= Number(value('min_year'));
        if (ok && value('max_year')) ok = year !== null && year <= Number(value('max_year'));
        if (ok && value('max_mileage')) ok = d.mileage !== undefined && Number(d.mileage) <= Number(value('max_mileage'));
        if (ok) {
          Object.keys(DATA).forEach((name) => {
            const selected = value(name);
            if (selected && d[DATA[name]] !== selected) ok = false;
          });
        }
        if (ok) {
          if (availability === '') ok = d.availability !== 'sold';
          else if (availability !== 'all') ok = d.availability === availability;
        }
        cardEl.hidden = !ok;
        if (ok) shown += 1;
      });
      const order = cards.slice().sort((a, b) => {
        const num = (el, key) => (el.dataset[key] === undefined || el.dataset[key] === '' ? null : Number(el.dataset[key]));
        if (sort === 'price_asc' || sort === 'price_desc') {
          const x = num(a, 'price'), y = num(b, 'price');
          if (x === null && y === null) return num(a, 'order') - num(b, 'order');
          if (x === null) return 1;
          if (y === null) return -1;
          return sort === 'price_asc' ? x - y : y - x;
        }
        if (sort === 'year_desc') return (num(b, 'sortyear') || 0) - (num(a, 'sortyear') || 0);
        if (sort === 'mileage_asc') {
          const x = num(a, 'mileage'), y = num(b, 'mileage');
          if (x === null) return 1;
          if (y === null) return -1;
          return x - y;
        }
        return num(a, 'order') - num(b, 'order');
      });
      order.forEach((cardEl) => grid.appendChild(cardEl));
      if (countLabel) countLabel.textContent = String(shown).padStart(2, '0');
      if (resultsCount) {
        const word = shown === 1 ? resultsCount.dataset.one : resultsCount.dataset.many;
        resultsCount.textContent = shown + ' ' + word;
      }
      if (empty) empty.hidden = shown !== 0;
      grid.hidden = shown === 0;
      if (chips) {
        chips.replaceChildren();
        ['q', 'brand', 'model', 'min_price', 'max_price', 'min_year', 'max_year', 'max_mileage', 'availability']
          .concat(Object.keys(DATA))
          .forEach((name) => {
            if (!value(name)) return;
            const chip = document.createElement('a');
            chip.href = '#';
            chip.textContent = labelFor(name) + ': ' + shownLabel(name);
            const cross = document.createElement('span');
            cross.setAttribute('aria-hidden', 'true');
            cross.textContent = ' ×';
            chip.appendChild(cross);
            chip.addEventListener('click', (event) => {
              event.preventDefault();
              const field = form.elements.namedItem(name);
              field.value = '';
              if (name === 'brand') {
                const model = form.elements.namedItem('model');
                if (model) { model.value = ''; model.dispatchEvent(new Event('change')); }
                field.dispatchEvent(new Event('change'));
              }
              apply();
            });
            chips.appendChild(chip);
          });
        chips.hidden = chips.children.length === 0;
      }
      markRail();
    };

    // Markenleiste: ein Klick setzt den Markenfilter, ohne die Seite neu zu laden.
    const rail = document.querySelector('[data-brand-rail]');
    const brandField = form.elements.namedItem('brand');
    const markRail = () => {
      if (!rail || !brandField) return;
      rail.querySelectorAll('[data-brand-pick]').forEach((link) => {
        if (link.dataset.brandPick === brandField.value) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };
    if (rail && brandField) {
      rail.addEventListener('click', (event) => {
        const link = event.target.closest('[data-brand-pick]');
        if (!link) return;
        event.preventDefault();
        brandField.value = link.dataset.brandPick;
        const modelField = form.elements.namedItem('model');
        if (modelField) modelField.value = '';
        brandField.dispatchEvent(new Event('change'));
        apply();
        history.replaceState(null, '', link.getAttribute('href'));
        const results = document.querySelector('[data-grid]');
        if (results) results.scrollIntoView({behavior: 'smooth', block: 'start'});
      });
    }

    form.addEventListener('submit', (event) => { event.preventDefault(); apply(); });
    form.addEventListener('change', apply);
    form.querySelectorAll('[data-clear]').forEach(() => {});
    document.querySelectorAll('[data-clear]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        form.reset();
        const brand = form.elements.namedItem('brand');
        if (brand) brand.dispatchEvent(new Event('change'));
        apply();
      });
    });
    // Eine Adresse mit ?brand=... oeffnet den Katalog gleich bei dieser Marke.
    const wantedBrand = new URLSearchParams(location.search).get('brand');
    if (wantedBrand && brandField && Array.from(brandField.options).some((o) => o.value === wantedBrand)) {
      brandField.value = wantedBrand;
      brandField.dispatchEvent(new Event('change'));
    }
    apply();

    document.addEventListener('lc:lang', () => {
      const model = form.elements.namedItem('model');
      const brand = form.elements.namedItem('brand');
      if (model && model.options.length && model.options[0].value === '') {
        model.options[0].textContent = brand && brand.value ? model.dataset.all : model.dataset.choose;
      }
      apply();
    });
  });
})();
