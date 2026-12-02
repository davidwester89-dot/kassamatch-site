// Cookiemuur: opslag v2 (localStorage + cookie), Consent Mode v2 default denied, muur in de layout.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import {
  CONSENT_KEY, CONSENT_VERSION, MAX_AGE_DAYS, createConsent, parseConsent, readConsent, readConsentCookie,
  saveConsent, writeConsentCookie, consentBootSource,
} from '../src/lib/consent.js';
import { layout, LOGO, BRAND } from '../src/layout.mjs';

const memStore = (init = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m };
};
const jar = (init = '') => {
  const map = new Map();
  for (const part of init.split(';').map((s) => s.trim()).filter(Boolean)) {
    const i = part.indexOf('=');
    if (i > 0) map.set(part.slice(0, i), part.slice(i + 1));
  }
  return {
    map,
    get cookie() { return [...map].map(([k, v]) => `${k}=${v}`).join('; '); },
    set cookie(s) {
      const [pair] = String(s).split(';');
      const i = pair.indexOf('=');
      const name = pair.slice(0, i).trim();
      const value = pair.slice(i + 1);
      if (/expires=Thu, 01 Jan 1970/i.test(s)) map.delete(name);
      else map.set(name, value);
    },
  };
};
const rec = (choice, date = '2026-11-30T12:00:00.000Z', v = CONSENT_VERSION) => JSON.stringify({ v, choice, date });

test('versie 2, sleutel km-consent, 12 maanden', () => {
  assert.equal(CONSENT_KEY, 'km-consent');
  assert.equal(CONSENT_VERSION, 2);
  assert.equal(MAX_AGE_DAYS, 365);
});

test('localStorage en cookie: dezelfde vorm, de ontbrekende telt, versie 1 niet', () => {
  const now = new Date('2026-11-30T15:00:00.000Z');
  const store = memStore({ [CONSENT_KEY]: rec('granted') });
  assert.equal(readConsent(store, now).choice, 'granted');
  assert.equal(readConsent(memStore(), now, ''), null);
  const cookie = `other=1; ${CONSENT_KEY}=${encodeURIComponent(rec('denied'))}`;
  assert.equal(readConsent(memStore(), now, cookie).choice, 'denied');
  assert.equal(readConsent(store, now, cookie).choice, 'granted');
  assert.equal(parseConsent(rec('granted', '2026-11-30T12:00:00.000Z', 1), now), null);
  assert.equal(parseConsent(rec('granted', '2025-11-29T12:00:00.000Z'), now), null);
  assert.equal(readConsentCookie(`foo=bar; ${CONSENT_KEY}=${encodeURIComponent(rec('denied'))}`, now).choice, 'denied');
});

