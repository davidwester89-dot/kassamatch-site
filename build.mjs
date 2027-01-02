import { nuchterDatum } from './src/nuchter-datums.mjs';
import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { vulAuteur, tilAuteur } from './src/auteurs.mjs';
import { kleedAan } from './src/aankleding.mjs';
import { layout, SITE, BASE, PREVIEW } from './src/layout.mjs';
import { partnerNoten, NOOT_HTML } from './src/lib/partnerlinks.js';
import { DR_UPD, DR_PADEN, NOOT_UPD, NOOT_PADEN, DEEPLINK_PADEN, kortNoot } from './src/l7-design-0212.mjs';
import * as P from './src/pages.mjs';
import { maakLogoCellen } from './src/lib/logo-cellen.mjs';
import { AANBIEDERS } from './src/lib/aanbieders.js';
import { merkBestand } from './src/lib/pinlijst.js';
import { LOGO_MERK } from './src/lib/logos.js';
import { PARTNERTIP_PADEN, metPartnertip } from './src/partnertip.mjs';
const OUT = 'dist';
// AEO + CRO Golf 2 (2-12-2026): direct antwoord onder de H1, note-CTA en extra FAQ op twee gidsen (GSC 28 d: 114 en 61 imp, pos 24 en 20,5, 0 klikken).
// Alleen eigen bodywijziging; hubs niet tillen. Na nuchterDatum, zodat de pushdatum wint.
export const G2_UPD = '2026-12-02';
export const G2_PADEN = new Set(['/sumup-vs-zettle/', '/goedkoopste-pinautomaat/']);
rmSync(OUT, { recursive: true, force: true });
// Logo's in tabelcellen met precies de naam van een aanbieder (30-10); zelfde vak voor iedereen, alleen beeld.
const logoCellen = maakLogoCellen(Object.entries(AANBIEDERS).filter(([id]) => LOGO_MERK[id]).map(([id, a]) => ({ namen: [...new Set([a.naam, a.naam.split(' (')[0], LOGO_MERK[id]])], src: `${BASE}/logos/${id}.png`, merk: LOGO_MERK[id] })), { productrijen: true });
const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, p.endsWith('.html') ? kleedAan(vulAuteur(p, logoCellen(s)), p.slice(OUT.length).replace(/\\/g, '/').replace(/index\.html$/, ''), BASE) : vulAuteur(p, s)); };
// L7 30-10: pagina's waar logo's van de aanbieders bijkwamen (tabellen, kaarten, aanbiederpagina's, keuzehulp): bijgewerkt-datum, lastmod en dateModified.
const LOGO_UPD = '2026-10-30';
// L1/L4 03-11: Zettle PayPal Reader reguliere prijs (€ 79, shop.zettle.com/nl), aanbieding zonder einddatum weg. Pagina's met die prijs of de bronlijst.
const ZETTLE_UPD = '2026-11-03';
const ZETTLE_PADEN = new Set(['/', '/kassa-match/', '/pinautomaat-vergelijken/', '/kassasysteem-vergelijken/', '/aanbieders/', '/aanbieders/zettle/', '/sumup-vs-zettle/', '/gidsen/', '/goedkoopste-pinautomaat/', '/kassasysteem-kiezen/', '/transactiekosten-vergelijken/', '/bronnen/']);
// L4 03-11: Mollie-korting van 23-10 zonder einddatum weg (hardwareNoot, tekst en FAQ op /aanbieders/mollie/; hardwareNoot wordt verder nergens getoond).
const MOLLIE_PADEN = new Set(['/aanbieders/mollie/']);
const LOGO_PADEN = new Set(['/', '/kassa-match/', '/pinautomaat-vergelijken/', '/kassasysteem-vergelijken/', '/aanbieders/', '/aanbieders/ccv/', '/aanbieders/mollie/', '/aanbieders/mpluskassa/', '/aanbieders/mypos/', '/aanbieders/sumup/', '/aanbieders/untill/', '/aanbieders/lightspeed/', '/aanbieders/shopify-pos/', '/aanbieders/zettle/', '/sumup-vs-zettle/', '/transactiekosten-vergelijken/', '/bronnen/']);
// Elke lastmod-lift vanaf de inhaallagen (pushdagen ≥ 24-11) krijgt dateModified (SEO-les 23-11),
// ook als het template die nog niet had. Oudere lifts blijven ongemoeid (geen extra schema).
const COLLECTION_PADEN = new Set(['/aanbieders/', '/gidsen/', '/bronnen/']);
const PAGE_TYPES_WITH_DM = new Set(['WebPage', 'CollectionPage', 'Blog', 'WebApplication', 'AboutPage', 'ContactPage', 'Article', 'BlogPosting']);
const pageSchema = (type, path, name, description, dateModified) => ({
  '@context': 'https://schema.org', '@type': type, name, url: SITE.domain + path,
  ...(description ? { description } : {}), inLanguage: 'nl-NL', dateModified,
});
const ensureDateModified = (pg, upd) => {
  const schema = [...(pg.schema || [])].map((x) => ('dateModified' in x ? { ...x, dateModified: upd } : x));
  if (schema.some((x) => 'dateModified' in x)) return schema;
  const idx = schema.findIndex((x) => PAGE_TYPES_WITH_DM.has(x['@type']));
  if (idx >= 0) return schema.map((x, i) => (i === idx ? { ...x, dateModified: upd } : x));
  const type = COLLECTION_PADEN.has(pg.path) ? 'CollectionPage' : 'WebPage';
  return [...schema, pageSchema(type, pg.path, pg.h1 || pg.title || pg.path, pg.description, upd)];
};
const bijgewerkt = (pg, upd) => ({
  ...pg, lastmod: upd, stamp: { ...pg.stamp, updated: upd },
  ...(pg.article ? { article: { ...pg.article, updated: upd } } : {}),
  schema: upd >= '2026-11-24' ? ensureDateModified(pg, upd) : (pg.schema ? pg.schema.map((x) => ('dateModified' in x ? { ...x, dateModified: upd } : x)) : pg.schema),
});
// L7 05-11: interne-links-experiment — bodywijziging op bronpagina's + hubs (regel D: max van kinderen).
const LINKS_UPD = '2026-11-05';
const LINKS_PADEN = new Set(['/sumup-vs-zettle/', '/aanbieders/ccv/', '/aanbieders/mypos/', '/aanbieders/', '/gidsen/']);
// L7 10-11: winkeltarieven Shopify POS. Body op /aanbieders/shopify-pos/; bronlink ook op vergelijken, kiezen en /bronnen/.
// /aanbieders/ en /gidsen/ zijn hubs.
const SHOPIFY_TARIEF_UPD = '2026-11-10';
const SHOPIFY_TARIEF_PADEN = new Set(['/aanbieders/shopify-pos/', '/aanbieders/', '/gidsen/', '/kassasysteem-vergelijken/', '/kassasysteem-kiezen/', '/bronnen/']);

