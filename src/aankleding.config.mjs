// Welk beeld hoort bij welke pagina (zie aankleding.mjs). De eerste regel die past, telt. Beelden: src/assets/img/kop/<naam>.webp en <naam>-k.webp.
// Nieuwe pagina's krijgen vanzelf een beeld via de woorden in het adres; wil je iets anders, zet dan een regel bovenaan.
export const REGELS = [
  [/^\/$/, null],
  [/^\/blog\/$/, 'blog'], [/^\/(gidsen|bronnen)\/$/, 'gidsen'], [/^\/contact\//, 'contact'], [/^\/(privacy|disclaimer|voorwaarden)\//, 'privacy'],
  [/^\/over\//, 'kassa'], [/^\/aanbieders\/$/, 'aanbieders'], [/kassa-match/, 'kassa'], [/-vs-|huren-of-kopen/, 'versus'],
  [/transactiekosten/, 'rekenen'], [/goedkoopste|kosten|prijs/, 'kosten'], [/^\/(kassasysteem|pinautomaat)-vergelijken\//, 'vergelijken'],
  [/rollen/, 'rollen'], [/klantvragen/, 'klant'], [/reservering/, 'reserveren'], [/horeca|restaurant|untill|mplus/, 'horeca'], [/telefoon/, 'telefoon'],
  [/shopify|webshop/, 'webshop'], [/mollie|ccv|mypos|sumup|zettle|pin/, 'pin'], [/2027/, 'jaar2027'], [/^\//, 'kassa'],
];
// Groot beeld halverwege een lang artikel (vóór het derde kopje).
export const MIDDEN = [
  [/^\/(aanbieders\/$|gidsen|bronnen|contact|privacy|disclaimer|over|kassa-match|kassasysteem-vergelijken|pinautomaat-vergelijken)/, null],
  [/-vs-|huren-of-kopen|goedkoopste/, 'pin'], [/transactiekosten|telefoon/, 'kosten'], [/mollie|ccv|mypos|sumup|zettle/, 'telefoon'],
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
export const EIGEN = {}; // voor(html, pad) en na(html, pad, beeld): extra stappen voor deze site
