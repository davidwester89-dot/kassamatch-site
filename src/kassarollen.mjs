// Partnerblog 3-12-2026 (inhaalslag rij 2e): /kassarollen-pinrollen/. Partner Goedkoopste-Kantoorartikelen.nl (Daisycon 8191,
// goedgekeurd 3-12; trackinglink getest). Prijzen per rol incl. btw van de eigen site van de partner (zoekpagina 'kassarol' en
// productpagina, 3-12-2026). Regel Dave 3-12: geen bronregels, geen Bronnen-blok, geen fotobijschriften.
import { esc } from './layout.mjs';
import { article, by, faqHtml, matchCta, PTAG } from './parts.mjs';
import { PARTNERLINKS_PAGINA } from './lib/partnerlinks.js';

export const KR_DATE = '2026-12-03';
export const KR_PATH = '/kassarollen-pinrollen/';
const GK = PARTNERLINKS_PAGINA.kantoorartikelen;
const gkKnop = (pos) => `<a class="btn" href="${GK}" rel="sponsored nofollow noopener" target="_blank" data-vendor="kantoorartikelen" data-pos="${pos}" data-cta="outbound" data-partner-slot="kantoorartikelen">Bekijk Goedkoopste-Kantoorartikelen<span aria-hidden="true"> ↗</span><span class="sr-only"> (opent in een nieuw tabblad)</span></a>`;

// [maat, soort, per rol incl. btw, rollen per doos, doosprijs incl. btw]
const ROLLEN = [
  ['57 mm × 9 m, kern 12 mm', 'Thermisch, fenolvrij (verkocht als SumUp-rol)', '€ 0,58', 20, '€ 11,60'],
  ['57 mm × 18 m, kern 12 mm', 'Thermisch', '€ 0,75', 10, '€ 7,50'],
  ['57 mm × 18 m, kern 12 mm', 'Thermisch, fenolvrij', '€ 0,81', 20, '€ 16,20'],
  ['57 mm × 24 m, kern 12 mm', 'Thermisch', '€ 0,88', 5, '€ 4,40'],
  ['80 mm × 44 m, kern 12 mm', 'Thermisch, SafeContact', '€ 2,54', 10, '€ 25,40'],
  ['80 mm × 76 m, kern 12 mm', 'Thermisch, fenolvrij', '€ 3,63', 10, '€ 36,30'],
];

const krFaq = [
  ['Welke maat pinrol heb ik nodig?', 'Een pinautomaat met ingebouwde printer gebruikt meestal rollen van 57 mm breed, een losse bonprinter bij een kassa vaak 80 mm. Kijk in de handleiding van je apparaat of meet de oude rol: breedte, lengte (of diameter) en de kern in het midden.'],
  ['Wat is het verschil tussen een kassarol en een pinrol?', 'Het woord zegt weinig: het gaat om de maat en het papier. Pinrollen zijn smalle rollen voor de printer in een pinautomaat. Kassarollen zijn vaak breder, voor de bonprinter bij je kassa. Beide zijn bijna altijd van thermisch papier.'],
  ['Wat kost een pinrol?', 'Bij Goedkoopste-Kantoorartikelen.nl kost een rol van 57 mm × 9 m € 0,58 incl. btw, in een doos van 20. Een rol van 80 mm × 76 m kost € 3,63, in een doos van 10.'],
  ['Heb ik pinrollen nodig als mijn pinautomaat geen printer heeft?', 'Nee. Veel losse pinapparaten hebben geen printer en sturen het bonnetje per e-mail of sms. Je hebt alleen rollen nodig voor een apparaat of bonprinter die zelf print.'],
];

