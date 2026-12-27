// Homepage: wat pinnen kost bij een oplopend aantal betalingen. Bedragen komen uit kosten.js (vergelijkPin), feiten uit aanbieders.js.
// Draait in de build (eerste stand in de HTML) en in de browser (schuif). De volgorde ligt vast: partners eerst, met tag; de goedkoopste wordt gemarkeerd.
import { AANBIEDERS as A, PIN_IDS } from './aanbieders.js';
import { besteplan, vergelijkPin } from './kosten.js';
import { uitgaand } from './partnerlinks.js';

export const STAPPEN = [25, 50, 100, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000];
export const BEDRAGEN = [10, 25, 60];
export const START = { stap: 4, bedrag: 25 };
// Bij een CCV-automaat hoort naast de transactiekosten altijd een maandbedrag voor het apparaat (huur of koop, zie hardwareNoot).
export const APPARAAT = { ccv: 'Een CCV-automaat koop je vanaf € 399, plus maandelijkse kosten vanaf € 16.' };

export const geld = (n) => `€\u00a0${n.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const heel = (n) => `€\u00a0${n.toLocaleString('nl-NL', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
export const aantal = (n) => n.toLocaleString('nl-NL');
export const naamKort = (id) => A[id].naam.split(' (')[0];
/** Bestandsnaam van het merkicoon in /img/merken/. */
export const merkBestand = (id) => (id === 'mplus' ? 'mpluskassa' : id);
export const icoon = (id, base = '') => `<span class="appico"><img src="${base}/img/merken/${merkBestand(id)}.png" alt="" width="28" height="28" loading="lazy" decoding="async"></span>`;

/** Vaste volgorde: partners eerst, daarna goedkoopste eerst in de beginstand. */
export const VOLGORDE = vergelijkPin(STAPPEN[START.stap], START.bedrag).map((r) => r.id).sort((a, b) => uitgaand(b).partner - uitgaand(a).partner);

const EENKLEURIG = ['mypos', 'ccv', 'untill'];
/** Merklogo in een knop die de browser maakt; bij de build doet scripts/merklogos.mjs dit (zelfde opmaak). */
const merk = (id, base) => (EENKLEURIG.includes(id)
  ? `<span class="mlogo mlogo-mono" style="--logo:url(${base}/img/merken/${merkBestand(id)}.png)" aria-hidden="true"></span>`
  : `<img class="mlogo" src="${base}/img/merken/${merkBestand(id)}.png" alt="" width="20" height="20" decoding="async">`);

/** Knop bij een aanbieder: partner = naar de aanbieder, anders naar onze eigen pagina. */
export function knopHtml(id, pos, { cls = 'btn', base = '', logo = false } = {}) {
  const l = logo ? merk(id, base) : ''; const o = uitgaand(id);
  return o.partner
    ? `<a class="${cls}" href="${o.href}" target="_blank" rel="${o.rel}" data-vendor="${id}" data-pos="${pos}" data-cta="outbound" data-partner-slot="${id}">${l}Bekijk ${naamKort(id)}<span aria-hidden="true"> ↗</span><span class="sr-only"> (opent in een nieuw tabblad)</span></a>`
    : `<a class="${cls}" href="${base}/aanbieders/${A[id].slug}/" data-pos="${pos}">${l}Bekijk ${naamKort(id)}</a>`;
}

const toestel = (id) => (A[id].hardware ? `apparaat vanaf ${heel(Math.min(...A[id].hardware.map(([, p]) => p)))}` : id === 'ccv' ? 'plus vanaf € 16 per maand voor het apparaat' : 'prijs apparaat onbekend');

/** Alles wat bij één stand hoort: per aanbieder het goedkoopste plan, de balk, en wie het goedkoopst is. */
export function stand(n, bedrag, geenAbonnement = false) {
  const rijen = VOLGORDE.map((id) => { const b = besteplan(id, n, bedrag, { geenAbonnement }); return { id, plan: b?.plan.naam, totaal: b ? b.totaal : null }; });
  const prijzen = rijen.filter((r) => r.totaal != null).map((r) => r.totaal);
  const laag = Math.min(...prijzen); const hoog = Math.max(...prijzen);
  return {
    laag, winnaars: rijen.filter((r) => r.totaal === laag).map((r) => r.id),
    rijen: rijen.map((r) => ({ ...r, breed: r.totaal == null ? 0 : Math.max(1.2, Math.round(r.totaal / hoog * 1000) / 10), best: r.totaal === laag,
      uitleg: r.totaal == null ? 'Rekent altijd een vast maandbedrag' : `${r.id === 'ccv' ? 'Transacties' : r.plan}, ${toestel(r.id)}` })),
  };
}
export const winnaarTekst = (s) => s.winnaars.map(naamKort).join(' en ');
export const schermNoot = (s) => (s.winnaars.includes('ccv') ? 'plus vanaf € 16 per maand voor het apparaat' : s.winnaars.length > 1 ? 'je koopt het apparaat eenmalig' : `met plan ${s.rijen.find((r) => r.best).plan}, je koopt het apparaat eenmalig`);

/** Regels van de prijslijst; ids in vaste volgorde (partners eerst, met tag). */
export function lijstHtml(s, { tag = () => '', base = '' } = {}) {
  return s.rijen.map((r) => `<li data-id="${r.id}"${r.best ? ' class="best"' : ''}>${icoon(r.id, base)}<p class="g-naam"><b>${naamKort(r.id)}</b>${tag(r.id)}<span data-uitleg>${r.uitleg}</span></p><div class="g-balk"><i style="width:${r.breed}%"></i></div><p class="g-prijs" data-prijs>${geld(r.totaal)}</p>${knopHtml(r.id, 'home_pin', { cls: uitgaand(r.id).partner ? 'btn licht' : 'meer', base })}</li>`).join('');
}
/** Zelfde lijst bijwerken zonder de rijen opnieuw te maken, zodat de balken doorlopen. */
export function werkLijstBij(lijst, s) {
  s.rijen.forEach((r, i) => {
    const li = lijst.children[i];
    li.classList.toggle('best', r.best); li.classList.toggle('weg', r.totaal == null);
    li.querySelector('i').style.width = `${r.breed}%`;
    li.querySelector('[data-prijs]').textContent = r.totaal == null ? 'valt af' : geld(r.totaal);
    li.querySelector('[data-uitleg]').textContent = r.uitleg;
  });
}
