// Cookiebanner en Google Analytics 4. Doet niets als er geen Metings-ID is (data-ga op <body> ontbreekt).
// gtag.js wordt pas geladen na "Accepteren". De banner staat in de layout; dit script bedient hem.
// Logica: ./lib/consent.js (getest).
import { createConsent } from './lib/consent.js';

const body = document.body;
const gaId = body.dataset.ga || '';
let store;
try { store = window.localStorage; } catch { store = { getItem: () => null, setItem() {} }; }

const consent = createConsent({
  gaId, storage: store, doc: document, win: window, hostname: location.hostname,
  load(src) { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); },
});

/** Stuur een event naar Analytics, alleen als de bezoeker toestemming gaf. Geen persoonsgegevens of invoer meegeven. */
export const track = (name, params) => consent.track(name, params);

const BASE = body.dataset.base || '';
const TOOLS = { [BASE + '/kassa-match/']: 'kassa_match', [BASE + '/pinautomaat-vergelijken/']: 'pinkosten' };
const MATCH = BASE + '/kassa-match/';

const wall = document.getElementById('km-consent');
const status = document.querySelector('.consent-status');
let returnFocus = null;

function isOpen() {
  return !!wall && !wall.hidden && !document.documentElement.classList.contains('km-consent-known');
}

// Banner, geen muur: niets wordt inert, geen focusval. Alleen ruimte onderaan zodat de footer bereikbaar blijft.
function setInert() {
  if (wall && !wall.hidden) document.documentElement.style.setProperty('--consent-h', `${wall.offsetHeight}px`);
}

function hide() {
  if (!wall) return;
  wall.hidden = true;
  document.documentElement.classList.add('km-consent-known');
  setInert(false);
}

function close() {
  const wasInside = wall && (wall.contains(document.activeElement) || document.activeElement === body);
  hide();
  if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  else if (wasInside) {
    const m = document.getElementById('inhoud');
    if (m) {
      if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1');
      m.focus({ preventScroll: true });
    }
  }
  returnFocus = null;
}

function choose(ok) {
  if (ok) consent.accept(); else consent.reject();
  if (status) status.textContent = ok ? 'Bedankt, statistieken staan aan.' : 'Alleen essentiële cookies. Statistieken staan uit.';
  close();
}

function onKey(e) {
  // Opnieuw geopend (er is al een keuze): Escape sluit. Eerste bezoek: Escape doet niets; de banner blokkeert ook niets.
  if (!isOpen() || e.key !== 'Escape' || !consent.choice()) return;
  e.preventDefault();
  close();
}

function open(focus) {
  if (!wall) return;
  document.documentElement.classList.remove('km-consent-known');
  wall.hidden = false;
  setInert(true);
  const c = consent.choice();
  wall.querySelectorAll('button[data-c]').forEach((b) => {
    const on = (b.dataset.c === 'yes' && c === 'granted') || (b.dataset.c === 'no' && c === 'denied');
    if (c) b.setAttribute('aria-pressed', String(on));
    else b.removeAttribute('aria-pressed');
  });
  if (focus) {
    returnFocus = document.activeElement;
    const btn = wall.querySelector('button');
    if (btn) btn.focus();
  }
}

if (consent.enabled) {
  const show = consent.init();
  if (wall) {
    if (show) open(false);
    else hide();
    wall.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-c]');
      if (b) choose(b.dataset.c === 'yes');
    });
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', () => setInert(true));
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-consent-open], a[data-vendor], a[data-tool], a[data-cta]');
    if (!t) return;
    if (t.matches('[data-consent-open]')) { e.preventDefault(); open(true); return; }
    if (t.dataset.vendor) track('vendor_click', { vendor: t.dataset.vendor, page: location.pathname, position: t.dataset.pos, cta_type: t.dataset.cta });
    // anonieme klikteller (geen cookies/IP; telt ook zonder toestemming): alleen site, pagina en partner
    if (t.dataset.vendor) try { fetch('https://klikteller.matchteller.workers.dev/', { method: 'POST', body: JSON.stringify({ s: 'km', p: location.pathname, l: t.dataset.vendor }), keepalive: true, credentials: 'omit', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' } }).catch(function () {}); } catch (err) {}
    else if (t.dataset.cta && t.pathname === MATCH) track('match_cta', { page: location.pathname, cta_type: t.dataset.cta });
    if (t.dataset.tool) track('calculator_use', { tool_name: t.dataset.tool });
  });
  // De match meldt een uitkomst via een event (zonder invoerbedragen): alleen zaak en wat je nodig hebt.
  document.addEventListener('km:quiz', (e) => track('quiz_complete', { zaak: e.detail && e.detail.type, nodig: e.detail && e.detail.nodig }));
  const tool = TOOLS[location.pathname];
  const form = document.getElementById('form');
  if (tool && form) {
    let used = false;
    const once = (e) => { if (used || !e.isTrusted) return; used = true; track('calculator_use', { tool_name: tool }); };
    form.addEventListener('input', once);
    form.addEventListener('change', once);
    form.addEventListener('click', (e) => { if (e.target.closest('button')) once(e); });
  }
}
