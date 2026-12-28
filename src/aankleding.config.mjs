// Welk beeld hoort bij welke pagina (zie aankleding.mjs). De eerste regel die past, telt. Beelden: src/assets/img/kop/<naam>.webp en <naam>-k.webp.
// Aanbieder = foto van de fabrikant zelf (foto-<merk> of scene-<merk>, bron in src/assets/img/kop/BRONNEN.md), geen algemeen beeld dat op elke aanbieder terugkomt.
// Nieuwe pagina's krijgen vanzelf een beeld via de woorden in het adres; wil je iets anders, zet dan een regel bovenaan.
import { existsSync } from 'node:fs';
const A = '<!--a-->', Z = '<!--/a-->';
// Hoofdfoto per aanbieder: de adresnaam in /aanbieders/<naam>/ en in <naam>-vs-<naam>.
const FOTO = { ccv: 'foto-ccv', lightspeed: 'foto-lightspeed', mollie: 'scene-mollie', mpluskassa: 'scene-mplus', mypos: 'scene-mypos', 'shopify-pos': 'scene-shopify-pos', sumup: 'scene-sumup-solo', untill: 'scene-untill', zettle: 'foto-zettle' };
const paar = (pad) => pad.split('/').filter(Boolean).at(-1).split('-vs-').map((m) => FOTO[m] || `foto-${m}`).join('+');
const merk = (pad) => { const m = pad.split('/')[2]; return FOTO[m] || `foto-${m}`; };
export const REGELS = [
  [/^\/$/, null],
  [/^\/blog\/$/, 'blog'], [/^\/(gidsen|bronnen)\/$/, 'gidsen'], [/^\/contact\//, 'contact'], [/^\/(privacy|disclaimer|voorwaarden)\//, 'privacy'],
  [/^\/aanbieders\/[^/]+\//, merk], [/^\/[^/]+-vs-[^/]+\/$/, paar], [/^\/pinautomaat-vergelijken\//, 'scene-mypos+scene-sumup-solo+foto-zettle+scene-mollie'],
  [/shopify-pos-kosten/, 'scene-shopify-pin'],
  [/^\/over\//, 'kassa'], [/^\/aanbieders\/$/, 'aanbieders'], [/kassa-match/, 'kassa'], [/-vs-|huren-of-kopen/, 'versus'],
  [/transactiekosten/, 'rekenen'], [/goedkoopste|kosten|prijs/, 'kosten'], [/^\/(kassasysteem|pinautomaat)-vergelijken\//, 'vergelijken'],
  [/rollen/, 'rollen'], [/klantvragen/, 'klant'], [/reservering/, 'reserveren'], [/horeca|restaurant|untill|mplus/, 'horeca'], [/telefoon/, 'telefoon'],
  [/shopify|webshop/, 'webshop'], [/mollie|ccv|mypos|sumup|zettle|pin/, 'pin'], [/2027/, 'jaar2027'], [/^\//, 'kassa'],
];
// Groot beeld halverwege een lang artikel (vóór het derde kopje).
export const MIDDEN = [
  [/^\/(aanbieders\/$|gidsen|bronnen|contact|privacy|disclaimer|over|kassa-match|kassasysteem-vergelijken|pinautomaat-vergelijken)/, null],
  [/aanbieders\/ccv/, 'scene-ccv'], [/aanbieders\/sumup/, 'scene-sumup'], [/aanbieders\/zettle/, 'scene-zettle'], [/aanbieders\/shopify/, 'scene-shopify-pin'],
  [/mypos-vs-sumup/, 'scene-sumup'], [/sumup-vs-zettle|goedkoopste/, 'scene-zettle'], [/shopify-pos-kosten/, 'scene-shopify-pos'],
  [/-vs-|huren-of-kopen/, 'pin'], [/transactiekosten|telefoon/, 'kosten'], [/mollie|ccv|mypos|sumup|zettle/, 'telefoon'],
  [/rollen/, 'pin'], [/horeca|untill|mplus/, 'reserveren'], [/reservering|klantvragen/, 'horeca'], [/shopify/, 'pin'], [/^\//, 'kosten'],
];
export const SLOT = {
  overslaan: /^\/(privacy|disclaimer|bronnen)\//,
  beeld: (pad) => (/^\/over|kassasysteem-kiezen|kassasysteem-vergelijken/.test(pad) ? 'aanbieders' : /kassa-match/.test(pad) ? 'vergelijken' : 'kassa'),
  blok: (pad, base) => (/kassa-match/.test(pad)
    ? { kop: 'Liever alles naast elkaar?', zin: 'Bekijk alle kassasystemen op prijs, functies en wat er vast in zit.', knop: `<a class="btn" href="${base}/kassasysteem-vergelijken/">Kassasystemen vergelijken</a>` }
    : { kop: 'Welke kassa past bij jouw zaak?', zin: 'Een paar vragen over je zaak en je weet welk kassasysteem of welke pinautomaat past.', knop: `<a class="btn" href="${base}/kassa-match/" data-cta="slot_match">Doe de KassaMatch</a>` }),
};
export const KAART_OVERSLAAN = /^$/; // pagina's waar kaarten geen beeld krijgen
// voor(html, pad) en na(html, pad, beeld): extra stappen voor deze site. Overzicht aanbieders: op elke kaart de foto van dat merk.
export const EIGEN = {
  na(html, pad, beeld) {
    if (pad !== '/aanbieders/') return html;
    return html.split(/(?=<li class="pcard)/).map((k) => {
      const m = k.startsWith('<li class="pcard') && k.match(/<h[23]><a href="\/aanbieders\/([^/"]+)\//), n = m && FOTO[m[1]];
      return n && existsSync(`src/assets/img/kop/${n}-k.webp`) ? k.replace(/^<li[^>]*>/, (t) => `${t}${A}<span class="pc-foto">${beeld(n, { klein: true })}</span>${Z}`) : k;
    }).join('');
  },
};
