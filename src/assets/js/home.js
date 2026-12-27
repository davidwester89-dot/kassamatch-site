// Homepage: de match in zes schermen, het pinapparaat dat meerekent en het filter op kassa's.
// Zelfde vragen, regels en tarieven als /kassa-match/ en /pinautomaat-vergelijken/. De antwoorden blijven in de browser.
import { score, VRAGEN, REKEN } from './lib/match.js';
import { AANBIEDERS } from './lib/aanbieders.js';
import { metNoot, uitgaand } from './lib/partnerlinks.js';
import { STAPPEN, START, aantal, geld, heel, icoon, knopHtml, naamKort, schermNoot, stand, werkLijstBij, winnaarTekst } from './lib/pinlijst.js';
import { track } from './consent.js';

const $ = (id) => document.getElementById(id);
const BASE = document.body.dataset.base || '';
const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- De match ----
const vak = $('vraag');
const begin = vak.innerHTML;
let a = {}; let stap = 0;
let gestart = false; let geteld = false;

function vraag() {
  if (!stap) { vak.innerHTML = begin; return; }
  const v = VRAGEN[stap];
  vak.innerHTML = `<p class="hq-stap">Vraag ${stap + 1} van ${VRAGEN.length}</p><div class="hq-balk"><i style="width:${(stap + 1) / VRAGEN.length * 100}%"></i></div>`
    + `<div class="hq-in"><h2 tabindex="-1">${v.vraag}</h2><div class="hq-opties">${v.opties.map(([k, t]) => `<button type="button" class="antw" data-v="${k}" aria-pressed="${a[v.id] === k}"><span>${t}</span></button>`).join('')}</div></div>`
    + '<div class="hq-onder"><button type="button" class="linkbtn" data-terug>Vorige vraag</button></div>';
}

/** Prijs bij een uitslag: [groot bedrag, tekst eronder]. Zelfde bedragen als op /kassa-match/. */
function prijs(r) {
  const p = AANBIEDERS[r.id];
  if (p.soort === 'pin') {
    const kassa = a.nodig === 'kassa' && p.hardware?.find((h) => /kassa/i.test(h[0]));
    const toestel = kassa ? `Kassa ${heel(kassa[1])} excl. btw.` : p.hardware ? `Pinapparaat vanaf ${heel(Math.min(...p.hardware.map((h) => h[1])))} excl. btw.` : p.hardwareKort ? `Apparaat: ${p.hardwareKort}.` : '';
    return [geld(r.pinkosten), `aan pinkosten per maand, bij ${aantal(REKEN.aantal[a.aantal])} betalingen van ${heel(REKEN.bedrag[a.bedrag])}. ${toestel}`];
  }
  if (!Number.isFinite(r.kosten)) return ['Op offerte', 'De aanbieder maakt een prijs op maat.'];
  const basis = p.prijsPerType?.[a.type]?.prijsBasis ?? p.prijsBasis;
  return [heel(r.kosten), `per maand${basis === 'jaarbetaling' ? ' bij jaarbetaling' : ''}`];
}
const klein = (r) => { const [g, u] = prijs(r); return g === 'Op offerte' ? g : `${g} per maand${u.endsWith('jaarbetaling') ? ' bij jaarbetaling' : ''}`; };

function uitslag() {
  const [r, ...rest] = score(a).slice(0, 3);
  const [groot, uitleg] = prijs(r);
  vak.innerHTML = `<div class="hq-in"><p class="hq-stap">Jouw beste match</p><h2 tabindex="-1">${AANBIEDERS[r.id].naam}</h2><p class="hq-groot">${groot}</p><p class="intro">${uitleg}</p>`
    + metNoot(`<p class="actions">${knopHtml(r.id, 'home_match_1', { base: BASE, logo: true })}${uitgaand(r.id).partner ? `<a class="meer" href="${BASE}/aanbieders/${AANBIEDERS[r.id].slug}/">Lees alles over ${naamKort(r.id)}</a>` : ''}</p>`)
    + (r.waarom.length ? `<ul class="hq-waarom">${r.waarom.map((w) => `<li>${w}</li>`).join('')}</ul>` : '')
    + '<p class="hq-kop">Ook goed voor jou</p>'
    + metNoot(`<ul class="hq-daarna out">${rest.map((x, i) => `<li><p class="hq-merk">${icoon(x.id, BASE)}<b>${naamKort(x.id)}</b></p><b>${klein(x)}</b><span>${x.waarom[0] || AANBIEDERS[x.id].kort}</span>${knopHtml(x.id, `home_match_${i + 2}`, { cls: 'btn ghost', base: BASE, logo: true })}</li>`).join('')}</ul>`)
    + `<p><a class="meer" href="${BASE}/kassa-match/?${new URLSearchParams(a).toString().replace(/&/g, '&amp;')}" rel="nofollow">Bekijk of bewaar je hele uitslag</a></p>`
    + '<div class="hq-onder"><button type="button" class="linkbtn" data-terug>Vorige vraag</button><button type="button" class="linkbtn" data-opnieuw>Opnieuw beginnen</button></div></div>';
  if (gestart && !geteld) { geteld = true; document.dispatchEvent(new CustomEvent('km:quiz', { detail: { type: a.type, nodig: a.nodig } })); }
}

