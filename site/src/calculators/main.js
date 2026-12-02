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

  // A shared link carries the inputs in its query string. Put them back before
  // the first draw, unit first: it decides the bar and plate fields.
  const incoming = new URLSearchParams(location.search);
  const unitName = ['unit', 'direction'].find((n) => form.elements.namedItem(n));
  const put = (name, value) => {
    const field = form.elements.namedItem(name);
    if (!field) return;
    field.value = value; // a radio group (RadioNodeList) checks the matching option
  };
  if (unitName && incoming.has(unitName)) {
    put(unitName, incoming.get(unitName));
    if (unitName === 'unit') {
      if (bar) bar.innerHTML = barOptions(form.elements.namedItem('unit').value, incoming.get('bar'));
      if (plates) plates.innerHTML = plateFields(form.elements.namedItem('unit').value);
    }
  }
  for (const [name, value] of incoming) if (name !== unitName) put(name, value);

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

// Share. Nothing goes in the address bar while someone types: the link is built
// only at the moment they ask to share, from the numbers they entered, so their
// own figures stay out of their history unless they choose to send them.
const shareBox = document.querySelector('.calc-share');
if (shareBox && form && out) {
  const status = shareBox.querySelector('.calc-share-status');
  const native = shareBox.querySelector('[data-share="native"]');
  shareBox.hidden = false;
  if (typeof navigator.share === 'function') native.hidden = false;

  const link = () => {
    const params = new URLSearchParams();
    for (const [k, v] of new FormData(form).entries()) if (String(v).trim() !== '') params.set(k, v);
    return `${location.origin}${location.pathname}?${params}`;
  };
  const sentence = () => out.querySelector('.calc-sentence')?.innerText.trim() || document.querySelector('h1')?.innerText || '';
  const say = (text) => { status.textContent = text; clearTimeout(say.t); say.t = setTimeout(() => { status.textContent = ''; }, 3000); };
  const count = (how) => { if (typeof window.gtag === 'function') window.gtag('event', 'calculator_share', { calculator: document.body.dataset.calculator || 'hub', method: how }); };

  shareBox.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-share]');
    if (!button) return;
    const url = link();
    if (button.dataset.share === 'native') {
      try { await navigator.share({ title: document.title, text: sentence(), url }); count('native'); } catch { /* the sheet was dismissed */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      say('Link copied. It opens this result.');
    } catch {
      // No clipboard permission: show the link so it can be copied by hand.
      window.prompt('Copy this link', url);
    }
    count('copy');
  });
}
