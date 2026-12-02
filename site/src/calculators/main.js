// Makes a calculator page live. The page arrives with a worked example already
// in its HTML (scripts/calculators/build.mjs); this redraws the answer from the
// same render function every time an input changes.
import { results, barOptions, plateFields } from './render.js';

const form = document.querySelector('form[data-calc]');
const out = document.getElementById('calc-result');

if (form && out && results[form.dataset.calc]) {
  const render = results[form.dataset.calc];
  const bar = form.elements.namedItem('bar');
  const plates = document.getElementById('plate-fields');

  const state = () => Object.fromEntries(new FormData(form).entries());
  const update = (event) => {
    // The bar list follows the unit: kg bars for kg, a 45 lb bar for lb.
    if (bar && event?.target?.name === 'unit') bar.innerHTML = barOptions(form.elements.namedItem('unit').value, bar.value);
    // The plate inputs follow the unit too: kg plates for kg, lb plates for lb.
    if (plates && event?.target?.name === 'unit') plates.innerHTML = plateFields(form.elements.namedItem('unit').value);
    out.innerHTML = render(state());
  };

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  // Enter in a number field would submit the form and reload the page.
  form.addEventListener('submit', (event) => { event.preventDefault(); update(); });
  // A visitor who came back with the browser's Back button sees their own
  // numbers restored by the browser, so draw from those, not the example.
  update();
}

// Download buttons: count which calculator sent the visitor, when the visitor
// has accepted analytics (consent.js). Nothing is sent otherwise.
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[data-cta]');
  if (link && typeof window.gtag === 'function') {
    window.gtag('event', 'calculator_cta', { calculator: document.body.dataset.calculator || 'hub', placement: link.dataset.cta });
  }
});
