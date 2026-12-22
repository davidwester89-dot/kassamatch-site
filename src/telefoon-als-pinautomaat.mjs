// Blog 21-12-2026: /telefoon-als-pinautomaat/ (Tap to Pay). Onderwerp op zoekvolume (Ahrefs NL 21-12: "telefoon als pinautomaat"
// >100 Easy, "tap to pay" >100, "tap to pay iphone" >100, "mollie tap to pay" >100, "tap to pay android" >100).
// Partner myPOS (Impact): deeplink naar de myPOS Glass-pagina (?u=, 21-12 getest: landt op /nl-nl/glass met partnerparameters).
// Feiten: mypos.com/nl-nl/glass (21-12: zelfde prijzen als terminals, iPhone XS of nieuwer, Android 11 of hoger),
// sumup.com/nl-nl/tap-to-pay (21-12: iOS en Android, 1,49% of 0,99% met Betalingen Plus € 19 p/m, pincode meestal boven € 100),
// overige tarieven van de aanbiederpagina's van KassaMatch (CCV € 0,25 per betaling, alleen Android; Zettle 1,95%; Mollie Tap-app).
// Regel Dave 3-12: geen bronregels, geen Bronnen-blok, geen fotobijschriften.
import { esc } from './layout.mjs';
import { article, by, faqHtml, matchCta, PTAG } from './parts.mjs';

export const TP_DATE = '2026-12-21';
export const TP_PATH = '/telefoon-als-pinautomaat/';
// Niet in lib/partnerlinks.js: dat bestand laadt ook client-side (/kassa-match/). De match leest deze link nooit.
export const MYPOS_GLASS = 'https://mypos.sjv.io/c/7989613/3298511/42951?u=https%3A%2F%2Fwww.mypos.com%2Fnl-nl%2Fglass';
const glassKnop = (pos, tekst) => `<a class="btn" href="${MYPOS_GLASS}" rel="sponsored nofollow noopener" target="_blank" data-vendor="mypos" data-pos="${pos}" data-cta="outbound">${esc(tekst)}<span aria-hidden="true"> ↗</span><span class="sr-only"> (opent in een nieuw tabblad)</span></a>`;

// [aanbieder (html), telefoon, per betaling met een Nederlandse betaalpas, vaste kosten]
const RIJEN = [
  [`<a href="/aanbieders/mypos/">myPOS Glass</a>${PTAG}`, 'iPhone XS of nieuwer, Android 11 of hoger', 'One 1,49%, Plus 0,99%, Pro € 0,06', 'One € 0, Plus € 19, Pro € 39 per maand'],
  ['<a href="/aanbieders/sumup/">SumUp</a>', 'iPhone en Android', '1,49%, met Betalingen Plus 0,99%', '€ 0, of € 19 per maand met Plus'],
  ['<a href="/aanbieders/zettle/">Zettle (PayPal)</a>', 'Telefoon met de PayPal Point of Sale-app', '1,95%', '€ 0'],
  ['<a href="/aanbieders/ccv/">CCV Tap to Pay</a>', 'Alleen Android', '€ 0,25 per betaling', '€ 0'],
  ['<a href="/aanbieders/mollie/">Mollie Tap</a>', 'iPhone en Android', 'Het tarief van je Mollie-plan', '€ 0 bij Pay as you go'],
];

// Rekenvoorbeeld: alle betalingen met een Nederlandse betaalpas, bedragen excl. btw.
const r2 = (n) => Math.round(n * 100) / 100;
const fmt = (n) => '€ ' + n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const VOORBEELD = (n, bedrag) => {
  const omzet = n * bedrag;
  return [
    ['myPOS One', r2(omzet * 0.0149)],
    ['myPOS Pro', r2(39 + n * 0.06)],
    ['SumUp zonder abonnement', r2(omzet * 0.0149)],
    ['SumUp Betalingen Plus', r2(19 + omzet * 0.0099)],
    ['Zettle', r2(omzet * 0.0195)],
    ['CCV Tap to Pay', r2(n * 0.25)],
  ];
};
const KLEIN = VOORBEELD(100, 20);
const GROOT = VOORBEELD(300, 20);

