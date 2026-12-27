// Homepage in de rustige stijl (27-12-2026). Vormgeving: src/assets/css/home.css; match, pinapparaat en filter: src/assets/js/home.js.
// Zonder JavaScript werkt vraag 1 ook: elk antwoord is een link naar /kassa-match/ met de keuze ingevuld.
// Beelden: src/assets/img/home/ (3D, zelf gemaakt): toonbank = kassa met pinapparaat, pin = pinapparaat met leeg scherm (de tekst erop is HTML).
import { esc, fmtDate } from './layout.mjs';
import { VRAGEN, score, REKEN } from './lib/match.js';
import { AANBIEDERS as A } from './lib/aanbieders.js';
import { ptag, isPartner } from './parts.mjs';
import { STAPPEN, BEDRAGEN, START, APPARAAT, aantal, geld, heel, icoon, knopHtml, lijstHtml, naamKort, schermNoot, stand, winnaarTekst } from './lib/pinlijst.js';

const beeld = (n, [klein, groot], [w, h], extra) => `<img src="/img/home/${n}-${klein}.webp" srcset="/img/home/${n}-${klein}.webp ${klein}w, /img/home/${n}-${groot}.webp ${groot}w" width="${w}" height="${h}" decoding="async" ${extra}>`;
const lijst = (l) => `<ul class="gidslijst">${l.map(([h, t, s]) => `<li><a href="${h}"><span>${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</span></a></li>`).join('')}</ul>`;
const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICOON = {
  winkel: ic('<path d="M4 9.5 5.5 4h13L20 9.5M5.5 12v8.5h13V12"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0zM10 20.5v-5h4v5"/>'),
  horeca: ic('<path d="M4.5 9.5h12v6a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5z"/><path d="M16.5 11h1.3a2.7 2.7 0 0 1 0 5.4h-1.5M8.5 6.5c-.8-1 .8-1.7 0-3M12.5 6.5c-.8-1 .8-1.7 0-3"/>'),
  onderweg: ic('<path d="M2.8 6.5h11.7v10H2.8zM14.5 9.5h3.7l3 3.3v3.7h-6.7z"/><circle cx="7" cy="17.5" r="2"/><circle cx="17.3" cy="17.5" r="2"/>'),
  afspraak: ic('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15.2l2.2 2.2 4-4.2"/>'),
  huur: ic('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7"/>'),
  koop: ic('<path d="M5.5 8.5h13l-1 11a1.8 1.8 0 0 1-1.8 1.6H8.3a1.8 1.8 0 0 1-1.8-1.6z"/><path d="M8.8 11V7a3.2 3.2 0 0 1 6.4 0v4"/>'),
};

/** Punten waar je op kunt filteren: [id, knoptekst]. */
export const KUNNEN = [['horeca', 'Horeca'], ['winkel', 'Winkel'], ['online', 'Webshop of online'], ['gratis', 'Geen maandbedrag']];
const v = (x) => (x === true ? 'ja' : x === false ? 'nee' : 'nv');
/** Kassa's op de homepage: [prijs, eronder]. Bedragen staan met bron in src/lib/aanbieders.js. */
const hw = (id, re) => heel(A[id].hardware.find(([n]) => re.test(n))[1]);
const KASSA = {
  shopify: ['€ 28', 'per maand, of € 21 bij jaarbetaling'],
  sumup: ['€ 0', `per maand, kassa met twee schermen ${hw('sumup', /Kassa/)}`],
  zettle: ['€ 0', `per maand, terminal ${hw('zettle', /Terminal/)}`],
  lightspeed: ['€ 89', 'per maand voor horeca, winkel vanaf € 99 bij jaarbetaling'],
  untill: ['€ 21,85', 'per maand voor unTill Air, of € 19 bij jaarbetaling'],
  mplus: ['Op offerte', 'geen bedragen op de site'],
};
const VOOR = { shopify: 'Winkel en webshop in één systeem', sumup: 'Klein beginnen, ook met scherm voor de klant', zettle: 'Gratis kassa-app van PayPal', lightspeed: 'Uitgebreide voorraad en rapporten', untill: 'Horeca, tafelplan in het pakket van € 39', mplus: 'Maatwerk via een kassadealer' };
const gratis = (id) => (A[id].kassaSoftware === 0 ? 'ja' : id === 'mplus' ? 'nv' : 'nee');

/** Vier veelvoorkomende zaken; de winnaar komt uit dezelfde match als /kassa-match/. */
const ZAKEN = [
  ['Kraam of foodtruck', { type: 'onderweg', nodig: 'pin', online: 'nee', aantal: '150', bedrag: '10', budget: 'laag' }],
  ['Winkel met webshop', { type: 'winkel', nodig: 'kassa', online: 'ja', aantal: '600', bedrag: '25', budget: 'mid' }],
  ['Drukke winkel, alleen pinnen', { type: 'winkel', nodig: 'pin', online: 'nee', aantal: '1500', bedrag: '25', budget: 'mid' }],
  ['Café of lunchroom', { type: 'horeca', nodig: 'kassa', online: 'nee', aantal: '600', bedrag: '10', budget: 'mid' }],
];
const ZAAK_REGEL = {
  shopify: 'Webshop en kassa in één systeem. Los per maand kost het € 28.',
  untill: 'unTill Air, de kassa-app voor horeca. Los per maand kost het € 21,85. Een tafelplan zit in het pakket van € 39.',
};
function zaak([titel, a]) {
  const [r, twee] = score(a); const p = A[r.id]; const pin = p.soort === 'pin';
  const prijs = pin ? geld(r.pinkosten) : heel(r.kosten);
  const gelijk = pin && twee.fit === r.fit && twee.kosten === r.kosten ? ` ${naamKort(twee.id)} kost hier evenveel.` : '';
  const regel = pin
    ? `Bij ${aantal(REKEN.aantal[a.aantal])} betalingen van ${heel(REKEN.bedrag[a.bedrag])}, ${r.id === 'ccv' ? 'voor de transacties' : `met plan ${r.plan.naam}`}.${r.id === 'ccv' ? ` ${APPARAAT.ccv}` : ''}${gelijk}`
    : ZAAK_REGEL[r.id] || `${r.waarom.join('. ')}.`;
  return `<article class="keuze"><h3>${esc(titel)}</h3><div class="kz-wie">${icoon(r.id)}<b>${esc(naamKort(r.id))}</b>${ptag(r.id)}</div><p class="kz-prijs">${prijs}<small> per maand${pin || p.prijsBasis !== 'jaarbetaling' ? '' : ' bij jaarbetaling'}</small></p><p class="kz-regel">${esc(regel)}</p><p class="kz-act">${knopHtml(r.id, 'home_pick')}${isPartner(r.id) ? `<a class="meer" href="/aanbieders/${p.slug}/">Waarom deze?<span class="sr-only"> ${esc(naamKort(r.id))}</span></a>` : ''}</p></article>`;
}

export const homeBody = (d) => opbouw(d).replace(/€ (?=\d)/g, '€\u00a0');
function opbouw({ kassas, gidsen, faq, auteur, gecontroleerd, bijgewerkt }) {
  const n = STAPPEN[START.stap]; const s = stand(n, START.bedrag);
  return `<section class="hs-top hs-mid"><div class="wrap">
<h1>Pinautomaat of kassa kiezen? <span>Reken het eerst uit.</span></h1>
<p class="intro">Vijf pinaanbieders en vier kassasystemen naast elkaar, met de tarieven van hun eigen site.</p>
<p class="actions"><a class="btn" href="#match" data-cta="home_hero">Start de match</a><a class="meer" href="#pinnen">Reken je pinkosten uit</a></p>
</div>
<div class="hs-beeld">${beeld('toonbank', [900, 1800], [1800, 877], 'sizes="(min-width:1000px) 1000px, 134vw" alt="Kassa met koffie en gebak op het scherm, bonprinter en pinapparaat waar een betaalkaart tegenaan wordt gehouden" fetchpriority="high"')}</div>
<div class="wrap"><div class="direct out"><p>Weet je het al? Direct naar onze Official Partners.</p><div>${['mypos', 'shopify'].filter(isPartner).map((id) => knopHtml(id, 'home_direct', { cls: 'btn ghost' }).replace('>Bekijk ', '><span class="breed">Bekijk </span>')).join('')}</div></div></div>
</section>

<section class="hs hs-vlak hs-mid" id="match"><div class="wrap"><div class="hq" id="vraag">
<p class="hq-stap">Vraag 1 van ${VRAGEN.length}</p><div class="hq-balk"><i style="width:${Math.round(100 / VRAGEN.length)}%"></i></div>
<div><h2 tabindex="-1">${esc(VRAGEN[0].vraag)}</h2><div class="hq-opties">${VRAGEN[0].opties.map(([k, l]) => `<a class="antw" data-v="${k}" href="/kassa-match/?type=${k}" rel="nofollow" data-cta="home_q1">${ICOON[k]}<span>${esc(l)}</span></a>`).join('')}</div></div>
</div></div></section>

<section class="hs hs-nacht" id="pinnen"><div class="wrap hs-mid">
<h2>Wat kost pinnen per maand?</h2>
<p class="intro">Schuif met het aantal betalingen en het apparaat rekent mee.</p>
</div>
<div class="apparaat">${beeld('pin', [800, 1600], [1600, 1520], 'sizes="(min-width:640px) 800px, 132vw" alt="" loading="lazy"')}
<div class="scherm"><p>Laagste pinkosten per maand</p><p class="sch-prijs" id="p-prijs">${geld(s.laag)}</p><p class="sch-wie" id="p-wie">${winnaarTekst(s)}</p><p class="sch-noot" id="p-noot">${schermNoot(s)}</p></div></div>
<div class="wrap">
<div class="schuif"><label for="p-schuif"><output id="p-aantal" for="p-schuif">${aantal(n)}</output> betalingen per maand</label>
<input id="p-schuif" type="range" min="0" max="${STAPPEN.length - 1}" step="1" value="${START.stap}" style="--vol:${START.stap / (STAPPEN.length - 1) * 100}%" aria-valuetext="${aantal(n)} betalingen per maand">
<div class="standen" id="p-bedrag" role="group" aria-label="Gemiddeld bedrag per betaling"><span>Gemiddeld per betaling</span>${BEDRAGEN.map((b) => `<button type="button" data-b="${b}" aria-pressed="${b === START.bedrag}">${heel(b)}</button>`).join('')}</div>
<div class="standen"><button type="button" id="p-abo" aria-pressed="false">Alleen zonder vast maandbedrag</button></div></div>
<ul class="groei out" id="p-lijst">${lijstHtml(s, { tag: ptag })}</ul>
<p class="hs-bron">Per aanbieder het goedkoopste plan voor betalingen met een Nederlandse betaalpas. ${APPARAAT.ccv}</p>
<p class="hs-mid"><a class="meer" href="/pinautomaat-vergelijken/">Reken met je eigen aantallen</a></p>
<p class="src bronregel">Bronnen: <a href="https://www.ccv.eu/nl/betaaloplossingen/pinautomaten/pinautomaat-kopen" rel="noopener">CCV: pinautomaat kopen</a></p>
</div></section>

<section class="hs hs-mid" id="kassa"><div class="wrap">
<h2>Welke kassa past bij je zaak?</h2>
<p class="intro">Tik aan wat je nodig hebt. Wat niet past, verdwijnt naar de achtergrond.</p>
<div class="pillen" id="k-punten" role="group" aria-label="Kies wat je kassa moet kunnen">${KUNNEN.map(([k, t]) => `<button type="button" aria-pressed="false" data-k="${k}">${t}</button>`).join('')}</div>
<p class="telling" role="status"><b id="k-aantal">${kassas.length}</b> <span id="k-tekst">kassa's passen</span></p>
<ul class="kassas out" id="k-wand">${kassas.map((id) => `<li data-id="${id}" data-horeca="${v(A[id].horeca)}" data-winkel="${v(A[id].winkel)}" data-online="${v(A[id].online.ja)}" data-gratis="${gratis(id)}"><div class="ks-kop">${icoon(id)}<div><h3>${esc(naamKort(id))}</h3>${ptag(id)}</div></div><p class="ks-prijs">${KASSA[id][0]}</p><p class="ks-per">${KASSA[id][1]}</p><p class="ks-voor" data-uitleg>${esc(VOOR[id])}</p>${knopHtml(id, 'home_kassa', { cls: isPartner(id) ? 'btn' : 'meer' })}</li>`).join('')}</ul>
<p><a class="meer" href="/kassasysteem-vergelijken/">Alle kassasystemen vergelijken</a></p>
</div></section>

<section class="hs hs-vlak" id="beste"><div class="wrap">
<div class="hs-mid"><h2>De beste keuze per zaak.</h2><p class="intro">Uit dezelfde match, met de antwoorden van vier soorten ondernemers.</p></div>
<div class="keuzes out">${ZAKEN.map(zaak).join('')}</div>
</div></section>

<section class="hs" id="duels"><div class="wrap">
<div class="hs-mid"><h2>Twijfel je tussen twee?</h2></div>
<div class="duels">${[['/mypos-vs-sumup/', icoon('mypos'), icoon('sumup'), 'myPOS of SumUp', 'Zonder abonnement hetzelfde tarief. Het verschil zit in de plannen.'], ['/sumup-vs-zettle/', icoon('sumup'), icoon('zettle'), 'SumUp of Zettle', 'Twee apparaten zonder contract, met een ander percentage.'], ['/pinautomaat-huren-of-kopen/', `<span class="appico">${ICOON.huur}</span>`, `<span class="appico">${ICOON.koop}</span>`, 'Huren of kopen', 'Een maandbedrag of één keer betalen voor je apparaat.']].map(([h, a, b, t, d]) => `<a href="${h}"><span class="duel-logo">${a}<i>of</i>${b}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></a>`).join('')}</div>
</div></section>

<section class="hs hs-vlak hs-lees"><div class="wrap">
<div class="leesrij"><h2>Zo vergelijken we.</h2><div>
<ol class="rustig"><li><strong>Tarieven van de aanbieder zelf.</strong> Elk bedrag komt van de prijspagina van de aanbieder, met link op de pagina <a href="/bronnen/">bronnen</a>. Tarieven gecontroleerd op <time datetime="${gecontroleerd}">${fmtDate(gecontroleerd)}</time>.</li><li><strong>Rekenen, niet raden.</strong> Vaste kosten plus aantal betalingen keer het tarief. Wat niet gepubliceerd is, noemen we onbekend.</li><li><strong>De match is eerlijk.</strong> Eerst wat past, dan de kosten. In overzichten staan partners bovenaan, met de tag Partner.</li></ol>
<p class="author">Door ${auteur} · <a href="/over/#methode">Hoe de match werkt</a> · Laatst bijgewerkt <time datetime="${bijgewerkt}">${fmtDate(bijgewerkt)}</time></p></div></div>
<div class="leesrij"><h2>Gidsen.</h2>${lijst([...gidsen, ['/gidsen/', 'Alle gidsen']])}</div>
<div class="leesrij faq"><h2>Veelgestelde vragen.</h2><div>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div></div>
</div></section>

<section class="hs hs-mid"><div class="wrap">
<h2>Welke pinautomaat of kassa past bij jou?</h2>
<p class="intro">Beantwoord zes korte vragen en zie je top 3. Gratis, zonder account.</p>
<p class="actions"><a class="btn" href="/kassa-match/" data-cta="home_band">Start de match</a></p>
</div></section>`;
}
