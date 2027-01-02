import { test } from 'node:test';
import { NETWERK_PRIVACY } from '../src/privacy-avg.mjs';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PARTNERLINKS as PL_AANBIEDERS, PARTNERLINKS_PAGINA } from '../src/lib/partnerlinks.js';
import { SHOPIFY_PRIJZEN } from '../src/shopify-pos-kosten.mjs';
import { COUVERTO } from '../src/reserveringssysteem-restaurant.mjs';
import { MYPOS_GLASS } from '../src/telefoon-als-pinautomaat.mjs';
const PARTNERLINKS = { ...PL_AANBIEDERS, ...PARTNERLINKS_PAGINA, shopifyPrijzen: SHOPIFY_PRIJZEN, ...COUVERTO, myposGlass: MYPOS_GLASS }; // 21-12: myPOS Glass-deeplink (blog Tap to Pay) // 19-12: Couverto (blog) // 14-12: Shopify-deeplink prijspagina (blog) // 3-12: ook partners die geen aanbieder zijn (kassarollen)
import { AANBIEDERS } from '../src/lib/aanbieders.js';

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const unesc = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

test('build (productie): pagina’s, sitemap, robots, IndexNow, regels', () => {
  execSync('node build.mjs', { env: { ...process.env, BASE: '', PREVIEW: '', GO_LIVE: '1' } });
  const html = walk('dist').filter((f) => f.endsWith('.html') && !/\/google[0-9a-f]+\.html$/.test(f));
  assert.ok(html.length >= 25, `aantal pagina's ${html.length}`);
  const sm = readFileSync('dist/sitemap.xml', 'utf8');
  assert.equal((sm.match(/<loc>/g) || []).length, html.length - 1);
  assert.match(readFileSync('dist/robots.txt', 'utf8'), /Sitemap: https:\/\/kassamatch.nl\/sitemap.xml/);
  assert.equal(readFileSync('dist/CNAME', 'utf8').trim(), 'kassamatch.nl');
  const key = readdirSync('dist').find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  assert.ok(key && readFileSync(join('dist', key), 'utf8') === key.replace('.txt', ''));
  const verboden = [/Dave/i, /Wester/i, /batterijmatch/i, /goodfellas/i, /reddit/i, /prijs op aanvraag/i, /geraadpleegd op/i, /check altijd/i, /dit is geen advies/i, /★/, /aggregateRating/, /reviewCount/, /ratingValue/, /sterrenbeoordeling/i, /klantbeoordeling/i, /<img (?![^>]*src="\/img\/(?:home|kop)\/)[^>]*\.(jpe?g|webp)/i /* eigen 3D-beelden van de homepage (27-12) en de koppen (28-12) mogen, foto's van anderen niet */, /shopmatch-site|shopmatch\.nl\/shop-match/];
  for (const f of html) {
    const s = readFileSync(f, 'utf8');
    for (const r of verboden) assert.ok(!r.test(s), `${f} bevat ${r}`);
    // Affiliate-URL's alleen als goedgekeurde partnerlink uit partnerlinks.js.
    for (const m of s.matchAll(/https:\/\/[^"' ]*(pxf\.io|sjv\.io|impact\.com|awin1|tradetracker|daisycon|ds1\.nl|jf79\.net|lt45\.net)[^"' ]*/g)) assert.ok(Object.values(PARTNERLINKS).includes(m[0]) || NETWERK_PRIVACY.includes(m[0]), `${f}: niet-goedgekeurde affiliate-URL ${m[0]}`);
    if (!f.endsWith('404.html')) { assert.match(s, /<link rel="canonical" href="https:\/\/kassamatch.nl\//); assert.ok(!s.includes('noindex'), f); }
    const title = unesc(s.match(/<title>(.*?)<\/title>/)[1]); assert.ok(title.length <= 60, `${f}: titel te lang (${title.length}) ${title}`);
    assert.match(s, /Ook van ons/);
    for (const d of ['boekhoudmatch.nl', 'shopmatch.nl', 'aitoolmatch.nl', 'matchcheck.nl']) assert.ok(s.includes(`https://${d}/`), `${f}: netwerk ${d}`);
    const net = s.slice(s.indexOf('<div class="net">'), s.indexOf('<p class="fine">'));
    assert.equal(net.trim(), `<div class="net"><p class="fh">Ook van ons</p><ul>${[
      ['https://boekhoudmatch.nl/', 'Boekhoud<b>Match</b>.nl', 'Boekhoudprogramma kiezen'],
      ['https://shopmatch.nl/', 'Shop<b>Match</b>.nl', 'Webshopplatform kiezen'],
      ['https://aitoolmatch.nl/', 'AITool<b>Match</b>.nl', 'AI-tools kiezen'],
      ['https://matchcheck.nl/', 'Onderdeel van <b>Matchcheck</b>', 'Alle vergelijkers'],
    ].map(([url, logo, wat]) => `<li><a href="${url}">${logo}</a> · ${wat}</li>`).join('')}</ul></div>`, `${f}: netwerkfooter`);
    assert.ok(!net.includes('kassamatch.nl'), `${f}: netwerkfooter linkt naar zichzelf`);
    assert.ok(!/goodfellas|vanlangenart/i.test(net), `${f}: netwerkfooter bevat een uitgesloten site`);
    for (const a of net.matchAll(/<a [^>]*>/g)) assert.doesNotMatch(a[0], /\srel=/, `${f}: netwerkfooter-rel ${a[0]}`);
    assert.match(s, /<details class="menu">/); assert.match(s, /<footer class="site">/);
    if (/class="src">Door/.test(s)) { assert.match(s, /Door (Niels Dekker|Lotte Vermeulen|Ronald Brouwer) /); assert.doesNotMatch(s, /Redactie|\{\{AUTEUR\}\}/); }
    for (const m of s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(m[1]);
    for (const m of s.matchAll(/href="(\/[^"#?]*)/g)) {
      const p = m[1]; const t = p.endsWith('/') ? join('dist', p, 'index.html') : join('dist', p);
      assert.ok(existsSync(t), `${f}: kapotte link ${p}`);
    }
    for (const m of s.matchAll(/<a [^>]*data-partner-slot="([^"]+)"[^>]*>/g)) {
      const id = m[1]; const href = m[0].match(/href="([^"]+)"/)[1];
      if (PARTNERLINKS[id]) { assert.equal(href, PARTNERLINKS[id]); assert.match(m[0], /rel="sponsored nofollow noopener"/); }
      else { assert.equal(href, AANBIEDERS[id].url, `${f}: ${id}`); assert.match(m[0], /rel="noopener"/); }
      assert.match(m[0], /data-vendor="[a-z]+"/); assert.match(m[0], /data-pos="[a-z0-9_]+"/); assert.match(m[0], /data-cta="outbound"/);
    }
    const sponsored = [...s.matchAll(/<a [^>]*rel="[^"]*sponsored[^"]*"[^>]*>/g)];
    for (const m of sponsored) { assert.match(m[0], /rel="sponsored nofollow noopener"/, `${f}: rel`); assert.doesNotMatch(s.slice(m.index, m.index + 400), /^<a [^>]*>[^<]*<\/a>\s*<span class="partner">/, `${f}: zichtbaar label na sponsored link`); }
    assert.ok(!/<span class="partner">\s*partner ?link/i.test(s), `${f}: zichtbaar label partnerlink`);
  }
  // Belangrijke pagina's bestaan.
  for (const p of ['kassa-match', 'pinautomaat-vergelijken', 'kassasysteem-vergelijken', 'aanbieders', 'goedkoopste-pinautomaat', 'kassasysteem-kiezen', 'transactiekosten-vergelijken', 'bronnen', 'privacy', 'disclaimer', 'contact', 'sumup-vs-zettle', 'mypos-vs-sumup']) assert.ok(existsSync(`dist/${p}/index.html`), p);
  for (const id of Object.keys(AANBIEDERS)) assert.ok(existsSync(`dist/aanbieders/${AANBIEDERS[id].slug}/index.html`), id);
  // Bronnenpagina noemt elke bron-URL.
  const br = readFileSync('dist/bronnen/index.html', 'utf8');
  for (const id of Object.keys(AANBIEDERS)) for (const [, u] of AANBIEDERS[id].bronnen) assert.ok(br.includes(`href="${u}"`), `bronnen mist ${u}`);
  assert.match(br, /Lightspeed/); assert.match(br, /onbekend/i);
  // CCV: huur- en koopprijzen van ccv.eu zichtbaar, geen 'onbekend' meer voor de automaat.
  const ccv = readFileSync('dist/aanbieders/ccv/index.html', 'utf8');
  assert.match(ccv, /€ 25/); assert.match(ccv, /€ 399/); assert.match(ccv, /sinds 1 januari 2027 een vast bedrag van € 0,069/); // tarieven 2027 alleen met ingangsdatum (nieuwsronde 31-12)
  // SumUp Solo Lite € 34 (los) op de vergelijkingspagina; € 44 alleen met oplaadstation.
  const vs = readFileSync('dist/sumup-vs-zettle/index.html', 'utf8');
  assert.match(vs, /Solo Lite € 34 excl\. btw/); assert.ok(!/Solo Lite € 44/.test(vs)); assert.match(vs, /met oplaadstation € 44/);
  // Beide zoekvolgordes (sumup vs izettle / izettle vs sumup); dateModified en lastmod = zichtbare 'Laatst bijgewerkt' (30-10: logo's).
  assert.match(vs, /<title>SumUp (vs|of) iZettle/); assert.match(vs, /<h1>iZettle vs SumUp/); assert.match(vs, /"dateModified":"2027-01-02"/); assert.match(vs, /Laatst bijgewerkt <time datetime="2027-01-02">/); // taalronde 2-1, partnerknop 25-12
  assert.match(readFileSync('dist/sitemap.xml', 'utf8'), /sumup-vs-zettle\/<\/loc><lastmod>2027-01-02</);
  // Uitgebreide aanbiederpagina's: zichtbare FAQ + FAQPage, eigen controledatum, ≥ 600 woorden in <main>.
  for (const slug of ['ccv', 'lightspeed', 'mpluskassa', 'shopify-pos', 'untill', 'zettle', 'sumup', 'mypos', 'mollie']) {
    const s = readFileSync(`dist/aanbieders/${slug}/index.html`, 'utf8');
    const main = s.slice(s.indexOf('<main'), s.indexOf('</main>'));
    assert.ok(main.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length >= 600, `${slug}: te weinig woorden`);
    assert.match(s, /"@type":"FAQPage"/, slug); assert.match(main, /<details>/, slug);
    assert.match(main, slug === 'mollie' ? /datetime="2026-10-23"/ : slug === 'ccv' ? /datetime="2027-01-01"/ : slug === 'zettle' ? /datetime="2026-11-01"/ : ['shopify-pos', 'lightspeed', 'untill'].includes(slug) ? /datetime="2026-10-27"/ : /datetime="2026-10-20"/, slug);
  }
  // Lightspeed: geen onbevestigde maandprijzen op de aanbiederpagina. Retail € 129 maandelijks (of € 99 bij jaarbetaling) is op 27-10 gecontroleerd (tab 'Maandelijks') en staat in de vanafTekst.
  assert.ok(!/\b(129|189|269)\b|€ 29 per extra kassa/.test(readFileSync('dist/aanbieders/lightspeed/index.html', 'utf8')));
  assert.match(readFileSync('dist/kassasysteem-vergelijken/index.html', 'utf8'), /€ 129 per maand maandelijks of € 99 per maand bij jaarbetaling \(retail\)/);
  assert.ok(!/\b(189|269)\b/.test(readFileSync('dist/kassasysteem-vergelijken/index.html', 'utf8')));
  // Shopify POS: partnerlink ongewijzigd (via knop()).
  assert.ok(readFileSync('dist/aanbieders/shopify-pos/index.html', 'utf8').includes(`href="${PARTNERLINKS.shopify}" rel="sponsored nofollow noopener"`));
  assert.match(readFileSync('dist/aanbieders/shopify-pos/index.html', 'utf8'), /€ 28 per maand/);
});

test('build (preview): noindex, Disallow, BASE-paden, geen CNAME', () => {
  execSync('node build.mjs', { env: { ...process.env, BASE: '/kassamatch-site', GO_LIVE: '' } });
  const s = readFileSync('dist/index.html', 'utf8');
  assert.match(s, /<meta name="robots" content="noindex">/);
  assert.match(s, /href="\/kassamatch-site\/kassa-match\/"/);
  assert.match(s, /<link rel="canonical" href="https:\/\/kassamatch.nl\/">/);
  assert.match(readFileSync('dist/robots.txt', 'utf8'), /Disallow: \//);
  assert.ok(!existsSync('dist/CNAME'));
});

test('analytics: consent-script met vendor_click (vendor, page, position, cta_type) en match_cta', () => {
  const c = readFileSync('src/assets/js/consent.js', 'utf8');
  assert.match(c, /track\('vendor_click', \{ vendor: t\.dataset\.vendor, page: location\.pathname, position: t\.dataset\.pos, cta_type: t\.dataset\.cta \}\)/);
  assert.match(c, /track\('match_cta'/);
  execSync('node build.mjs', { env: { ...process.env, BASE: '', GO_LIVE: '1', GA_ID: 'G-TEST1234' } });
  const s = readFileSync('dist/index.html', 'utf8');
  assert.match(s, /data-ga="G-TEST1234"/); assert.match(s, /src="\/js\/consent.js"/); assert.match(s, /googletagmanager/);
  assert.match(readFileSync('dist/privacy/index.html', 'utf8'), /_ga/);
  // Zonder ID: geen consent-script en geen Google.
  execSync('node build.mjs', { env: { ...process.env, BASE: '', GO_LIVE: '1', GA_ID: '' } });
  const z = readFileSync('dist/index.html', 'utf8');
  assert.ok(!z.includes('googletagmanager')); assert.ok(!z.includes('consent.js'));
});