const tpFaq = [
  ['Kan ik mijn telefoon als pinautomaat gebruiken?', 'Ja. Met Tap to Pay neem je contactloze betalingen aan op je eigen smartphone, zonder los pinapparaat. Je installeert de app van een betaalaanbieder, zoals myPOS Glass, SumUp, Zettle, CCV of Mollie. De klant houdt zijn pas, telefoon of horloge tegen jouw telefoon.'],
  ['Wat kost Tap to Pay?', 'Je betaalt per betaling. Bij myPOS en Zettle is dat hetzelfde tarief als met een pinapparaat, bijvoorbeeld 1,49% bij myPOS One of 1,95% bij Zettle. CCV rekent € 0,25 per betaling met een Nederlandse pas. Vaste kosten zijn er alleen als je een maandplan kiest.'],
  ['Werkt Tap to Pay op iPhone en Android?', 'Bij myPOS Glass, SumUp en Mollie werkt het op iPhone en Android. myPOS noemt iPhone XS of nieuwer en Android 11 of hoger. CCV Tap to Pay werkt alleen op Android.'],
  ['Kan een klant met pincode betalen via Tap to Pay?', 'Ja. Bij grotere bedragen vraagt de app de klant om een pincode in te voeren op jouw telefoon. Volgens SumUp gebeurt dat meestal bij bedragen boven € 100. Een pas zonder contactloze functie kun je niet aannemen.'],
  ['Is Tap to Pay hetzelfde als Apple Pay?', 'Nee. Met Apple Pay of Google Pay betaal je zelf. Met Tap to Pay ontvang je als ondernemer een betaling op je telefoon. Klanten kunnen daarbij wel met Apple Pay of Google Pay betalen.'],
];

const tabelVoorbeeld = (rijen, cap) => `<div class="table-wrap"><table class="data stack"><caption class="sr-only">${esc(cap)}</caption><thead><tr><th scope="col">Aanbieder</th><th scope="col">Per maand</th></tr></thead><tbody>
${rijen.map(([n, b]) => `<tr><th scope="row">${esc(n)}</th><td class="n" data-l="Per maand">${fmt(b).replace(' ', '&nbsp;')}</td></tr>`).join('\n')}
</tbody></table></div>`;