test('cookie: SameSite=Lax, Secure, Path=/, Max-Age 365 dagen', () => {
  const doc = { cookie: '' };
  const c = saveConsent(memStore(), 'denied', new Date('2026-11-30T12:00:00.000Z'));
  writeConsentCookie(doc, c);
  assert.match(doc.cookie, /^km-consent=/);
  assert.match(doc.cookie, /Path=\//);
  assert.match(doc.cookie, /Max-Age=31536000/);
  assert.match(doc.cookie, /SameSite=Lax/);
  assert.match(doc.cookie, /Secure/);
  assert.equal(readConsentCookie(doc.cookie).choice, 'denied');
  assert.deepEqual(Object.keys(JSON.parse(decodeURIComponent(doc.cookie.split(';')[0].split('=').slice(1).join('=')))).sort(), ['choice', 'date', 'v']);
});

test('accepteren laadt gtag.js na consent update granted; default blijft niet granted', () => {
  const doc = jar();
  const win = { location: { href: 'https://kassamatch.nl/kassa-match/?x=1' } };
  const loads = [];
  const c = createConsent({
    gaId: 'G-TEST1234', storage: memStore(), doc, win, hostname: 'kassamatch.nl',
    load: (s) => loads.push(s), now: () => new Date('2026-11-30T12:00:00.000Z'),
  });
  assert.equal(c.init(), true);
  assert.equal(loads.length, 0);
  assert.equal(win.dataLayer, undefined);
  c.accept();
  assert.equal(loads.length, 1);
  assert.match(loads[0], /^https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-TEST1234$/);
  const cmds = [...win.dataLayer].map((a) => [a[0], a[1]]);
  assert.deepEqual(cmds[0], ['consent', 'update']);
  assert.equal(win.dataLayer[0][2].analytics_storage, 'granted');
  assert.ok(![...win.dataLayer].some((a) => a[0] === 'consent' && a[1] === 'default'));
  assert.equal(c.choice(), 'granted');
  assert.equal(readConsentCookie(doc.cookie).choice, 'granted');
});

test('alleen essentieel: denied, geen gtag.js, _ga weg, keuze in beide opslagen', () => {
  const doc = jar('_ga=abc; _gid=x');
  const win = { location: { href: 'https://kassamatch.nl/' } };
  const loads = [];
  const store = memStore();
  const c = createConsent({
    gaId: 'G-TEST1234', storage: store, doc, win, hostname: 'kassamatch.nl', load: (s) => loads.push(s),
  });
  c.reject();
  assert.equal(loads.length, 0);
  assert.equal(c.choice(), 'denied');
  assert.equal(parseConsent(store.getItem(CONSENT_KEY)).choice, 'denied');
  assert.equal(readConsentCookie(doc.cookie).choice, 'denied');
  assert.ok(!doc.map.has('_ga') && !doc.map.has('_gid'));
  assert.equal(win.dataLayer, undefined);
});

test('cookie vult localStorage aan en andersom, zonder gtag.js bij denied', () => {
  const stored = rec('denied');
  const doc = jar(`${CONSENT_KEY}=${encodeURIComponent(stored)}`);
  const store = memStore();
  const loads = [];
  const c = createConsent({
    gaId: 'G-TEST1234', storage: store, doc, win: { location: { href: 'https://kassamatch.nl/' } },
    hostname: 'kassamatch.nl', load: (s) => loads.push(s), now: () => new Date('2026-11-30T15:00:00.000Z'),
  });
  assert.equal(c.init(), false);
  assert.equal(loads.length, 0);
  assert.equal(store.getItem(CONSENT_KEY), stored);
});

test('head-stub: default denied, geen gtag.js, klasse bij bestaande keuze', () => {
  const boot = consentBootSource();
  assert.match(boot, /gtag\('consent','default',\{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'\}/);
  assert.doesNotMatch(boot, /analytics_storage:'granted'/);
  assert.doesNotMatch(boot, /googletagmanager\.com\/gtag\/js/);
  assert.match(boot, /km-consent-known/);
  const src = readFileSync('src/lib/consent.js', 'utf8');
  assert.doesNotMatch(src, /consent',\s*'default',\s*\{[^}]*analytics_storage:\s*'granted'/);
  const html = layout({ path: '/test/', title: 'Test', description: 'x'.repeat(80), h1: 'Test', body: '<h1>Test</h1><p>Tekst.</p>' });
  const hash = createHash('sha256').update(boot).digest('base64');
  assert.ok(html.includes(`'sha256-${hash}'`), 'CSP-hash van de stub');
  assert.ok(html.includes(`<script>${boot}</script>`));
  assert.match(html, /<section id="km-consent" class="consent" aria-labelledby="km-consent-title"/);
  assert.doesNotMatch(html, /role="dialog"|aria-modal/);
  assert.match(html, /data-c="no">Alleen essentieel<\/button><button type="button" class="consent-btn" data-c="yes">Accepteren<\/button>/);
  assert.match(html, /data-c="yes">Accepteren<\/button>/);
  assert.match(html, /data-c="no">Alleen essentieel<\/button>/);
  const start = html.indexOf('<section id="km-consent"');
  const wall = html.slice(start, html.indexOf('class="consent-status', start));
  assert.equal(CONSENT_VERSION, 2);
  assert.ok(!html.includes('googletagmanager.com/gtag/js'));
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.ok(!main.includes('km-consent'));
  assert.ok(!/Weigeren/.test(wall));
});
