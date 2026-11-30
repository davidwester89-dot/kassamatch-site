// Toestemming voor statistieken (Google Analytics 4). Pure logica, getest in test/consent.test.js.
// - Zonder toestemming wordt gtag.js nooit geladen (geen verzoek naar Google).
// - De keuze staat 12 maanden in localStorage én in een first-party cookie (zelfde sleutel, zelfde JSON {v, choice, date}).
//   Ontbreekt de een, dan lezen we de ander. Na 12 maanden of bij een nieuwe versie vragen we opnieuw.
// - Consent Mode v2: default denied in de head-stub; 'update' granted pas bij Accepteren, daarna pas gtag.js.
// - Alleen essentieel: status 'denied', _ga-cookies wissen en Analytics stoppen.

export const CONSENT_KEY = 'km-consent';
export const CONSENT_VERSION = 2;
export const MAX_AGE_DAYS = 365;
export const GA_ID_RE = /^G-[A-Z0-9]{4,20}$/;
const MAX_AGE_MS = MAX_AGE_DAYS * 864e5;
const MAX_AGE_SEC = MAX_AGE_DAYS * 86400;

/** Geldige keuze, of null bij ontbrekende, andere versie, onbekende keuze of een datum ouder dan 12 maanden. */
export function parseConsent(raw, now = new Date()) {
  if (!raw) return null;
  let c;
  try { c = JSON.parse(raw); } catch { return null; }
  if (!c || c.v !== CONSENT_VERSION || (c.choice !== 'granted' && c.choice !== 'denied')) return null;
  const t = Date.parse(c.date);
  if (!Number.isFinite(t) || now.getTime() - t > MAX_AGE_MS || t - now.getTime() > 864e5) return null;
  return { v: c.v, choice: c.choice, date: c.date };
}

/** Lees de keuze uit localStorage, en als die ontbreekt uit de cookie-string. */
export function readConsent(storage, now = new Date(), cookieStr) {
  let raw = null;
  try { raw = storage && storage.getItem(CONSENT_KEY); } catch { raw = null; }
  const fromStore = parseConsent(raw, now);
  if (fromStore) return fromStore;
  if (cookieStr == null) return null;
  return readConsentCookie(cookieStr, now);
}

export function readConsentCookie(cookieStr, now = new Date()) {
  const re = new RegExp('(?:^|;\\s*)' + CONSENT_KEY.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)');
  const m = String(cookieStr || '').match(re);
  if (!m) return null;
  let raw = m[1];
  try { raw = decodeURIComponent(raw); } catch { /* onbewerkt laten */ }
  return parseConsent(raw, now);
}

