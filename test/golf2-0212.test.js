// AEO + CRO Golf 2 (2-12-2026): direct antwoord 40–60 woorden onder de H1, note-CTA, FAQ zichtbaar = FAQPage-schema (3–5), datums = pushdatum, hubs ongewijzigd.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { revisieDatum } from './nuchter-datums-helper.mjs';
const read = (p) => readFileSync(p, 'utf8');
const tekst = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const k = (s) => tekst(s).replace(/\s+/g, '');
const ld = (h) => [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap((m) => { const j = JSON.parse(m[1]); return j['@graph'] || [j]; });
const G2_UPD = '2026-12-02';
const G2_PADEN = ['/sumup-vs-zettle/', '/goedkoopste-pinautomaat/'];
test('Golf 2: direct antwoord + note-CTA, FAQ-schema = zichtbare FAQ, datums 2026-12-02, hubs ongewijzigd', () => {
  execSync('node build.mjs', { env: { ...process.env, BASE: '', PREVIEW: '', GO_LIVE: '1' }, stdio: 'ignore' });
  const sm = read('dist/sitemap.xml');
  for (const p of G2_PADEN) {
    const h = read(`dist${p}index.html`).replace(/<!--a-->[\s\S]*?<!--\/a-->/g, ''); // zonder het beeld van de aankleding (28-12)
    const dG = revisieDatum(p, G2_UPD); // auteursnamen 6-12 tilt verder
    assert.ok(sm.includes(`<loc>https://kassamatch.nl${p}</loc><lastmod>${dG}</lastmod>`), p);
    assert.match(h, new RegExp(`Laatst bijgewerkt <time datetime="${dG}">`), p);
    assert.match(h, new RegExp(`"dateModified": ?"${dG}"`), p);
    assert.match(h, /"datePublished": ?"2026-10-19"/, p);
    const na = h.slice(h.indexOf('</h1>'));
    const lead = tekst(na.match(/<p class="lead">(.*?)<\/p>/s)[1]);
    const n = lead.split(' ').filter((w) => /\w/.test(w)).length;
    assert.ok(n >= 40 && n <= 60, `${p}: direct antwoord ${n} woorden`);
    assert.match(na, /<p class="lead">.*?<\/p>\n<p class="note"><strong>[^<]+<\/strong>[^]*?href="\/kassa-match\/"/s, `${p}: note-CTA direct onder het antwoord`);
    const faq = ld(h).find((x) => x['@type'] === 'FAQPage');
    assert.ok(faq && faq.mainEntity.length >= 3 && faq.mainEntity.length <= 5, `${p}: FAQPage`);
    const zichtbaar = [...h.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/gs)].map((m) => [m[1], m[2]]);
    for (const q of faq.mainEntity) assert.ok(zichtbaar.some(([v, a]) => k(v) === k(q.name) && k(a) === k(q.acceptedAnswer.text)), `${p}: ${q.name}`);
  }
  for (const [p, d] of [['/', revisieDatum('/', '2026-12-03')], ['/aanbieders/', revisieDatum('/aanbieders/', '2026-12-03')], ['/gidsen/', revisieDatum('/gidsen/', '2026-11-25')]]) { // / en /aanbieders/: myPOS-deeplink 3-12 (eerder partners eerst 2-12)
    assert.ok(sm.includes(`<loc>https://kassamatch.nl${p}</loc><lastmod>${d}</lastmod>`), p);
  }
});
