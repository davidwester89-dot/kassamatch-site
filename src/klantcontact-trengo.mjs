// Partnerblog 4-12-2026: /klantvragen-winkel-horeca/. Partner Trengo (direct programma, €400 per afgeronde demo; Trengo gaf
// per mail 4-12 akkoord voor kassamatch.nl, zelfde demolink als ToolMatch). Prijzen van trengo.com/pricing (3-12-2026, jaarbetaling).
// Regel Dave 3-12: geen bronregels, geen Bronnen-blok, geen fotobijschriften.
import { article, by, faqHtml, matchCta, PTAG } from './parts.mjs';

export const TR_DATE = '2026-12-04';
export const TR_PATH = '/klantvragen-winkel-horeca/';
// Niet in lib/partnerlinks.js: dat bestand laadt ook client-side (/kassa-match/). De match leest deze link nooit.
export const TRENGO = { trengo: 'https://trengo.com/getdemo?kfl_ln=matchcheck-toolmatch' };
const TR = TRENGO.trengo;
const trKnop = (pos, tekst) => `<a class="btn" href="${TR}" rel="sponsored nofollow noopener" target="_blank" data-vendor="trengo" data-pos="${pos}" data-cta="outbound">${tekst}<span aria-hidden="true"> ↗</span><span class="sr-only"> (opent in een nieuw tabblad)</span></a>`;

const trFaq = [
  ['Wat kost Trengo per maand?', 'Base kost € 119 per maand bij jaarbetaling, Boost € 299 en Pro € 499. Bij maandbetaling ben je tot 20% duurder.'],
  ['Kan ik WhatsApp van mijn zaak in Trengo gebruiken?', 'Ja. WhatsApp komt samen met e-mail, live chat op je website, Instagram en Facebook Messenger binnen in één inbox voor je team.'],
  ['Heb ik Trengo nodig als ik alleen werk?', 'Meestal niet. Beantwoord je alles zelf en komen er een paar berichten per dag binnen, dan volstaan je telefoon en je mailbox. Trengo loont als meerdere mensen klantvragen beantwoorden.'],
  ['Kan ik Trengo eerst zien?', 'Ja, je kunt een gratis demo aanvragen.'],
];

export const klantvragen = {
  ...article({ path: TR_PATH, title: 'Klantvragen bundelen voor winkel en horeca', h1: 'Klantvragen via WhatsApp, mail en Instagram bundelen voor je winkel of zaak', description: 'Reserveringen, vragen en klachten via WhatsApp, mail en Instagram in één inbox voor je team. Zo werkt dat en wat Trengo kost.', date: TR_DATE, updated: TR_DATE, og: 'kassa', parents: [['/gidsen/', 'Gidsen']], faq: trFaq }),
  crumb: 'Klantvragen bundelen',
  stamp: { checked: '2026-12-03', updated: TR_DATE },
  body: `<article class="prose"><h1>Klantvragen via WhatsApp, mail en Instagram bundelen voor je winkel of zaak</h1>${by(TR_DATE)}
<p class="lead">Klanten van een winkel of restaurant appen, mailen en sturen berichten via Instagram. Werk je met een team, dan raakt al snel een vraag of reservering zoek. Met een gedeelde inbox zoals Trengo komen alle berichten op één plek binnen.</p>
<div class="card"><p><strong>Trengo</strong>${PTAG}</p><p>WhatsApp, mail, chat en social in één inbox voor je team.</p>
<div class="out">${trKnop('klantvragen_top', 'Plan een gratis demo met Trengo')}</div></div>
<h2>Waarom één inbox?</h2>
<p>Zolang jij alles zelf beantwoordt, werkt de WhatsApp op je telefoon prima. Met collega's erbij wordt het lastig. Wie heeft die reservering al bevestigd? Is de klacht over de bestelling van gisteren beantwoord? En wat als je zelf vrij bent?</p>
<p>In een gedeelde inbox ziet je hele team dezelfde berichten. Je wijst een gesprek toe aan een collega, ziet de hele geschiedenis van een klant en gebruikt vaste antwoorden voor vragen die steeds terugkomen, zoals openingstijden of "is mijn bestelling klaar?".</p>
<h2>Wat Trengo doet</h2>
<ul>
<li><strong>Alle kanalen samen:</strong> e-mail, WhatsApp, live chat op je website, Instagram en Facebook Messenger.</li>
<li><strong>Werken als team:</strong> gesprekken toewijzen, interne notities en zien wie wat oppakt.</li>
<li><strong>Automatisering en AI:</strong> vragen sorteren en standaardvragen zelf laten beantwoorden. In Base is dat een betaalde extra, in Boost en Pro zit het erin.</li>
</ul>
<h2>Wat kost Trengo?</h2>
<p>Prijzen per maand bij jaarbetaling. Betaal je per maand, dan ben je tot 20% duurder.</p>
<div class="table-wrap"><table class="data stack"><thead><tr><th scope="col">Pakket</th><th scope="col">Per maand</th><th scope="col">Gebruikers</th><th scope="col">Gesprekken per jaar</th></tr></thead><tbody>
<tr><th scope="row">Base</th><td class="n" data-l="Per maand">€ 119</td><td data-l="Gebruikers">3 (max 5)</td><td data-l="Gesprekken per jaar">1.200</td></tr>
<tr><th scope="row">Boost</th><td class="n" data-l="Per maand">€ 299</td><td data-l="Gebruikers">10 (max 100)</td><td data-l="Gesprekken per jaar">6.000</td></tr>
<tr><th scope="row">Pro</th><td class="n" data-l="Per maand">€ 499</td><td data-l="Gebruikers">20</td><td data-l="Gesprekken per jaar">18.000</td></tr>
</tbody></table></div>
<p>1.200 gesprekken per jaar is ongeveer 100 per maand. Voor een drukke zaak met dagelijks tientallen berichten past Boost beter.</p>
<h2>Wanneer loont het?</h2>
<ul>
<li>Meer dan één persoon beantwoordt berichten van klanten.</li>
<li>Vragen en reserveringen komen via meerdere kanalen binnen, vooral WhatsApp en Instagram.</li>
<li>Je verkoopt ook online en krijgt vragen over bestellingen en retouren.</li>
</ul>
<p>Heb je ook een webshop? Lees dan <a href="https://shopmatch.nl/blog/klantenservice-webshop-trengo/" rel="noopener">klantenservice voor je webshop</a> op ShopMatch. Zoek je nog een kassa die bij je zaak past, kijk dan bij <a href="/kassasysteem-vergelijken/">kassasystemen vergelijken</a>.</p>
<div class="out">${trKnop('klantvragen_eind', 'Vraag een demo van Trengo aan')}</div>
${faqHtml(trFaq)}
${matchCta('Nog geen kassa die bij je zaak past?', 'klantvragen')}</article>`,
};