export const telefoonPin = {
  ...article({ path: TP_PATH, title: 'Telefoon als pinautomaat: Tap to Pay kosten vergeleken', h1: 'Telefoon als pinautomaat: zo werkt Tap to Pay en dit kost het', description: 'Je telefoon als pinautomaat met Tap to Pay: geen los apparaat nodig. Kosten per betaling bij myPOS, SumUp, Zettle, CCV en Mollie, voor iPhone en Android.', date: TP_DATE, updated: TP_DATE, og: 'pin', parents: [['/gidsen/', 'Gidsen']], faq: tpFaq }),
  crumb: 'Telefoon als pinautomaat',
  stamp: { checked: TP_DATE, updated: TP_DATE },
  body: `<article class="prose"><h1>Telefoon als pinautomaat: zo werkt Tap to Pay en dit kost het</h1>${by(TP_DATE)}
<p class="lead">Met Tap to Pay gebruik je je eigen smartphone als pinautomaat. Je installeert een app, typt het bedrag in en de klant houdt zijn pas, telefoon of horloge tegen jouw telefoon. Je hebt geen los pinapparaat nodig en betaalt per betaling, bijvoorbeeld 1,49% zonder maandkosten.</p>
<div class="out">${glassKnop('mypos_glass_top', 'Bekijk myPOS Glass')}</div>
<h2 id="hoe">Hoe werkt pinnen met je telefoon?</h2>
<ol>
<li>Je maakt een zakelijk account aan bij een betaalaanbieder en installeert de app.</li>
<li>Je voert het bedrag in en kiest Tap to Pay.</li>
<li>De klant houdt een contactloze pas of een telefoon met Apple Pay of Google Pay tegen de achterkant van jouw telefoon.</li>
<li>Bij een groter bedrag typt de klant zijn pincode op jouw scherm. De bon stuur je digitaal, bijvoorbeeld via een QR-code of e-mail.</li>
</ol>
<p>De telefoon gebruikt de NFC-chip die er al in zit. Een pas zonder contactloze functie werkt niet; daarvoor heb je toch een pinapparaat nodig.</p>
<h2 id="kosten">Wat kost Tap to Pay per aanbieder?</h2>
<p>Bij alle aanbieders hieronder betaal je niets voor de app en geen huur. Je kosten zitten in het tarief per betaling, en bij een maandplan in een vast bedrag per maand. Bedragen excl. btw:</p>
<div class="table-wrap"><table class="data stack"><caption class="sr-only">Tap to Pay: telefoon, kosten per betaling en vaste kosten per aanbieder</caption><thead><tr><th scope="col">Aanbieder</th><th scope="col">Telefoon</th><th scope="col">Per betaling</th><th scope="col">Vaste kosten</th></tr></thead><tbody>
${RIJEN.map(([a, t, p, v]) => `<tr><th scope="row">${a}</th><td data-l="Telefoon">${esc(t)}</td><td data-l="Per betaling">${esc(p)}</td><td data-l="Vaste kosten">${esc(v)}</td></tr>`).join('\n')}
</tbody></table></div>
<p>myPOS rekent voor Tap to Pay dezelfde prijzen als voor zijn pinapparaten; het vaste bedrag van € 0,06 bij Pro geldt voor een Nederlandse consumentenbetaalpas. Zettle rekent ook met Tap to Pay 1,95%. De tarieven van Mollie per kaartsoort staan op onze <a href="/aanbieders/mollie/">Mollie-pagina</a>.</p>
<div class="card"><h3>myPOS Glass${PTAG}</h3><p>Tap to Pay op iPhone en Android, met dezelfde prijzen als de pinapparaten van myPOS. Elke betaling staat meteen op je zakelijke rekening bij myPOS. Geen contract.</p>
<div class="out">${glassKnop('mypos_glass_kaart', 'Start met myPOS Glass')}</div></div>
<h2 id="rekenvoorbeeld">Rekenvoorbeeld: wat is het goedkoopst?</h2>
<p>Stel: je doet 100 betalingen van € 20 per maand (€ 2.000), allemaal met een Nederlandse betaalpas.</p>
${tabelVoorbeeld(KLEIN, 'Kosten per maand bij 100 betalingen van € 20')}
<p>Doe je 300 betalingen van € 20 (€ 6.000), dan verschuift het beeld:</p>
${tabelVoorbeeld(GROOT, 'Kosten per maand bij 300 betalingen van € 20')}
<p>Een vast bedrag per betaling, zoals bij CCV of myPOS Pro, wint bij veel betalingen of hoge bedragen. Een percentage zonder maandkosten wint bij weinig betalingen. Reken met je eigen aantallen in <a href="/transactiekosten-vergelijken/">transactiekosten vergelijken</a>.</p>
<h2 id="iphone-android">Tap to Pay op iPhone of Android</h2>
<p>Op een iPhone heb je een recente iOS-versie nodig; myPOS noemt iPhone XS of nieuwer. Voor Android noemt myPOS versie 11 of hoger met NFC. CCV biedt Tap to Pay alleen op Android. SumUp, Mollie en myPOS werken op allebei.</p>
<h2 id="voor-wie">Voor wie is je telefoon als pinautomaat handig?</h2>
<ul>
<li><strong>Markten, braderieën en evenementen:</strong> je pint waar je staat, zonder apparaat op te laden of te huren.</li>
<li><strong>Kappers, trainers en zzp'ers aan huis:</strong> weinig betalingen per dag, dus geen vaste kosten voor een apparaat.</li>
<li><strong>Als reserve:</strong> valt je pinautomaat uit of is het druk, dan pak je je telefoon erbij.</li>
</ul>
<p>Pin je de hele dag aan een toonbank, of wil je een papieren bon? Dan is een los apparaat vaak handiger. Zie <a href="/pinautomaat-huren-of-kopen/">pinautomaat huren of kopen</a> en <a href="/goedkoopste-pinautomaat/">de goedkoopste pinautomaat</a>.</p>
<div class="out">${glassKnop('mypos_glass_slot', 'Bekijk myPOS Glass')}</div>
${faqHtml(tpFaq)}
${matchCta('Twijfel je tussen je telefoon en een pinapparaat?', 'tap_to_pay')}</article>`,
};
