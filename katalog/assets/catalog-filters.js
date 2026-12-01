/* Dependent models enhance a regular GET form; no background requests or remote assets. */
(() => {
  'use strict';
  document.querySelectorAll('[data-catalog-filters]').forEach((form) => {
    const brand = form.querySelector('[name="brand"]');
    const model = form.querySelector('[name="model"]');
    const payload = form.querySelector('[data-model-options]');
    if (!brand || !model || !payload) return;
    let models;
    try { models = JSON.parse(payload.textContent); } catch { return; }
    const updateModels = (preserve = false) => {
      const previous = preserve ? model.value : '';
      model.replaceChildren(new Option(brand.value ? model.dataset.all : model.dataset.choose, ''));
      (models[brand.value] || []).forEach((row) => {
        model.add(new Option(row.label, row.value, false, row.value === previous));
      });
      model.disabled = !brand.value;
    };
    brand.addEventListener('change', () => updateModels());
    updateModels(true);
    form.addEventListener('input', () => {
      form.querySelectorAll('input[type="number"]').forEach((input) => input.setCustomValidity(''));
    });
    form.addEventListener('submit', (event) => {
      ['price', 'year'].forEach((kind) => {
        const minimum = form.elements.namedItem('min_' + kind);
        const maximum = form.elements.namedItem('max_' + kind);
        if (minimum?.value !== '' && maximum?.value !== '' && Number(minimum.value) > Number(maximum.value)) {
          maximum.setCustomValidity(form.dataset.rangeError);
          event.preventDefault();
          maximum.reportValidity();
        }
      });
    });
  });
})();
