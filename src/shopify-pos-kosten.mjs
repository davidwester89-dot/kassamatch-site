// Partnerblog 14-12-2026: /shopify-pos-kosten/. Partner Shopify POS (Impact 13624, PARTNERLINKS.shopify). Deeplink naar de
// NL-prijspagina (?u=, 14-12 getest: landt op /nl/pos/prijzen met partnerparameters). Prijzen van shopify.com/nl/pos/prijzen,
// gecontroleerd 14-12-2026 (maandelijkse betaling). Tijdelijke acties (€ 1 per maand, gratis POS Pro) bewust niet genoemd.
// Regel Dave 3-12: geen bronregels, geen Bronnen-blok, geen fotobijschriften.
import { esc } from './layout.mjs';
import { article, by, faqHtml, matchCta, PTAG } from './parts.mjs';

export const SP_DATE = '2026-12-14';
export const SP_UPD = '2026-12-18'; // Taalronde 18-12: rekenvoorbeeld vaste kosten verduidelijkt (L7)
export const SP_PATH = '/shopify-pos-kosten/';
// Niet in lib/partnerlinks.js: dat bestand laadt ook client-side (/kassa-match/). De match leest deze link nooit.
export const SHOPIFY_PRIJZEN = 'https://shopify.pxf.io/c/7989613/1061744/13624?u=https%3A%2F%2Fwww.shopify.com%2Fnl%2Fpos%2Fprijzen';
const spKnop = (pos, tekst) => `<a class="btn" href="${SHOPIFY_PRIJZEN}" rel="sponsored nofollow noopener" target="_blank" data-vendor="shopify" data-pos="${pos}" data-cta="outbound">${esc(tekst)}<span aria-hidden="true"> ↗</span><span class="sr-only"> (opent in een nieuw tabblad)</span></a>`;

// [abonnement, per maand, pinnen in de winkel, voor wie]
const PLANS = [
  ['Basic', '€ 28', '0,75% + € 0,10', 'Ondernemer alleen'],
  ['Grow', '€ 78', '0,6% + € 0,10', 'Klein team'],
  ['Advanced', '€ 384', '0,5% + € 0,10', 'Grote omzet, meerdere landen'],
];

const spFaq = [
  ['Wat kost Shopify POS per maand?', 'De kassa zit in elk Shopify-abonnement. Basic kost € 28 per maand bij maandelijkse betaling. POS Pro kost € 79 extra per maand per winkel.'],
  ['Wat kost pinnen met Shopify POS?', 'Bij Basic betaal je 0,75% + € 0,10 per kaartbetaling in de winkel. Bij Grow is dat 0,6% + € 0,10.'],
  ['Heb ik POS Pro nodig?', 'Alleen als je met personeel werkt, voorraad wilt tellen en bestellen vanuit de kassa, of meerdere winkels hebt.'],
  ['Werkt Shopify POS zonder webshop?', 'Ja, maar het is vooral sterk als je ook online verkoopt. Zonder webshop zijn er goedkopere kassa\'s.'],
];