// L7 11-11: nieuwe gids /mypos-vs-sumup/. Alleen pagina's met eigen bodywijziging: de gids, /gidsen/ (nieuwe kaart)
// en /aanbieders/mypos/ + /aanbieders/sumup/ (RELATED-link). Hub /aanbieders/ blijft op 10-11 (geen eigen
// bodywijziging; notHub in scripts/l7.config.mjs, SEO/SC-review 52ee166 B2).
const MYPOS_VS_UPD = '2026-11-11';
const MYPOS_VS_PADEN = new Set(['/mypos-vs-sumup/', '/gidsen/', '/aanbieders/mypos/', '/aanbieders/sumup/']);

// L7 16-11: onbetaalde knoppen Mollie, Zettle, MplusKASSA en unTill → bronlink (NEUTRAAL in partnerlinks.js).
// Alleen pagina's met eigen body- of clientwijziging (quiz gebruikt knop()). Hub /aanbieders/ heeft hier
// wél een eigen bodywijziging, dus 16-11; blijft notHub zodat latere kinderen hem niet tillen.
// /gidsen/ heeft geen eigen bodywijziging en blijft 11-11 (kinderen-regex sluit /aanbieders/ en /kassa-match/ uit).
const NEUTRAAL_UPD = '2026-11-16';
const NEUTRAAL_PADEN = new Set(['/aanbieders/', '/aanbieders/mollie/', '/aanbieders/zettle/', '/aanbieders/mpluskassa/', '/aanbieders/untill/', '/kassa-match/']);
// L7 24-11: onbetaalde knoppen SumUp, CCV en Lightspeed → bronlink (NEUTRAAL in partnerlinks.js). Alleen pagina's met eigen
// body- of clientwijziging: hub /aanbieders/ (eigen kaartknoppen), de drie aanbiederpagina's en /kassa-match/ (quiz gebruikt knop()).
// /gidsen/ en /mypos-vs-sumup/ krijgen geen datum: geen eigen bodywijziging. Vóór nuchterDatum, zodat de stempeltekst meegaat.
const BRONLINK2_UPD = '2026-11-24';
const BRONLINK2_PADEN = new Set(['/aanbieders/', '/aanbieders/sumup/', '/aanbieders/ccv/', '/aanbieders/lightspeed/', '/kassa-match/']);
// L7 25-11: nieuwe gids /pinautomaat-huren-of-kopen/ (eigen datum 25-11 in pages.mjs). /gidsen/ heeft een eigen bodywijziging
// (nieuwe kaart + verwijzing in 'Huren of kopen'), dus 25-11. /bronnen/ krijgt de nieuwe bron (CCV Tap to Pay), dus ook 25-11.
// /goedkoopste-pinautomaat/ krijgt een inhoudelijke inlink naar de nieuwe gids, dus ook 25-11.
// Geen andere pagina's: geen eigen bodywijziging.
const HUREN_KOPEN_UPD = '2026-11-25';
const HUREN_KOPEN_PADEN = new Set(['/gidsen/', '/bronnen/', '/goedkoopste-pinautomaat/']);
// L7 26-11: CCV-koopprijs (vanaf € 399) op / en /pinautomaat-vergelijken/, officiële kooppagina als bron.
// /gidsen/ tilt niet mee: geen eigen bodywijziging (SC a1e4b61); blijft 25-11.
const CCV_KOOP_UPD = '2026-11-26';
const CCV_KOOP_PADEN = new Set(['/', '/pinautomaat-vergelijken/']);
// L7 3-12: partnerblog /kassarollen-pinrollen/ (eigen datum in src/kassarollen.mjs). Eigen bodywijziging: /gidsen/ (nieuwe kaart),
// /pinautomaat-vergelijken/ en /mypos-vs-sumup/ (inlink), /privacy/ (Daisycon als netwerk erbij; PRIVACY_UPDATED staat al op 3-12).
const KR_UPD = '2026-12-03';
const KR_PADEN = new Set(['/gidsen/', '/pinautomaat-vergelijken/', '/mypos-vs-sumup/']);
// L7 4-12: partnerblog /klantvragen-winkel-horeca/ (Trengo). Eigen bodywijziging: /gidsen/ (nieuwe kaart).
const TR_UPD = '2026-12-04';
const TR_PADEN = new Set(['/gidsen/']);
// L7 6-12 (SEO/AEO-ronde): direct antwoord als lead op aanbiederpagina's SumUp, CCV, unTill.
// L7 14-12: partnerblog /shopify-pos-kosten/. Eigen bodywijziging: /gidsen/ (nieuwe kaart), /kassasysteem-vergelijken/ en
// /kassasysteem-kiezen/ (inlink). Na tilAuteur, anders zet die de datum terug naar 6-12.
const SP_UPD = '2026-12-14';
const SP_PADEN = new Set(['/gidsen/', '/kassasysteem-vergelijken/', '/kassasysteem-kiezen/']);
// L7 19-12: partnerblog /reserveringssysteem-restaurant/ (Couverto). Eigen bodywijziging: /gidsen/ (kaart), /kassasysteem-horeca/ (inlink).
const CV_UPD = '2026-12-19';
const CV_PADEN = new Set(['/gidsen/', '/kassasysteem-horeca/']);
// L7 20-12 (taalronde): 'staan naast elkaar in' (woordvolgorde) op /gidsen/, /shopify-pos-kosten/, /reserveringssysteem-restaurant/.
const TAAL20_UPD = '2026-12-20';
const TAAL20_PADEN = new Set(['/gidsen/', '/shopify-pos-kosten/', '/reserveringssysteem-restaurant/']);
const TAAL21_UPD = '2026-12-21';
// L7 21-12 (zoekvolume): /aanbieders/shopify-pos/ op 'shopify kassasysteem'; /gidsen/ + /pinautomaat-huren-of-kopen/ inlink naar nieuw blog.
const TAAL21_PADEN = new Set(['/aanbieders/lightspeed/', '/aanbieders/shopify-pos/', '/gidsen/', '/pinautomaat-huren-of-kopen/']);
// L7 22-12 (taalronde): 'staan naast elkaar in' (huren of kopen), 'De kosten ... bestaan uit vier delen' (Shopify POS), 'Volgens SumUp gebeurt dat' (Tap to Pay).
// Jaarwissel 1-1-2027: H1 en kaart 'Goedkoopste pinautomaat 2027' (titels van andere pagina's: geen bodywijziging).
const TAAL0201_UPD = '2027-01-02';
const TAAL0201_PADEN = new Set(['/sumup-vs-zettle/']); // taalronde 2-1
const JAAR27_UPD = '2027-01-01';
const JAAR27_PADEN = new Set(['/', '/gidsen/', '/goedkoopste-pinautomaat/', '/aanbieders/ccv/']);
const TAAL31_UPD = '2026-12-31';
const TAAL31_PADEN = new Set(['/aanbieders/ccv/', '/aanbieders/', '/aanbieders/mollie/', '/aanbieders/sumup/', '/aanbieders/zettle/', '/bronnen/', '/gidsen/', '/goedkoopste-pinautomaat/', '/', '/kassa-match/', '/pinautomaat-huren-of-kopen/', '/pinautomaat-vergelijken/', '/transactiekosten-vergelijken/']); // Clover-actie CCV weg; CCV-tarieven vanaf 1-1-2027 (nieuwsronde 31-12)
const TAAL30_UPD = '2026-12-30';
const TAAL30_PADEN = new Set(['/reserveringssysteem-restaurant/']); // taalronde 30-12
const TAAL29_UPD = '2026-12-29';
const TAAL29_PADEN = new Set(['/kassasysteem-horeca/', '/aanbieders/mypos/']); // taalronde 29-12
const TAAL27_UPD = '2026-12-27';
const TAAL27_PADEN = new Set(['/', '/mypos-vs-sumup/']); // nieuwe homepage 27-12, taalronde 27-12
const TAAL26_UPD = '2026-12-26';
const TAAL26_PADEN = new Set(['/aanbieders/ccv/', '/mypos-vs-sumup/', '/sumup-vs-zettle/', '/aanbieders/lightspeed/', '/aanbieders/untill/', '/aanbieders/sumup/']); // laatste drie: zoekwoordronde 26-12; // taalronde 26-12
const TAAL25_UPD = '2026-12-25';
const TAAL25_PADEN = new Set(['/aanbieders/mollie/', '/aanbieders/mypos/', '/kassasysteem-horeca/', '/kassa-match/', '/pinautomaat-vergelijken/', '/reserveringssysteem-restaurant/']); // naamruil ToolMatch (reserveringssysteem) en taalronde 25-12 (laatste twee: tekst uit aanbieders.js in de uitslag)
const TAAL24_UPD = '2026-12-24';
const TAAL24_PADEN = new Set(['/pinautomaat-vergelijken/', '/aanbieders/sumup/', '/gidsen/']); // taalronde 24-12
const TAAL23_UPD = '2026-12-23';
const TAAL23_PADEN = new Set(['/goedkoopste-pinautomaat/']); // taalronde 23-12
const TAAL22_UPD = '2026-12-22';
const TAAL22_PADEN = new Set(['/pinautomaat-huren-of-kopen/', '/aanbieders/shopify-pos/', '/telefoon-als-pinautomaat/',
  '/transactiekosten-vergelijken/', '/goedkoopste-pinautomaat/']); // laatste twee: AEO 22-12 (antwoorden op vragen uit GSC)