export const kassarollen = {
  ...article({ path: KR_PATH, title: 'Kassarollen en pinrollen kopen: welke maat past?', h1: 'Kassarollen en pinrollen: welke maat past bij je apparaat?', description: 'Welke kassarol of pinrol past in je pinautomaat of bonprinter? Zo lees je 57 of 80 mm, lengte en kern, en wat een rol kost.', date: KR_DATE, updated: KR_DATE, og: 'pin', parents: [['/gidsen/', 'Gidsen']], faq: krFaq }),
  crumb: 'Kassarollen en pinrollen',
  stamp: { checked: KR_DATE, updated: KR_DATE }, // L7: zichtbare datum = pushdatum; rolprijzen 3-12 gecontroleerd
  body: `<article class="prose"><h1>Kassarollen en pinrollen: welke maat past bij je apparaat?</h1>${by(KR_DATE)}
<p class="lead">Print je pinautomaat of je kassa een bonnetje, dan heb je rollen nodig die precies passen. De maat staat in drie getallen: breedte, lengte en kern. Hier lees je hoe je die vindt, welk papier je kiest en wat een rol kost.</p>
<h2>Heb je wel rollen nodig?</h2>
<p>Niet elk pinapparaat print. Veel losse pinapparaten sturen het bonnetje per e-mail of sms. Rollen heb je alleen nodig voor een apparaat met ingebouwde printer, zoals de myPOS Ultra of de SumUp Terminal, of voor een losse bonprinter bij je kassasysteem. Welke apparaten een printer hebben, zie je in <a href="/mypos-vs-sumup/">myPOS vs SumUp</a> en <a href="/pinautomaat-vergelijken/">pinautomaat vergelijken</a>.</p>
<h2>Zo lees je de maat</h2>
<ul>
<li><strong>Breedte.</strong> Het eerste getal, in millimeters. Pinautomaten met printer en kleine mobiele printers gebruiken meestal 57 mm. Bonprinters bij een kassa gebruiken vaak 80 mm.</li>
<li><strong>Lengte of diameter.</strong> Sommige winkels noemen de lengte in meters (9 m, 18 m), andere de diameter van de rol in millimeters (bijvoorbeeld 57 × 40). Een langere rol gaat langer mee, maar moet wel in het vak van je printer passen.</li>
<li><strong>Kern.</strong> De doorsnede van het kokertje in het midden, meestal 12 mm. Bij de meeste printers maakt de kern weinig uit, zolang de rol niet te dik is.</li>
</ul>
<p>Twijfel je? Kijk in de handleiding van je apparaat of meet de oude rol met een liniaal. Een rol die te breed of te dik is, past niet in het klepje.</p>
<h2>Thermisch en fenolvrij papier</h2>
<p>Pinautomaten en bonprinters printen bijna altijd op thermisch papier: de printer gebruikt warmte in plaats van inkt. Daarom hoef je nooit een inktlint te kopen. Let wel op de kant: thermisch papier print maar aan één kant, dus de rol moet goed om in het vak.</p>
<p>Fenolvrij papier is thermisch papier zonder bisfenolen zoals BPA. Dat is beter voor wie veel bonnetjes aanraakt, zoals je personeel achter de kassa. Het verschil in prijs is klein.</p>
<h2>Wat kost een rol?</h2>
<p>Dit zijn de tel- en kassarollen van Goedkoopste-Kantoorartikelen.nl, met de prijs per rol inclusief btw. Je bestelt per doos.</p>
<div class="table-wrap"><table class="data stack"><thead><tr><th scope="col">Maat</th><th scope="col">Papier</th><th scope="col">Per rol</th><th scope="col">Per doos</th></tr></thead><tbody>
${ROLLEN.map(([m, s, r, n, d]) => `<tr><th scope="row">${esc(m)}</th><td data-l="Papier">${esc(s)}</td><td class="n" data-l="Per rol">${r}</td><td data-l="Per doos">${n} rollen: ${d.replace(" ", "&nbsp;")}</td></tr>`).join('\n')}
</tbody></table></div>
<p>Een korte rol van 9 m is goedkoop per stuk, maar je wisselt vaker. Print je veel bonnetjes, kijk dan of een langere rol in je apparaat past.</p>
<div class="card"><h3>Goedkoopste-Kantoorartikelen.nl${PTAG}</h3><p>Kassarollen en pinrollen van 57 en 80 mm, ook fenolvrij, per doos. Zakelijk bestellen op rekening kan na goedkeuring.</p>
<div class="out">${gkKnop('kassarollen')}</div></div>
<h2>Zo kies je</h2>
<ol>
<li>Check of je apparaat zelf print. Zo niet, dan heb je geen rollen nodig.</li>
<li>Zoek de breedte op: 57 mm voor de meeste pinautomaten met printer, 80 mm voor de meeste bonprinters.</li>
<li>Kies een lengte die in het vak past. Bij twijfel neem je dezelfde maat als de oude rol.</li>
<li>Kies fenolvrij als je personeel de hele dag bonnetjes aanraakt.</li>
</ol>
<p>Nog geen pinautomaat? Reken uit wat pinnen je per maand kost in <a href="/pinautomaat-vergelijken/">pinautomaat vergelijken</a>, of lees of <a href="/pinautomaat-huren-of-kopen/">huren of kopen</a> beter past.</p>
${faqHtml(krFaq)}
${matchCta('Nog geen pinautomaat of kassa?', 'kassarollen')}</article>`,
};
