// Partnerknop onder de lead (Dave 25-12-2026: "Waardoor klikken gebruikers niet?"). Deze pagina's hebben de meeste
// vertoningen in Google, maar hadden geen enkele betaalde link: de aanbieder zelf heeft geen partnerprogramma voor ons.
// Eén knop per pagina naar de partner die bij de vraag past; de tekst zegt eerlijk voor wie die partner voordeliger of beter is.
// Bedragen komen uit src/lib/aanbieders.js (bron en controledatum staan daar).
import { PARTNERLINKS } from './lib/partnerlinks.js';
import { AANBIEDERS as A } from './lib/aanbieders.js';
import { PTAG, eur } from './parts.mjs';

const pct = (n) => `${String(n).replace('.', ',')}%`;
const [one, , pro] = A.mypos.plannen;
const goedkoopste = Math.min(...A.mypos.hardware.map(([, prijs]) => prijs));
const zonderVast = `myPOS heeft geen vaste maandkosten bij plan ${one.naam}: je koopt een apparaat vanaf ${eur(goedkoopste)} en betaalt ${pct(one.pct)} per pinbetaling met een Nederlandse pas.`;
const veelPinnen = `Bij veel betalingen kost plan ${pro.naam} ${eur(pro.vast)} per betaling, voor ${eur(pro.maand)} per maand.`;
const shopify = `Shopify POS deelt voorraad en klanten met je webshop en kost ${A.shopify.vanafTekst}.`;

const TIPS = {
  '/aanbieders/ccv/': ['mypos', `<strong>Pin je weinig of wil je geen maandkosten?</strong> ${zonderVast}`],
  '/aanbieders/sumup/': ['mypos', `<strong>Vergelijk met myPOS.</strong> Zonder abonnement is het tarief gelijk aan SumUp: ${pct(one.pct)}. ${veelPinnen}`],
  '/aanbieders/zettle/': ['mypos', `<strong>Goedkoper per betaling?</strong> ${zonderVast} Bij Zettle is dat ${pct(A.zettle.plannen[0].pct)}.`],
  '/aanbieders/mollie/': ['mypos', `<strong>Alleen pinnen, zonder maandkosten?</strong> ${zonderVast}`],
  '/sumup-vs-zettle/': ['mypos', `<strong>Neem myPOS mee in je keuze.</strong> Zonder abonnement betaal je er ${pct(one.pct)} per betaling, net als bij SumUp. ${veelPinnen}`],
  '/goedkoopste-pinautomaat/': ['mypos', `<strong>Geen vaste maandkosten?</strong> ${zonderVast}`],
  '/pinautomaat-vergelijken/': ['mypos', `<strong>Pinnen zonder contract?</strong> ${zonderVast}`],
  '/transactiekosten-vergelijken/': ['mypos', `<strong>Laagste bedrag per betaling:</strong> plan ${pro.naam} van myPOS kost ${eur(pro.vast)} per pinbetaling, voor ${eur(pro.maand)} per maand.`],
  '/aanbieders/lightspeed/': ['shopify', `<strong>Heb je een winkel met webshop?</strong> ${shopify}`],
  '/kassasysteem-vergelijken/': ['shopify', `<strong>Heb je een winkel met webshop?</strong> ${shopify}`],
  '/aanbieders/untill/': ['mypos', `<strong>Kleine zaak en vooral afrekenen?</strong> Voor myPOS Flex en Ultra is er een kassa-app. Het apparaat koop je vanaf ${eur(A.mypos.hardware[1][1])}, zonder vaste maandkosten bij plan ${one.naam}.`],
};
export const PARTNERTIP_PADEN = new Set(Object.keys(TIPS));

const KNOP = { mypos: 'Bekijk myPOS', shopify: 'Bekijk Shopify POS' };
export function partnertip(pad) {
  const [id, tekst] = TIPS[pad];
  return `<div class="out ptip"><p>${tekst}</p><a class="btn" href="${PARTNERLINKS[id]}" rel="sponsored nofollow noopener" target="_blank" data-vendor="${id}" data-pos="partnertip" data-cta="outbound" data-partner-slot="${id}">${KNOP[id]}</a>${PTAG}</div>`;
}
/** Zet de tip direct na de lead, en na de bronlink of de keuzehulpregel als die er staat. */
export function metPartnertip(p) {
  const m = p.body.match(/<p class="lead">[\s\S]*?<\/p>(?:\s*<div class="actions">[\s\S]*?<\/div>|\n<p class="note">[\s\S]*?<\/p>)?/);
  if (!m) throw new Error('partnertip: geen lead op ' + p.path);
  const i = m.index + m[0].length;
  return { ...p, body: `${p.body.slice(0, i)}\n${partnertip(p.path)}${p.body.slice(i)}` };
}
