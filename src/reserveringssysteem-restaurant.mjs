// Partnerblog 19-12-2026: /reserveringssysteem-restaurant/. Partner Couverto (eigen partnerprogramma, 30% recurring, goedgekeurd
// 17-12, account 19-12). Deeplink naar de prijspagina (?partner=, 19-12 getest: telt als klik in het partnerportaal).
// Prijzen en functies van couverto.nl/prijzen en couverto.nl, gecontroleerd 19-12-2026 (excl. btw).
// Regel Dave 3-12: geen bronregels, geen Bronnen-blok, geen fotobijschriften.
import { esc } from './layout.mjs';
import { article, by, faqHtml, matchCta, PTAG } from './parts.mjs';

export const CV_DATE = '2026-12-19';
export const CV_PATH = '/reserveringssysteem-restaurant/';
// Niet in lib/partnerlinks.js: dat bestand laadt ook client-side (/kassa-match/). De match leest deze link nooit.
export const COUVERTO = { couverto: 'https://www.couverto.nl/prijzen?partner=PART-DQ76' };
const cvKnop = (pos, tekst) => `<a class="btn" href="${COUVERTO.couverto}" rel="sponsored nofollow noopener" target="_blank" data-vendor="couverto" data-pos="${pos}" data-cta="outbound">${esc(tekst)}<span aria-hidden="true"> ↗</span><span class="sr-only"> (opent in een nieuw tabblad)</span></a>`;

// [plan, per maand excl. btw, voor wie, belangrijkste extra's]
const PLANS = [
  ['Basis', '€ 19', 'Online reserveringen aannemen', 'Widget voor je site, bevestigingen en herinneringen, tafelindeling, gastenlijst'],
  ['Pro', '€ 34', 'Je hele service erop draaien', 'Aanbetaling via iDEAL, cadeaubonnen, wachtlijst, plattegrond, statistieken'],
  ['Groep', 'vanaf € 79', 'Meer dan één zaak', 'Meerdere locaties, widget zonder Couverto-naam, sms, telefonische support'],
];

const cvFaq = [
  ['Wat kost een reserveringssysteem voor een restaurant?', 'Bij Couverto betaal je € 19 per maand voor Basis en € 34 voor Pro, excl. btw. Je betaalt geen commissie per reservering of per gast. Per jaar betalen is voordeliger.'],
  ['Betaal ik per reservering of per couvert?', 'Bij Couverto niet: het is een vast bedrag per maand met onbeperkt reserveringen. Vraag bij andere systemen altijd of er kosten per gast of per reservering bijkomen.'],
  ['Kan ik een aanbetaling vragen tegen no-shows?', 'Ja, in Couverto Pro. Bij een chefsmenu of een grote groep vraag je een aanbetaling via iDEAL of creditcard, die op je eigen rekening komt.'],
  ['Werkt de reserveringsknop op mijn eigen website?', 'Ja. Je plakt een stukje code in je site. Dat werkt op WordPress, Wix, Squarespace en andere websites. Je kunt de reserveringslink ook in je Instagram-bio of WhatsApp zetten.'],
  ['Kan ik het eerst proberen?', 'Ja, Couverto is 30 dagen gratis. Een maandabonnement is daarna per maand opzegbaar.'],
];

