// Onafhankelijke verwachting voor de stijlrelease van 18 november 2026.
export const STIJL_PADEN = new Set([
  "/aanbieders/ccv/",
  "/aanbieders/lightspeed/",
  "/aanbieders/mollie/",
  "/aanbieders/mpluskassa/",
  "/aanbieders/mypos/",
  "/aanbieders/shopify-pos/",
  "/aanbieders/sumup/",
  "/aanbieders/untill/",
  "/aanbieders/zettle/",
  "/gidsen/",
  "/kassa-match/",
  "/kassasysteem-horeca/",
  "/kassasysteem-kiezen/",
  "/mypos-vs-sumup/",
  "/pinautomaat-vergelijken/"
]);
// 24-11 (bronlinks SumUp/CCV/Lightspeed): eigen body- of clientwijziging; latere datum wint van de stijlrelease.
export const BRONLINK2_PADEN = new Set(['/aanbieders/', '/aanbieders/sumup/', '/aanbieders/ccv/', '/aanbieders/lightspeed/', '/kassa-match/']);
// 25-11 (nieuwe gids pinautomaat huren of kopen): /gidsen/ (kaart + verwijzing), /bronnen/ (nieuwe bron) en /goedkoopste-pinautomaat/ (inlink) hebben een eigen bodywijziging.
export const HUREN_KOPEN_PADEN = new Set(['/gidsen/', '/bronnen/', '/goedkoopste-pinautomaat/']);
// 26-11: CCV-koopprijs op home en /pinautomaat-vergelijken/. /gidsen/ blijft 25-11 (geen eigen bodywijziging).
export const CCV_KOOP_PADEN = new Set(['/', '/pinautomaat-vergelijken/']);
// 2-12 (AEO + CRO Golf 2): eigen bodywijziging (build.mjs G2_PADEN). Hubs niet tillen.
export const G2_PADEN_TEST = new Set(['/sumup-vs-zettle/', '/goedkoopste-pinautomaat/']);
// 2-12 (conversie-design + partners eerst): eigen bodywijziging.
export const DR_PADEN_TEST = new Set(['/', '/aanbieders/', '/kassasysteem-vergelijken/', '/over/']);
export const NOOT_PADEN_TEST = new Set(['/aanbieders/mypos/', '/aanbieders/shopify-pos/', '/kassa-match/', '/mypos-vs-sumup/', '/pinautomaat-huren-of-kopen/', '/contact/']); // partnerzin kort, live 3-12
// 3-12 partnerblog kassarollen: nieuwe kaart op /gidsen/, inlinks op /pinautomaat-vergelijken/ en /mypos-vs-sumup/.
export const KR_PADEN_TEST = new Set(['/gidsen/', '/pinautomaat-vergelijken/', '/mypos-vs-sumup/']);
// 4-12 partnerblog Trengo: nieuwe kaart op /gidsen/.
export const TR_PADEN_TEST = new Set(['/gidsen/']);
// 6-12 SEO/AEO-ronde: lead SumUp, CCV, unTill.
export const AEO6_PADEN_TEST = new Set(['/aanbieders/sumup/', '/aanbieders/ccv/', '/aanbieders/untill/']);
// Auteursnamen 6-12 (Dave): Nederlandse naam i.p.v. 'Redactie', bodywijziging op deze pagina's.
export const AUTEUR_TEST = new Set(['/aanbieders/lightspeed/', '/aanbieders/mollie/', '/aanbieders/mpluskassa/', '/aanbieders/mypos/', '/aanbieders/shopify-pos/', '/aanbieders/zettle/', '/goedkoopste-pinautomaat/', '/', '/kassarollen-pinrollen/', '/kassasysteem-horeca/', '/kassasysteem-kiezen/', '/kassasysteem-vergelijken/', '/klantvragen-winkel-horeca/', '/mypos-vs-sumup/', '/over/', '/pinautomaat-huren-of-kopen/', '/pinautomaat-vergelijken/', '/sumup-vs-zettle/', '/transactiekosten-vergelijken/']);
// 14-12 partnerblog Shopify POS: kaart op /gidsen/, inlinks op /kassasysteem-vergelijken/ en /kassasysteem-kiezen/.
export const SP_PADEN_TEST = new Set(['/gidsen/', '/kassasysteem-vergelijken/', '/kassasysteem-kiezen/']);
// 19-12 partnerblog Couverto: kaart op /gidsen/, inlink op /kassasysteem-horeca/.
export const CV_PADEN_TEST = new Set(['/gidsen/', '/kassasysteem-horeca/']);
// 20-12 taalronde: woordvolgorde 'staan naast elkaar in'.
export const TAAL20_TEST = new Set(['/gidsen/', '/shopify-pos-kosten/', '/reserveringssysteem-restaurant/']);
export const TAAL21_TEST = new Set(['/aanbieders/lightspeed/', '/aanbieders/shopify-pos/', '/gidsen/', '/pinautomaat-huren-of-kopen/']);
export const TAAL22_TEST = new Set(['/pinautomaat-huren-of-kopen/', '/aanbieders/shopify-pos/', '/telefoon-als-pinautomaat/', '/transactiekosten-vergelijken/', '/goedkoopste-pinautomaat/']); // taalronde 22-12
export const TAAL23_TEST = new Set(['/goedkoopste-pinautomaat/']); // taalronde 23-12
export const TAAL24_TEST = new Set(['/pinautomaat-vergelijken/', '/aanbieders/sumup/', '/gidsen/']); // taalronde 24-12
// 25-12 partnerknop onder de lead (src/partnertip.mjs): eigen bodywijziging op deze pagina's.
export const PARTNERTIP_TEST = ['/aanbieders/ccv/', '/aanbieders/sumup/', '/aanbieders/zettle/', '/aanbieders/lightspeed/', '/aanbieders/untill/', '/sumup-vs-zettle/', '/goedkoopste-pinautomaat/', '/transactiekosten-vergelijken/', '/kassasysteem-vergelijken/'];
export const TAAL25_TEST = new Set([...PARTNERTIP_TEST, '/aanbieders/mollie/', '/aanbieders/mypos/', '/kassasysteem-horeca/', '/kassa-match/', '/pinautomaat-vergelijken/']); // taalronde 25-12 (laatste twee: tekst uit aanbieders.js in de uitslag)
export const TAAL26_TEST = new Set(['/aanbieders/ccv/', '/mypos-vs-sumup/', '/sumup-vs-zettle/', '/aanbieders/lightspeed/', '/aanbieders/untill/', '/aanbieders/sumup/']); // laatste drie: zoekwoordronde 26-12; // taalronde 26-12
export const TAAL27_TEST = new Set(['/', '/mypos-vs-sumup/']); // nieuwe homepage 27-12, taalronde 27-12
export const TAAL29_TEST = new Set(['/kassasysteem-horeca/', '/aanbieders/mypos/']); // taalronde 29-12
export const TAAL30_TEST = new Set(['/reserveringssysteem-restaurant/']); // taalronde 30-12
export const TAAL31_TEST = new Set(['/aanbieders/ccv/', '/aanbieders/', '/aanbieders/mollie/', '/aanbieders/sumup/', '/aanbieders/zettle/', '/bronnen/', '/gidsen/', '/goedkoopste-pinautomaat/', '/', '/kassa-match/', '/pinautomaat-huren-of-kopen/', '/pinautomaat-vergelijken/', '/transactiekosten-vergelijken/']); // Clover-actie CCV weg; CCV-tarieven vanaf 1-1-2027
export const JAAR27_TEST = new Set(['/', '/gidsen/', '/goedkoopste-pinautomaat/', '/aanbieders/ccv/']); // jaarwissel 1-1-2027
export const TAAL0201_TEST = new Set(['/sumup-vs-zettle/']); // taalronde 2-1
export const revisieDatum = (pad, vorige) => TAAL0201_TEST.has(pad) ? '2027-01-02' : JAAR27_TEST.has(pad) ? '2027-01-01' : TAAL31_TEST.has(pad) ? '2026-12-31' : TAAL30_TEST.has(pad) ? '2026-12-30' : TAAL29_TEST.has(pad) ? '2026-12-29' : TAAL27_TEST.has(pad) ? '2026-12-27' : TAAL26_TEST.has(pad) ? '2026-12-26' : TAAL25_TEST.has(pad) ? '2026-12-25' : TAAL24_TEST.has(pad) ? '2026-12-24' : TAAL23_TEST.has(pad) ? '2026-12-23' : TAAL22_TEST.has(pad) ? '2026-12-22' : TAAL21_TEST.has(pad) ? '2026-12-21' : TAAL20_TEST.has(pad) ? '2026-12-20' : CV_PADEN_TEST.has(pad) ? '2026-12-19' : SP_PADEN_TEST.has(pad) ? '2026-12-14' : AUTEUR_TEST.has(pad) ? '2026-12-06' : AEO6_PADEN_TEST.has(pad) ? '2026-12-06' : TR_PADEN_TEST.has(pad) ? '2026-12-04' : (NOOT_PADEN_TEST.has(pad) || KR_PADEN_TEST.has(pad) || pad === '/' || pad === '/aanbieders/' /* myPOS-deeplink 3-12 */) ? '2026-12-03' : (G2_PADEN_TEST.has(pad) || DR_PADEN_TEST.has(pad)) ? '2026-12-02' : CCV_KOOP_PADEN.has(pad) ? '2026-11-26' : HUREN_KOPEN_PADEN.has(pad) ? '2026-11-25' : BRONLINK2_PADEN.has(pad) ? '2026-11-24' : STIJL_PADEN.has(pad) ? '2026-11-18' : vorige;
