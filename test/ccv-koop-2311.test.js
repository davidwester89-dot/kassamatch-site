// L7 26-11: CCV-koopprijs vanaf € 399 op / en /pinautomaat-vergelijken/ (officiële kooppagina).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { revisieDatum } from './nuchter-datums-helper.mjs';

const KOOP = 'https://www.ccv.eu/nl/betaaloplossingen/pinautomaten/pinautomaat-kopen';
const PADEN = ['/', '/pinautomaat-vergelijken/'];
const html = (p) => readFileSync(p === '/' ? 'dist/index.html' : `dist${p}index.html`, 'utf8');
const main = (h) => (h.match(/<main\b[^>]*>([\s\S]*)<\/main>/i) || [, h])[1];

test('CCV-koopprijs: / en /pinautomaat-vergelijken/ noemen kopen vanaf € 399, oude claim weg, bron in de lijst', () => {
  for (const p of PADEN) {
    const t = main(html(p));
    assert.match(t, /koop je vanaf €\s399/);
    assert.match(t, /maandelijkse kosten vanaf €\s16/);
    assert.doesNotMatch(t, /CCV publiceert (de prijs van de betaalautomaat|die prijs) niet/);
    assert.doesNotMatch(t, /volgens CCV|aldus CCV/i);
    assert.ok(t.includes(`href="${KOOP}"`), p + ': bronlink kooppagina');
    assert.match(t, />CCV: pinautomaat kopen</);
  }
});

test('L7 26-11: lastmod en zichtbaar bijgewerkt op / en /pinautomaat-vergelijken/; /gidsen/ blijft 25-11', () => {
  const sm = readFileSync('dist/sitemap.xml', 'utf8');
  const d = '2026-11-26';
  for (const p of PADEN.filter((x) => x !== '/')) { // '/' 2-12: partners eerst (eigen bodywijziging), zie nuchter-datums-helper
    const dp = revisieDatum(p, '2026-11-03'); // 3-12: inlink kassarollen tilt /pinautomaat-vergelijken/ verder
    assert.ok([d, '2026-12-03', '2026-12-06' /* auteursnamen 6-12 */, '2026-12-24' /* taalronde 24-12 */, '2026-12-25' /* taalronde 25-12 */, '2026-12-26' /* taalronde 26-12 */, '2026-12-31' /* CCV-tarieven 2027 */].includes(dp), p);
    assert.match(sm, new RegExp(`<loc>https://kassamatch\\.nl${p.replace(/[/.]/g, '\\$&')}</loc><lastmod>${dp}</lastmod>`), p);
    assert.match(html(p), new RegExp(`Laatst bijgewerkt <time datetime="${dp}">`));
  }
  const dg = revisieDatum('/gidsen/', '2026-11-25'); // 26-11 niet getild; 3-12 eigen kaart kassarollen
  assert.ok(['2026-11-25', '2026-12-03', '2026-12-04', '2026-12-14', '2026-12-19', '2026-12-20', '2026-12-21', '2026-12-24' /* taalronde 24-12 */, '2026-12-31' /* CCV-tarieven 2027 */, '2027-01-01' /* jaarwissel */].includes(dg)); // 21-12: kaart Tap to Pay-blog; 4-12: kaart Trengo-blog; 14-12: kaart Shopify POS-blog; 19-12: kaart Couverto-blog
  assert.ok(sm.includes(`<loc>https://kassamatch.nl/gidsen/</loc><lastmod>${dg}</lastmod>`));
  assert.match(html('/gidsen/'), new RegExp(`Laatst bijgewerkt <time datetime="${dg}">`));
});