vak.addEventListener('click', (e) => {
  const b = e.target.closest('[data-v],[data-terug],[data-opnieuw]');
  if (!b || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  if (b.dataset.v) {
    if (e.isTrusted && !gestart) { gestart = true; track('quiz_start', {}); }
    a[VRAGEN[stap].id] = b.dataset.v; stap += 1;
  } else if ('terug' in b.dataset) stap -= 1; else { a = {}; stap = 0; }
  if (stap < VRAGEN.length) vraag(); else uitslag();
  vak.querySelector('h2').focus({ preventScroll: true });
  if (vak.getBoundingClientRect().top < 56 || stap === VRAGEN.length) $('match').scrollIntoView();
});

// ---- Het pinapparaat rekent mee ----
const schuif = $('p-schuif'); const teller = $('p-aantal'); const lijst = $('p-lijst'); const abo = $('p-abo');
let bedrag = START.bedrag; let geenAbo = false; let getoond = null; let beeldje;

function toonPrijs(naar) {
  cancelAnimationFrame(beeldje);
  const van = getoond ?? naar; const t0 = performance.now();
  if (rustig || van === naar) { getoond = naar; $('p-prijs').textContent = geld(naar); return; }
  const tik = (nu) => {
    const x = Math.min(1, (nu - t0) / 450); getoond = x < 1 ? van + (naar - van) * (1 - (1 - x) ** 3) : naar;
    $('p-prijs').textContent = geld(getoond);
    if (x < 1) beeldje = requestAnimationFrame(tik);
  };
  beeldje = requestAnimationFrame(tik);
}
function reken() {
  const i = Number(schuif.value); const n = STAPPEN[i]; const s = stand(n, bedrag, geenAbo);
  schuif.style.setProperty('--vol', `${i / (STAPPEN.length - 1) * 100}%`);
  schuif.setAttribute('aria-valuetext', `${aantal(n)} betalingen per maand, laagste prijs ${geld(s.laag)} bij ${winnaarTekst(s)}`);
  teller.textContent = aantal(n);
  $('p-wie').textContent = winnaarTekst(s); $('p-noot').textContent = schermNoot(s);
  toonPrijs(s.laag); werkLijstBij(lijst, s);
}
let gebruikt = false;
const meld = (e) => { if (e.isTrusted && !gebruikt) { gebruikt = true; track('calculator_use', { tool_name: 'home_pinnen' }); } };
schuif.addEventListener('input', (e) => { meld(e); reken(); });
$('p-bedrag').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  meld(e);
  bedrag = Number(b.dataset.b);
  for (const k of $('p-bedrag').querySelectorAll('[data-b]')) k.setAttribute('aria-pressed', String(k === b));
  reken();
});
abo.addEventListener('click', (e) => { meld(e); geenAbo = !geenAbo; abo.setAttribute('aria-pressed', String(geenAbo)); reken(); });
reken(); // de browser zet na 'terug' soms de oude stand van de schuif terug

// ---- Welke kassa past bij je zaak? ----
const knoppen = [...$('k-punten').children]; const tegels = [...$('k-wand').children];
const ZEGT = { horeca: { nee: 'Niet voor horeca', nv: 'Horeca: niet vermeld' }, winkel: { nee: 'Niet voor winkels', nv: 'Winkel: niet vermeld' }, online: { nee: 'Geen webshop', nv: 'Webshop: niet vermeld' }, gratis: { nee: 'Rekent een maandbedrag', nv: 'Maandbedrag: niet vermeld' } };
tegels.forEach((t) => { t.standaard = t.querySelector('[data-uitleg]').textContent; });
$('k-punten').addEventListener('click', (e) => {
  const b = e.target.closest('[data-k]');
  if (!b) return;
  b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  const wil = knoppen.filter((k) => k.getAttribute('aria-pressed') === 'true').map((k) => k.dataset.k);
  let n = 0;
  for (const t of tegels) {
    const mist = wil.filter((k) => t.dataset[k] !== 'ja');
    t.classList.toggle('weg', mist.length > 0);
    t.querySelector('[data-uitleg]').textContent = mist.length ? mist.slice(0, 2).map((k, i) => { const z = ZEGT[k][t.dataset[k]]; return i ? z[0].toLowerCase() + z.slice(1) : z; }).join(', ') : t.standaard;
    if (!mist.length) n += 1;
  }
  $('k-aantal').textContent = n;
  $('k-tekst').textContent = n === 1 ? 'kassa past' : 'kassa\'s passen';
});