export function saveConsent(storage, choice, now = new Date()) {
  const c = { v: CONSENT_VERSION, choice, date: now.toISOString() };
  try { storage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch { /* opslag geblokkeerd: keuze geldt alleen voor deze pagina */ }
  return c;
}

/** First-party cookie, 12 maanden. SameSite=Lax, Secure, Path=/, geen Domain (alleen dit host). */
export function writeConsentCookie(doc, c) {
  if (!doc || !c) return;
  const value = encodeURIComponent(JSON.stringify({ v: c.v, choice: c.choice, date: c.date }));
  try { doc.cookie = `${CONSENT_KEY}=${value}; Path=/; Max-Age=${MAX_AGE_SEC}; SameSite=Lax; Secure`; } catch { /* cookie geblokkeerd */ }
}

/** Inline head-stub: Consent Mode v2 default denied, en geen flits van de muur als de keuze al vastligt. Laadt gtag.js niet. */
export function consentBootSource() {
  const key = JSON.stringify(CONSENT_KEY);
  return `(function(){window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',false);try{var raw=null;try{raw=localStorage.getItem(${key});}catch(e){}if(!raw){var m=document.cookie.match(/(?:^|;\\s*)${CONSENT_KEY}=([^;]*)/);if(m)try{raw=decodeURIComponent(m[1]);}catch(e){raw=m[1];}}if(raw){var c=JSON.parse(raw);var t=Date.parse(c&&c.date);var n=Date.now();if(c&&c.v===${CONSENT_VERSION}&&(c.choice==='granted'||c.choice==='denied')&&isFinite(t)&&n-t<=${MAX_AGE_DAYS}*864e5&&t-n<=864e5)document.documentElement.classList.add('km-consent-known');}}catch(e){}document.addEventListener('DOMContentLoaded',function(){if(document.documentElement.classList.contains('km-consent-known'))return;var w=document.getElementById('km-consent');if(!w)return;var kids=document.body.children;for(var i=0;i<kids.length;i++){var el=kids[i];if(el===w||el.tagName==='SCRIPT'||el.classList.contains('consent-status'))continue;el.setAttribute('inert','');}});})();`;
}

/** Wis alle Google Analytics-cookies (_ga, _ga_<id>, _gid, _gat*) op dit domein en het hoofddomein. */
export function clearGaCookies(doc, hostname) {
  const names = String(doc.cookie || '').split(';').map((s) => s.split('=')[0].trim()).filter((n) => /^_g(a|id|at)/.test(n));
  const parts = hostname.split('.');
  const domains = ['', hostname];
  for (let i = 1; i < parts.length - 1; i++) domains.push(parts.slice(i).join('.'));
  for (const n of names) {
    for (const d of domains) {
      doc.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=.${d}` : ''}`;
    }
  }
  return names;
}

/** URL zonder querystring en hash: tools zetten invoer (zoals omzet) in de adresbalk; die gaat nooit naar Google. */
export function cleanUrl(href) {
  if (!href) return '';
  try { const u = new URL(href); return u.origin + u.pathname; } catch { return ''; }
}

/** Alleen korte, niet-persoonlijke waarden in events: strings (max 100 tekens), geen getallen of invoer. */
export function cleanParams(params = {}) {
  const out = {};
  for (const [k, v] of Object.entries(params)) if (typeof v === 'string' && v) out[k] = v.slice(0, 100);
  return out;
}

/** Teamverkeer markeren: ?intern=1 zet de vlag, ?intern=0 wist hem. Functionele vlag in localStorage, gaat niet naar Google. */
export const INTERN_KEY = 'bm_intern';

export function syncInternFlag(storage, href) {
  let v = null;
  try { v = new URL(href).searchParams.get('intern'); } catch { return; }
  try {
    if (v === '1') storage.setItem(INTERN_KEY, '1');
    else if (v === '0') storage.removeItem(INTERN_KEY);
  } catch { /* opslag geblokkeerd: geen markering */ }
}

export function isInternal(storage) {
  try { return storage.getItem(INTERN_KEY) === '1'; } catch { return false; }
}

/**
 * Toestemmingsbeheer. Afhankelijkheden worden meegegeven zodat het testbaar is zonder browser.
 * @param {{gaId:string, storage:Storage, doc:Document, win:object, hostname:string, load:(src:string)=>void, now?:()=>Date}} o
 */
export function createConsent({ gaId, storage, doc, win, hostname, load, now = () => new Date() }) {
  const enabled = GA_ID_RE.test(gaId || '');
  let loaded = false;
  let active = false;
  syncInternFlag(storage, win.location && win.location.href);

  function gtag() { (win.dataLayer = win.dataLayer || []).push(arguments); }
  const send = (...args) => (win.gtag || gtag)(...args);

  /** localStorage of cookie; de ontbrekende kopie vullen we aan, zonder de datum te verversen. */
  function current() {
    const t = now();
    let raw = null;
    try { raw = storage.getItem(CONSENT_KEY); } catch { raw = null; }
    const fromStore = parseConsent(raw, t);
    const fromCookie = readConsentCookie(doc && doc.cookie, t);
    const c = fromStore || fromCookie;
    if (!c) return null;
    if (!fromStore) { try { storage.setItem(CONSENT_KEY, JSON.stringify({ v: c.v, choice: c.choice, date: c.date })); } catch { /* opslag geblokkeerd */ } }
    if (!fromCookie) writeConsentCookie(doc, c);
    return c;
  }

  function persist(choice) {
    const c = saveConsent(storage, choice, now());
    writeConsentCookie(doc, c);
    return c;
  }

  function start() {
    if (!enabled) return;
    win[`ga-disable-${gaId}`] = false;
    active = true;
    if (!win.gtag) win.gtag = gtag;
    // Default denied staat al in de head-stub. Hier alleen update, daarna pas gtag.js.
    send('consent', 'update', { analytics_storage: 'granted' });
    if (loaded) return;
    loaded = true;
    send('set', 'ads_data_redaction', true);
    send('set', 'url_passthrough', false);
    send('js', now());
    // Schone URL voor alle hits (ook latere events), nooit de invoer uit de querystring.
    const page = { page_location: cleanUrl(win.location && win.location.href), page_referrer: cleanUrl(doc.referrer) };
    send('set', page);
    send('config', gaId, {
      ...page,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: MAX_AGE_SEC,
      cookie_flags: 'SameSite=Lax;Secure',
      ...(isInternal(storage) ? { traffic_type: 'internal' } : {}),
    });
    load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  }

  function stop() {
    active = false;
    if (enabled) win[`ga-disable-${gaId}`] = true;
    if (loaded) send('consent', 'update', { analytics_storage: 'denied' });
    clearGaCookies(doc, hostname);
  }

  return {
    enabled,
    get loaded() { return loaded; },
    get active() { return active; },
    /** Keuze van de bezoeker: 'granted', 'denied' of null (nog niet gekozen / verlopen). */
    choice() { return enabled ? (current()?.choice ?? null) : null; },
    /** Bij het laden van een pagina: alleen starten als er een geldige toestemming is. True = melding tonen. */
    init() {
      if (!enabled) return false;
      const c = this.choice();
      if (c === 'granted') start();
      else clearGaCookies(doc, hostname);
      return c === null;
    },
    accept() { if (!enabled) return; persist('granted'); start(); },
    reject() { if (!enabled) return; persist('denied'); stop(); },
    /** Event naar GA, alleen na toestemming. */
    track(name, params) {
      if (!active) return false;
      gtag('event', name, cleanParams(params));
      return true;
    },
  };
}