const AEO6_UPD = '2026-12-06';
const AEO6_PADEN = new Set(['/aanbieders/sumup/', '/aanbieders/ccv/', '/aanbieders/untill/']);

// L7 25-12: partnerknop onder de lead op pagina's met vertoningen maar zonder betaalde link (src/partnertip.mjs).
const PARTNERTIP_UPD = '2026-12-25';
export const pages = [P.home, P.quiz, P.pinVergelijk, P.kassaVergelijk, P.aanbiedersHub, ...P.aanbiederPages, P.sumupVsZettle, P.myposVsSumup, P.hurenKopen, P.kassarollen, P.klantvragen, P.shopifyPosKosten, P.reserveringssysteem, P.telefoonPin, P.gidsHub, ...P.guides, P.bronnen, P.over, P.privacy, P.disclaimer, P.contact, P.notfound].map((p) => (LOGO_PADEN.has(p.path) ? bijgewerkt(p, LOGO_UPD) : p)).map((p) => (ZETTLE_PADEN.has(p.path) || MOLLIE_PADEN.has(p.path) ? bijgewerkt(p, ZETTLE_UPD) : p)).map((p) => (LINKS_PADEN.has(p.path) ? bijgewerkt(p, LINKS_UPD) : p)).map((p) => (SHOPIFY_TARIEF_PADEN.has(p.path) ? bijgewerkt(p, SHOPIFY_TARIEF_UPD) : p)).map((p) => (MYPOS_VS_PADEN.has(p.path) ? bijgewerkt(p, MYPOS_VS_UPD) : p)).map((p) => (NEUTRAAL_PADEN.has(p.path) ? bijgewerkt(p, NEUTRAAL_UPD) : p)).map((p) => (BRONLINK2_PADEN.has(p.path) ? bijgewerkt(p, BRONLINK2_UPD) : p)).map((p) => (HUREN_KOPEN_PADEN.has(p.path) ? bijgewerkt(p, HUREN_KOPEN_UPD) : p)).map((p) => (CCV_KOOP_PADEN.has(p.path) ? bijgewerkt(p, CCV_KOOP_UPD) : p)).map(nuchterDatum).map((p) => (G2_PADEN.has(p.path) ? bijgewerkt(p, G2_UPD) : p)).map((p) => (KR_PADEN.has(p.path) ? bijgewerkt(p, KR_UPD) : p)).map((p) => (TR_PADEN.has(p.path) ? bijgewerkt(p, TR_UPD) : p)).map((p) => (AEO6_PADEN.has(p.path) ? bijgewerkt(p, AEO6_UPD) : p)).map((p) => (DR_PADEN.has(p.path) ? bijgewerkt(p, NOOT_PADEN.has(p.path) || DEEPLINK_PADEN.has(p.path) ? NOOT_UPD : DR_UPD) : p)).map(tilAuteur).map((p) => (SP_PADEN.has(p.path) ? bijgewerkt(p, SP_UPD) : p)).map((p) => (CV_PADEN.has(p.path) ? bijgewerkt(p, CV_UPD) : p)).map((p) => (TAAL20_PADEN.has(p.path) ? bijgewerkt(p, TAAL20_UPD) : p)).map((p) => (TAAL21_PADEN.has(p.path) ? bijgewerkt(p, TAAL21_UPD) : p)).map((p) => (TAAL22_PADEN.has(p.path) ? bijgewerkt(p, TAAL22_UPD) : p)).map((p) => (TAAL23_PADEN.has(p.path) ? bijgewerkt(p, TAAL23_UPD) : p)).map((p) => (TAAL24_PADEN.has(p.path) ? bijgewerkt(p, TAAL24_UPD) : p)).map((p) => (TAAL25_PADEN.has(p.path) ? bijgewerkt(p, TAAL25_UPD) : p)).map((p) => (PARTNERTIP_PADEN.has(p.path) ? metPartnertip(bijgewerkt(p, PARTNERTIP_UPD)) : p)).map((p) => (TAAL26_PADEN.has(p.path) ? bijgewerkt(p, TAAL26_UPD) : p)).map((p) => (TAAL27_PADEN.has(p.path) ? bijgewerkt(p, TAAL27_UPD) : p)).map((p) => (TAAL29_PADEN.has(p.path) ? bijgewerkt(p, TAAL29_UPD) : p)).map((p) => (TAAL30_PADEN.has(p.path) ? bijgewerkt(p, TAAL30_UPD) : p)).map((p) => (TAAL31_PADEN.has(p.path) ? bijgewerkt(p, TAAL31_UPD) : p)).map((p) => (JAAR27_PADEN.has(p.path) ? bijgewerkt(p, JAAR27_UPD) : p)).map((p) => (TAAL0201_PADEN.has(p.path) ? bijgewerkt(p, TAAL0201_UPD) : p));
for (const p of pages) write(p.path.endsWith('.html') ? join(OUT, p.path) : join(OUT, p.path, 'index.html'), kortNoot(p.path, partnerNoten(layout(p)), NOOT_HTML));
cpSync('src/assets/js', join(OUT, 'js'), { recursive: true });
cpSync('src/lib', join(OUT, 'js/lib'), { recursive: true, filter: (p) => !/logo-(rechten|cellen)\.m?js$/.test(p) }); // alleen build-time, niet publiceren
cpSync('src/assets/img', join(OUT, 'img'), { recursive: true, filter: (f) => !f.endsWith('.md') });
for (const id of Object.keys(AANBIEDERS)) cpSync(`scripts/merken/${merkBestand(id)}.png`, join(OUT, `img/merken/${merkBestand(id)}.png`)); // iconen op de homepage
cpSync('src/assets/og', join(OUT, 'og'), { recursive: true });
cpSync('src/assets/logos', join(OUT, 'logos'), { recursive: true, filter: (f) => !f.endsWith('.md') });
cpSync('src/assets/icons', OUT, { recursive: true });
cpSync('src/assets/fonts', join(OUT, 'fonts'), { recursive: true });
cpSync('src/root', OUT, { recursive: true });
// CNAME pas bij livegang (GO_LIVE=1). Zonder CNAME blijft dit een preview op github.io.
if (process.env.GO_LIVE === '1') write(join(OUT, 'CNAME'), 'kassamatch.nl\n');
write(join(OUT, '.nojekyll'), '');
write(join(OUT, 'robots.txt'), PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\n# AI-zoekmachines en antwoordmachines zijn welkom\nUser-agent: GPTBot\nUser-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nUser-agent: PerplexityBot\nUser-agent: Perplexity-User\nUser-agent: ClaudeBot\nUser-agent: Claude-SearchBot\nUser-agent: Google-Extended\nUser-agent: Applebot-Extended\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
write(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `<url><loc>${SITE.domain}${p.path}</loc><lastmod>${p.lastmod || SITE.updated}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${pages.length} pages → ${OUT}/${PREVIEW ? ` (preview, BASE=${BASE || '/'})` : ''}`);