export const reserveringssysteem = {
  ...article({ path: CV_PATH, title: 'Reserveringssysteem restaurant: kosten en wat je nodig hebt', h1: 'Reserveringssysteem voor je restaurant: wat kost het en wat heb je nodig?', description: 'Wat kost een reserveringssysteem voor je restaurant of café? Vaste prijs of per couvert, no-shows voorkomen en hoe Couverto werkt vanaf € 19 per maand.', date: CV_DATE, updated: CV_DATE, og: 'horeca', parents: [['/gidsen/', 'Gidsen']], faq: cvFaq }),
  crumb: 'Reserveringssysteem restaurant',
  stamp: { checked: CV_DATE, updated: CV_DATE },
  body: `<article class="prose"><h1>Reserveringssysteem voor je restaurant: wat kost het en wat heb je nodig?</h1>${by(CV_DATE)}
<p class="lead">Gasten willen 's avonds om elf uur nog een tafel boeken, niet alleen als jij de telefoon opneemt. Met een online reserveringssysteem reserveren ze zelf via je website of Instagram, en jij ziet alles in één overzicht. Hier lees je wat het kost, waar je op let en hoe Couverto werkt.</p>
<div class="out">${cvKnop('couverto_top', 'Bekijk de prijzen van Couverto')}</div>
<h2 id="wat">Wat doet een reserveringssysteem?</h2>
<ul>
<li><strong>Online reserveren, dag en nacht.</strong> Een knop of widget op je site, en een eigen reserveringslink voor Instagram, Google of WhatsApp.</li>
<li><strong>Tafels indelen.</strong> Het systeem zet gasten aan een passende tafel en voorkomt dubbele boekingen.</li>
<li><strong>Bevestigen en herinneren.</strong> Gasten krijgen automatisch een bevestiging en een herinnering, en kunnen zelf wijzigen of annuleren.</li>
<li><strong>Gasten kennen.</strong> Allergieën, voorkeuren en hoe vaak iemand al kwam staan bij de reservering.</li>
<li><strong>Telefoon en inloop.</strong> Telefonische reserveringen en inloopgasten zet je er snel bij, zodat het overzicht klopt.</li>
</ul>
<h2 id="kosten">Wat kost een reserveringssysteem?</h2>
<p>Er zijn grofweg twee modellen. Bij het ene betaal je een vast bedrag per maand. Bij het andere betaal je per gast of per reservering, soms bovenop een abonnement. Draai je veel couverts, dan loopt dat tweede model snel op. Vraag daarom altijd wat je per maand betaalt bij jouw aantal gasten.</p>
<p>Couverto werkt met een vast bedrag per maand, met onbeperkt reserveringen en zonder commissie. Dit zijn de prijzen per maand bij maandelijkse betaling, excl. btw:</p>
<div class="table-wrap"><table class="data stack"><caption class="sr-only">Couverto: prijs per maand per plan</caption><thead><tr><th scope="col">Plan</th><th scope="col">Per maand</th><th scope="col">Voor wie</th><th scope="col">Belangrijkste extra's</th></tr></thead><tbody>
${PLANS.map(([n, m, w, x]) => `<tr><th scope="row">${n}</th><td class="n" data-l="Per maand">${m.replace(/ (?=\d)/, '&nbsp;')}</td><td data-l="Voor wie">${esc(w)}</td><td data-l="Belangrijkste extra's">${esc(x)}</td></tr>`).join('\n')}
</tbody></table></div>
<p>Betaal je per jaar, dan is het voordeliger dan per maand. Zolang je abonnement doorloopt, blijft je prijs gelijk, ook als Couverto later duurder wordt. Je kunt alles 30 dagen gratis proberen.</p>
<div class="card"><h3>Couverto${PTAG}</h3><p>Nederlands reserveringssysteem voor restaurants, cafés en lunchrooms. Vast bedrag per maand, geen commissie per reservering.</p>
<div class="out">${cvKnop('couverto_kaart', 'Probeer Couverto 30 dagen gratis')}</div></div>
<h2 id="rekenvoorbeeld">Rekenvoorbeeld: wat kost het per reservering?</h2>
<p>Stel: je restaurant krijgt 600 reserveringen per maand en je kiest Couverto Pro. Dan betaal je € 34 per maand, excl. btw. Dat is ongeveer 6 cent per reservering. Krijg je in december 900 reserveringen, dan blijft het € 34. Bij een systeem dat per gast rekent, betaal je in drukke maanden juist meer.</p>
<h2 id="noshows">No-shows voorkomen</h2>
<p>Een lege tafel op zaterdagavond kost je meteen omzet. Dit helpt:</p>
<ul>
<li>een automatische herinnering een dag van tevoren;</li>
<li>gasten die zelf online kunnen annuleren, zodat je de tafel opnieuw kunt vullen;</li>
<li>een aanbetaling bij een chefsmenu of een grote groep. In Couverto Pro gaat die via iDEAL of creditcard naar je eigen rekening;</li>
<li>een wachtlijst: komt er plek vrij, dan krijgen wachtende gasten een mail.</li>
</ul>
<h2 id="kiezen">Waar let je op bij het kiezen?</h2>
<ol>
<li><strong>Kosten per gast.</strong> Reken uit wat je in een drukke maand betaalt, niet alleen in een rustige.</li>
<li><strong>Je eigen website.</strong> Past de widget bij je huisstijl en werkt hij op jouw site? De widget van Couverto werkt op WordPress, Wix, Squarespace en andere sites.</li>
<li><strong>Overstappen.</strong> Kun je je gasten en reserveringen meenemen? Couverto zet ze gratis over als je oude systeem ze kan exporteren.</li>
<li><strong>Koppelingen.</strong> Couverto koppelt via Zapier, een REST API en webhooks met andere tools, zoals e-mailmarketing.</li>
<li><strong>Opzeggen.</strong> Een maandabonnement bij Couverto is per maand opzegbaar.</li>
</ol>
<h2 id="kassa">En je kassa?</h2>
<p>Een reserveringssysteem vervangt je kassa niet. Voor tafels, keukenbonnen en pinnen aan tafel heb je een horecakassa nodig. Prijzen en functies naast elkaar staan in <a href="/kassasysteem-horeca/">kassasysteem horeca</a>. Komen er ook veel vragen en reserveringen binnen via WhatsApp, mail en Instagram, lees dan hoe je die bundelt in <a href="/klantvragen-winkel-horeca/">klantvragen bundelen</a>.</p>
<p>Wil je dat vragen over openingstijden, allergieën of groepen ook buiten openingstijden beantwoord worden? Op AI Tool Match lees je hoe een <a href="https://aitoolmatch.nl/ai-voor-horeca/" rel="noopener">AI-assistent voor de horeca</a> gasten antwoord geeft en naar je reserveringslink stuurt.</p>
<div class="out">${cvKnop('couverto_slot', 'Start met Couverto')}</div>
${faqHtml(cvFaq)}
${matchCta('Op zoek naar een kassa voor je zaak?', 'couverto')}</article>`,
};
