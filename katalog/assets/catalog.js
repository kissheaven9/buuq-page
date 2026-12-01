/* Progressive enhancements: the catalog and enquiry links work without JavaScript. */
(() => {
  'use strict';
  document.documentElement.classList.remove('no-js');
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('main-navigation');
  const closeMenu = () => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
  };
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    menu?.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (menu?.classList.contains('is-open') && !menu.contains(event.target) && !toggle?.contains(event.target)) closeMenu();
  });
  const mobile = window.matchMedia('(max-width: 680px)');
  const filters = document.querySelector('[data-filters]');
  if (filters && mobile.matches) filters.open = false;
  mobile.addEventListener('change', (event) => {
    closeMenu();
    if (filters) filters.open = !event.matches;
  });
  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const main = gallery.querySelector('[data-gallery-main]');
    gallery.querySelectorAll('[data-gallery-thumb]').forEach((thumb) => {
      thumb.addEventListener('click', (event) => {
        if (!main || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        main.src = thumb.dataset.src;
        main.srcset = thumb.dataset.srcset || '';
        gallery.querySelectorAll('[aria-current]').forEach((item) => item.removeAttribute('aria-current'));
        thumb.setAttribute('aria-current', 'true');
      });
    });
  });
})();