export const shopifyPosKosten = {
  ...article({ path: SP_PATH, title: 'Shopify POS kosten: wat betaal je voor kassa en webshop?', h1: 'Shopify POS kosten: wat betaal je voor kassa en webshop samen?', description: 'Wat kost Shopify POS? Abonnementen, POS Pro, kaarttarieven in de winkel en voor welke winkel met webshop het loont.', date: SP_DATE, updated: SP_UPD, og: 'kassa', parents: [['/gidsen/', 'Gidsen']], faq: spFaq }),
  crumb: 'Shopify POS kosten',
  stamp: { checked: SP_DATE, updated: SP_UPD },
  body: `<article class="prose"><h1>Shopify POS kosten: wat betaal je voor kassa en webshop samen?</h1>${by(SP_DATE)}
<p class="lead">Heb je een winkel en een webshop, dan wil je één voorraad en één klantenlijst. Shopify POS is de kassa van Shopify en werkt samen met je Shopify-webshop. Hier lees je wat het kost per maand, wat je per pinbetaling betaalt en wanneer je POS Pro nodig hebt.</p>
<div class="out">${spKnop('shopifypos_top', 'Bekijk de prijzen van Shopify POS')}</div>
<h2 id="hoe">Hoe werkt Shopify POS?</h2>
<p>Shopify POS is een kassa-app voor je iPad, iPhone of Android-toestel. Je koppelt er een kaartlezer aan, en eventueel een bonprinter en scanner. Alles wat je in de winkel verkoopt, gaat van dezelfde voorraad af als je webshop. Een klant die online kocht, kan in de winkel ruilen.</p>
<h2 id="kosten">Wat kost Shopify POS?</h2>
<p>De kassa zit in elk Shopify-abonnement. Je betaalt dus het abonnement voor je webshop, en de kassa voor gewone verkoop krijg je erbij. Dit zijn de prijzen per maand bij maandelijkse betaling.</p>
<div class="table-wrap"><table class="data stack"><thead><tr><th scope="col">Abonnement</th><th scope="col">Per maand</th><th scope="col">Pinnen in de winkel</th><th scope="col">Voor wie</th></tr></thead><tbody>
${PLANS.map(([n, m, p, w]) => `<tr><th scope="row">${n}</th><td class="n" data-l="Per maand">${m.replace(' ', '&nbsp;')}</td><td data-l="Pinnen in de winkel">${p}</td><td data-l="Voor wie">${esc(w)}</td></tr>`).join('\n')}
</tbody></table></div>
<p>Betaal je per jaar, dan is het abonnement goedkoper. Online betaal je per kaartbetaling meer dan in de winkel, bij Basic 1,9% + € 0,25.</p>
<div class="card"><h3>Shopify POS${PTAG}</h3><p>Kassa en webshop met één voorraad. De kassa zit in elk Shopify-abonnement.</p>
<div class="out">${spKnop('shopifypos_kaart', 'Probeer Shopify POS gratis')}</div></div>
<h2 id="pro">Wanneer heb je POS Pro nodig?</h2>
<p>POS Pro kost € 79 per maand per winkel. Je krijgt dan onder meer:</p>
<ul>
<li>onbeperkt medewerkers op de kassa, met rollen en rechten;</li>
<li>voorraadbeheer met tellingen, inkooporders en meldingen bij lage voorraad;</li>
<li>uitgebreide klantprofielen;</li>
<li>ruilen en retour op elke locatie;</li>
<li>uitgebreide rapporten.</li>
</ul>
<p>Sta je alleen in je winkel, dan heb je POS Pro meestal niet nodig. Werk je met personeel of meerdere winkels, dan loont het vaak wel.</p>
<h2 id="rekenvoorbeeld">Wat kost het per maand voor een kleine winkel?</h2>
<p>Stel: je hebt een webshop op Basic en verkoopt in je winkel voor € 5.000 per maand met de pin, in 200 betalingen. Dan betaal je € 28 abonnement, € 37,50 aan percentage en € 20 aan vaste kosten (€ 0,10 per betaling). Samen is dat ongeveer € 86 per maand. Een kaartlezer koop je eenmalig. Hoe dat zich verhoudt tot andere kassa's, zie je in <a href="/transactiekosten-vergelijken/">transactiekosten vergelijken</a>.</p>
<h2 id="vergelijken">Shopify POS of een andere kassa?</h2>
<p>Shopify POS is sterk als je al een Shopify-webshop hebt of wilt. Heb je geen webshop, of een horecazaak, dan passen andere kassa's vaak beter. Alle kassa's naast elkaar staan in <a href="/kassasysteem-vergelijken/">kassasysteem vergelijken</a>. Twijfel je tussen webshopplatforms, lees dan op ShopMatch <a href="https://shopmatch.nl/blog/shopify-wix-jouwweb-kleine-webshop/" rel="noopener">Shopify, Wix of JouwWeb voor een kleine webshop</a>.</p>
<p>Print je bonnetjes? Lees dan welke rollen je nodig hebt in <a href="/kassarollen-pinrollen/">kassarollen en pinrollen</a>.</p>
<div class="out">${spKnop('shopifypos_slot', 'Start met Shopify POS')}</div>
${faqHtml(spFaq)}
${matchCta('Twijfel je tussen kassa\'s?', 'shopifypos')}</article>`,
};
