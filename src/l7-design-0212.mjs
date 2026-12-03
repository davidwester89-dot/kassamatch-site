// Conversie-design + partners eerst (Dave 2-12-2026). Eigen bodywijziging op deze pagina's; de partnerzin wordt hier korter.
export const DR_UPD = '2026-12-02';
// Sitecheck 2-12 avond: partnerzin overal kort, want partners staan bovenaan; contact: 'of de volgorde' eruit. Bodywijziging.
export const NOOT_UPD = '2026-12-03'; // live na middernacht
export const NOOT_PADEN = new Set(['/aanbieders/mypos/', '/aanbieders/shopify-pos/', '/kassa-match/', '/mypos-vs-sumup/', '/pinautomaat-huren-of-kopen/', '/contact/']);
// myPOS-knop naar de productpagina pinapparaten (3-12-2026): bodywijziging op home en /aanbieders/.
export const DEEPLINK_PADEN = new Set(['/', '/aanbieders/']);
export const DR_PADEN = new Set(['/', '/aanbieders/', '/kassasysteem-vergelijken/', '/over/', ...NOOT_PADEN]);
export const PEERST_PADEN = new Set(['/', '/aanbieders/', '/kassasysteem-vergelijken/']);
export const NOOT_KORT = '<p class="pnoot">Sommige links zijn partnerlinks.</p>';
export const kortNoot = (path, html, noot) => (PEERST_PADEN.has(path) ? html.replaceAll(noot, NOOT_KORT) : html);
