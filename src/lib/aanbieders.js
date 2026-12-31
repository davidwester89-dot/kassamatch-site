// KassaMatch: aanbieders van pinautomaten en kassasystemen.
// ALLEEN feiten van de eigen site van de aanbieder, met bron-URL en controledatum (CHECKED).
// null = niet gepubliceerd / onbekend. Nooit schatten. Ook in de browser gebruikt (quiz.js, rekentool.js), dus zonder Node-imports.
// Partnerlinks staan NIET hier maar in partnerlinks.js; match.js en kosten.js lezen die nooit.

export const CHECKED = '2026-10-19';
/** Controledatum per aanbieder: `checked` in de aanbieder als die later opnieuw gecontroleerd is, anders CHECKED. */
export const checkedVan = (id) => AANBIEDERS[id].checked || CHECKED;

/**
 * Pinplannen voor de kostenrekentool. Per plan:
 * - maand: vaste kosten per maand (per automaat), in euro
 * - pct: percentage per pinbetaling met een Nederlandse consumentenbetaalpas
 * - vast: vast bedrag per pinbetaling met zo'n pas
 * - tarief: hoe de aanbieder het tarief noemt (tekst)
 */
export const AANBIEDERS = {
  sumup: {
    naam: 'SumUp', slug: 'sumup', soort: 'pin', url: 'https://www.sumup.com/nl-nl/',
    kort: 'Pinapparaat zonder abonnement, met losse kassa als je wilt',
    wat: 'SumUp verkoopt pinapparaten (Solo Lite, Terminal) en een kassasysteem met twee schermen. Je kiest zonder abonnement of met Betalingen Plus voor lagere tarieven.',
    plannen: [
      { id: 'sumup-0', naam: 'Betaal naar gebruik', maand: 0, pct: 1.49, vast: 0, tarief: '1,49% per betaling met een betaalpas' },
      { id: 'sumup-plus', naam: 'Betalingen Plus', maand: 19, pct: 0.99, vast: 0, tarief: '0,99% per fysieke betaling (AMEX en premium passen 1,49%)' },
    ],
    // Solo Lite los € 34, met oplaadstation € 44 (excl. btw): https://www.sumup.com/nl-nl/solo-lite-pinapparaat/ (gecontroleerd 20-10-2026).
    hardware: [['Solo Lite (werkt met je telefoon)', 34], ['Solo Lite met oplaadstation', 44], ['Terminal met printer', 169], ['Kassa met twee schermen', 399]],
    hardwareNoot: 'Excl. btw, zoals SumUp het toont. Solo Lite: € 34 los of € 44 met oplaadstation (sumup.com/nl-nl/solo-lite-pinapparaat, gecontroleerd 20-10-2026).',
    online: { ja: true, t: 'Onlinebetalingen: 2,50% per transactie.' },
    kassaSoftware: 0, horeca: true, winkel: true,
    kassa: { v: 'ja', t: 'SumUp Kassa (hardware € 399). Software € 0 per maand, of € 49 per maand voor POS Plus met plattegrond, boekhoudkoppeling en barcodescanner.' },
    abonnementNodig: false,
    extra: ['Boven € 10.000 omzet per maand biedt SumUp aangepaste tarieven op aanvraag.', 'SumUp noemt een omzet van minimaal € 4.645 per maand als punt waarop Betalingen Plus voordeliger is.', 'Online betalingen, buitenlandse en zakelijke passen hebben andere tarieven.'],
    bronnen: [['SumUp: prijzen', 'https://www.sumup.com/nl-nl/prijzen/'], ['SumUp: kassasysteem', 'https://www.sumup.com/nl-nl/sumup-kassa/'], ['SumUp: pinapparaten', 'https://www.sumup.com/nl-nl/pinapparaten/'], ['SumUp: Solo Lite', 'https://www.sumup.com/nl-nl/solo-lite-pinapparaat/'], ['SumUp: Solo', 'https://www.sumup.com/nl-nl/solo-pinapparaat/'], ['SumUp: Terminal', 'https://www.sumup.com/nl-nl/terminal-pinapparaat/']],
    checked: '2026-10-20',
  },
  mypos: {
    naam: 'myPOS', slug: 'mypos', soort: 'pin', url: 'https://www.mypos.com/nl-nl/',
    kort: 'Goedkope pinapparaten en drie plannen, met zakelijke rekening erbij',
    wat: 'myPOS levert pinapparaten (Go 2, Flex, Ultra) met een zakelijke rekening en betaalpas. Je kiest uit drie plannen: One, Plus en Pro.',
    plannen: [
      { id: 'mypos-one', naam: 'One', maand: 0, pct: 1.49, vast: 0, tarief: '1,49% per betaling met een Nederlandse consumentenbetaalpas' },
      { id: 'mypos-plus', naam: 'Plus', maand: 19, pct: 0.99, vast: 0, tarief: '0,99% per betaling met een Nederlandse consumentenbetaalpas' },
      { id: 'mypos-pro', naam: 'Pro', maand: 39, pct: 0, vast: 0.06, tarief: '€ 0,06 per betaling met een Nederlandse bankpas' },
    ],
    hardware: [['myPOS Go 2', 39], ['myPOS Flex', 69], ['myPOS Ultra (met printer)', 179]],
    hardwareNoot: 'Excl. btw, zoals myPOS het toont. Plus geeft 25% en Pro 50% korting op je eerste Ultra.',
    online: { ja: true, t: 'Betaallinks en QR-codes. Online betalingen (kaart niet aanwezig) bij One 1,99% + € 0,20.' },
    kassaSoftware: 0,
    kassa: { v: 'deels', t: 'Kassasysteem-app voor myPOS Flex en Ultra.' },
    abonnementNodig: false,
    extra: ['myPOS noemt Plus voordelig vanaf € 4.000 per maand.', 'American Express en andere kaarten: 2,69% (One), 2,49% (Plus), 2,29% (Pro).', 'myPOS vraagt geen contract of langetermijnverbintenis.'],
    bronnen: [['myPOS: prijzen en kosten', 'https://www.mypos.com/nl-nl/pricing-and-fees'], ['myPOS: pinapparaten', 'https://www.mypos.com/nl-nl/kopen-mobiel-pinapparaat']],
    checked: '2026-10-20',
  },
  zettle: {
    naam: 'Zettle (PayPal Point of Sale)', slug: 'zettle', soort: 'pin', url: 'https://www.zettle.com/nl', domeinen: ['shop.zettle.com'],
    kort: 'Eén tarief voor elke kaart, gratis kassa-app',
    wat: 'Zettle by PayPal heet nu PayPal Point of Sale. Je betaalt per transactie, zonder abonnement, en de kassa-app is gratis.',
    plannen: [
      { id: 'zettle', naam: 'Per transactie', maand: 0, pct: 1.95, vast: 0, tarief: '1,95% per kaarttransactie, ook American Express' },
    ],
    hardware: [['PayPal Reader', 79], ['PayPal Terminal', 199]],
    hardwareNoot: 'Excl. btw, plus bezorgkosten, zoals PayPal het toont.',
    online: { ja: null, t: '' },
    kassaSoftware: 0,
    kassa: { v: 'ja', t: 'PayPal Point of Sale-kassasoftware zonder extra kosten: producten, voorraad, cadeaubonnen en omzetrapporten.' },
    abonnementNodig: false,
    extra: ['Tap to Pay op je telefoon zonder extra hardware.', 'PayPal biedt aangepaste tarieven aan.', 'PayPal zet het geld doorgaans binnen enkele minuten op je zakelijke PayPal-rekening; automatisch overschrijven naar je bank kost niets extra.'],
    bronnen: [['PayPal Point of Sale (Zettle): prijsstelling', 'https://www.zettle.com/nl/prijsstelling'], ['PayPal Point of Sale: hardwareshop', 'https://shop.zettle.com/nl'], ['Zettle by PayPal wordt PayPal Point of Sale', 'https://www.zettle.com/nl/help/articles/0383603-zettle-by-paypal-wordt-paypal-point-of-sale']],
    checked: '2026-11-01', updated: '2026-11-03',
  },
  mollie: {
    naam: 'Mollie', slug: 'mollie', soort: 'pin', url: 'https://www.mollie.com/nl',
    kort: 'Pinnen en online betalen bij één Nederlandse partij',
    wat: 'Mollie is bekend van online betalingen en heeft ook betaalterminals en Tap to Pay. Je kiest tussen Pay as you go en Pro.',
    plannen: [
      { id: 'mollie-0', naam: 'Pay as you go', maand: 0, pct: 1.8, vast: 0, tarief: '1,80% per betaling met "andere consumentenkaarten" (Maestro en V PAY 1,50%)' },
      { id: 'mollie-pro', naam: 'Pro', maand: 20, pct: 1.5, vast: 0.1, tarief: '€ 0,10 + 1,50% per betaling met "andere consumentenkaarten" (Maestro en V PAY € 0,06 + 0,20%)' },
    ],
    hardware: [['Tap-terminal', 95], ['Mobiele POS-terminal', 350], ['Vaste POS-terminal', 350]],
    hardwareNoot: 'Normale prijzen zoals Mollie ze toont.',
    online: { ja: true, t: 'Online betalingen, betaallinks en iDEAL | Wero (€ 0,32 per betaling).' },
    kassa: { v: 'nee', t: 'Mollie levert terminals en betalingen; eigen kassasoftware noemt Mollie niet op de prijspagina.' },
    abonnementNodig: false,
    extra: ['Pay as you go: maximaal 1 terminal. Pro: € 20 per maand per extra terminal.', 'Pro noemt Mollie de beste keuze vanaf € 2.000 per maand.', 'Mollie noemt Debit Mastercard en Visa Debit niet apart. We rekenen daarom met het tarief voor "andere consumentenkaarten".'],
    bronnen: [['Mollie: tarieven', 'https://www.mollie.com/nl/pricing'], ['Mollie: betalingen in de winkel', 'https://www.mollie.com/nl/products/pos-payments']],
    checked: '2026-10-23',
  },
  ccv: {
    naam: 'CCV', slug: 'ccv', soort: 'pin', url: 'https://www.ccv.eu/nl/',
    kort: 'Vast laag bedrag per pinbetaling, Nederlandse aanbieder',
    wat: 'CCV levert betaalautomaten (onder meer Clover) en transactieverwerking. Je betaalt een vast bedrag per pinbetaling in plaats van een percentage.',
    plannen: [
      { id: 'ccv', naam: 'CCV-transactieverwerking', maand: 4.37, pct: 0, vast: 0.069, tarief: '€ 0,069 per betaling met een Nederlandse consumentenbetaalpas' },
    ],
    // Geen losse koopprijs in de rekentool: bij CCV horen bij huur en koop ook maandbedragen. Wel de bedragen in tekst.
    hardware: null,
    hardwareKort: 'huur vanaf € 25 per maand of koop vanaf € 399 + maandkosten',
    hardwareNoot: 'Huren kan vanaf € 25 per maand (Clover Flex Pocket), met transactieverwerking in de huurprijs. Kopen kan vanaf € 399 eenmalig plus maandelijkse kosten vanaf € 16. In de vergelijking rekenen we met de transactiekosten, zonder het apparaat.',
    online: { ja: null, t: '' },
    kassa: { v: null, t: '' },
    abonnementNodig: true,
    extra: ['€ 4,37 per maand per betaalautomaat.', 'Tarieven vanaf 1 januari 2027.', 'Opties: retourpinnen € 4,37 per maand, variabele boekingsperiode € 2,95, fooi € 1,95. Chargeback € 25.', 'Creditcards: 1,3% (consument, EER), zakelijke kaarten 2,3%, AMEX vanaf 1,5%.', 'CCV Tap to Pay (Android): € 0,25 per betaling met een Nederlandse betaalpas, € 0 bij 0 transacties.'],
    bronnen: [['CCV: tarieven transactieverwerking', 'https://www.ccv.eu/nl/betaaloplossingen/transactieverwerking/tarieven'], ['CCV: transactieverwerking', 'https://www.ccv.eu/nl/betaaloplossingen/transactieverwerking'], ['CCV: wijzigingen vanaf 1 januari 2027', 'https://www.ccv.eu/nl/service-contact/direct-naar/veelgestelde-vragen/producten-en-diensten/welke-wijzigingen-gelden-er-vanaf-1-januari-2027'], ['CCV: pinautomaat huren', 'https://www.ccv.eu/nl/betaaloplossingen/pinautomaten/pinautomaat-huren'], ['CCV: pinautomaat kopen', 'https://www.ccv.eu/nl/betaaloplossingen/pinautomaten/pinautomaat-kopen'], ['CCV: Clover-actie', 'https://www.ccv.eu/nl/betaaloplossingen/clover-alles-in-een'], ['CCV: Tap to Pay', 'https://www.ccv.eu/nl/betaaloplossingen/apps-diensten/tap-to-pay']],
    checked: '2026-12-31',
  },
  lightspeed: {
    naam: 'Lightspeed', slug: 'lightspeed', soort: 'kassa', url: 'https://www.lightspeedhq.nl/',
    kort: 'Uitgebreid kassasysteem voor winkel of horeca',
    wat: 'Lightspeed is een kassasysteem met vestiging in Amsterdam, met aparte pakketten voor retail en horeca. Betalingen zitten erin, voorraadbeheer en rapporten ook.',
    pakketten: [
      ['Retail Basis', '€ 99 per maand', 'Voor zelfstandige winkeliers; 1 kassa inbegrepen, ingebouwde eCom (Venture)'],
      ['Retail Essentieel', '€ 149 per maand', '1 kassa inbegrepen, ingebouwde eCom (Business)'],
      ['Retail Plus', '€ 229 per maand', 'Pakket op maat met uitgebreide opties voor personalisatie en schaalvergroting'],
      ['Horeca Basic', '€ 89 per maand', '1 licentie, tablet-kassa; extra licentie € 49'],
      ['Horeca Core', '€ 159 per maand', '2 licenties, QR-bestellen, voorraadbeheer'],
      ['Horeca Pro', '€ 249 per maand', '3 licenties, multilocatiebeheer'],
    ],
    // Horeca: "89 € /maand" zonder vermelde betaalbasis (geen maand/jaar-keuze op de pagina). Retail: € 99 per maand op tab 'Jaarlijks', € 129 op 'Maandelijks' (27-10-2026).
    vanaf: 89, prijsBasis: null, peildatum: '2026-10-27', prijsBron: 'https://www.lightspeedhq.nl/kassasysteem/restaurant/prijzen/',
    // Per type zaak rekent de match met het passende pakket (laagste maandprijs, ook bij jaarbetaling). Andere typen: vanaf (€ 89).
    prijsPerType: {
      winkel: { bedrag: 99, valuta: 'EUR', prijsBasis: 'jaarbetaling', pakket: 'Retail Basis', peildatum: '2026-10-27', prijsBron: 'https://www.lightspeedhq.nl/kassasysteem/retail/prijzen/' },
      horeca: { bedrag: 89, valuta: 'EUR', prijsBasis: null, pakket: 'Horeca Basic', peildatum: '2026-10-27', prijsBron: 'https://www.lightspeedhq.nl/kassasysteem/restaurant/prijzen/' },
    },
    vanafTekst: 'vanaf € 89 per maand (horeca, betaalbasis niet vermeld) en € 129 per maand maandelijks of € 99 per maand bij jaarbetaling (retail)',
    hardware: null, hardwareNoot: 'Hardwareprijzen staan niet op de prijspagina. Onbekend.',
    transactie: 'Verwerkingskosten: "standaard" bij Basic, "aangepast" bij Core en Pro. Bedragen staan niet op de prijspagina.',
    online: { ja: true, t: 'Retail-pakketten hebben Lightspeed eCom ingebouwd.' },
    horeca: true, winkel: true,
    extra: ['Lightspeed: "Prijzen kunnen variëren en extra servicekosten kunnen van toepassing zijn, afhankelijk van het soort onderneming en de bedrijfssector."', 'Veel functies voor horeca zijn add-ons met extra kosten.'],
    bronnen: [['Lightspeed: prijzen retail', 'https://www.lightspeedhq.nl/kassasysteem/retail/prijzen/'], ['Lightspeed: prijzen horeca', 'https://www.lightspeedhq.nl/kassasysteem/restaurant/prijzen/']],
    checked: '2026-10-27', updated: '2026-10-28',
  },
  shopify: {
    naam: 'Shopify POS', slug: 'shopify-pos', soort: 'kassa', url: 'https://www.shopify.com/nl/pos',
    kort: 'Kassa voor wie ook een Shopify-webshop heeft',
    wat: 'Shopify POS is de kassa van Shopify: winkel en webshop delen producten, voorraad en klanten. Je hebt een Shopify-abonnement nodig.',
    pakketten: [
      ['Basic', '€ 28 per maand', 'Voor solo-ondernemers, maandelijks abonnement'],
      ['Grow', '€ 78 per maand', 'Voor kleine teams, maandelijks abonnement'],
      ['Advanced', '€ 384 per maand', 'Voor wereldwijd bereik, maandelijks abonnement'],
      ['POS Pro (optie)', '+ € 79 per maand per locatie', 'Per winkel die POS Pro gebruikt; bij jaarbetaling + € 59 per maand'],
    ],
    // Europrijzen van https://www.shopify.com/nl/pos/prijzen, gecontroleerd 27-10-2026: maandelijks € 28, bij jaarbetaling € 21 per maand.
    // De match rekent met de laagste maandprijs die de aanbieder toont, ook als die alleen bij jaarbetaling geldt:
    // Basic € 21 per maand bij jaarbetaling ("Vanaf € 21 EUR/maand jaarlijks in rekening gebracht", tab 'Betaal per jaar', 27-10-2026).
    // Toont Shopify ooit alleen US$, zet dan valuta: 'USD' en koers (ECB-referentiekoers van de peildatum, opnieuw bij elke prijscheck).
    vanaf: 21, prijsBasis: 'jaarbetaling', valuta: 'EUR', peildatum: '2026-10-27', prijsBron: 'https://www.shopify.com/nl/pos/prijzen',
    // Bij budget 'hoog' (compleet systeem) telt POS Pro mee, volgens dezelfde regel: € 59 per maand bij jaarbetaling (tab 'Betaal per jaar', 27-10-2026).
    optieBijHoog: { naam: 'POS Pro', bedrag: 59, valuta: 'EUR', prijsBasis: 'jaarbetaling', peildatum: '2026-10-27', prijsBron: 'https://www.shopify.com/nl/pos/prijzen', reden: 'incl. POS Pro: € 79 per maand, of € 59 per maand bij jaarbetaling' },
    vanafTekst: 'vanaf € 28 per maand (maandelijks) of € 21 per maand bij jaarbetaling',
    hardware: null, hardwareNoot: 'Hardwareprijzen staan niet op de POS-prijspagina. Onbekend.',
    // Winkeltarieven: https://www.shopify.com/nl/prijzen?country=NL, gecontroleerd 9-11-2026.
    // Fysieke betaalpas en creditcard per abonnement (Basic, Grow, Advanced, Plus), letterlijk van die pagina.
    transactie: 'Kaarttarieven in de winkel met Shopify Payments, gecontroleerd 9-11-2026: betaalpas 0,75% + € 0,10 (Basic), 0,6% + € 0,10 (Grow), 0,5% + € 0,10 (Advanced) of 0,35% + € 0,10 (Plus); creditcard 1,9% + € 0,10 (Basic, Grow en Advanced) of 1,7% + € 0,10 (Plus). Met een betaalprovider van derden rekent Shopify 2%, 1% of 0,6% extra.',
    online: { ja: true, t: 'Webshop en kassa in één systeem.' },
    horeca: false, winkel: true,
    extra: ['De Nederlandse POS-prijspagina toont de prijzen in euro. Of btw is inbegrepen, staat er niet bij.', 'POS Pro: + € 79 per maand per locatie, of + € 59 per maand bij jaarbetaling.', 'Shopify bood op 27 oktober 2026 een proefperiode: 3 dagen gratis, daarna 3 maanden € 1 per maand.'],
    bronnen: [['Shopify: POS-prijzen', 'https://www.shopify.com/nl/pos/prijzen'], ['Shopify: prijzen', 'https://www.shopify.com/nl/prijzen'], ['Shopify: POS-betalingen', 'https://www.shopify.com/nl/pos/betalingen'], ['Shopify POS', 'https://www.shopify.com/nl/pos'], ['Shopify Help: landen met Shopify Payments', 'https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries']],
    domeinen: ['help.shopify.com'],
    checked: '2026-10-27', updated: '2026-11-10',
  },
  untill: {
    naam: 'unTill', slug: 'untill', soort: 'kassa', url: 'https://untill.com/',
    kort: 'Horecakassa, van eenvoudig (Air) tot maatwerk (Prime)',
    wat: 'unTill maakt kassasystemen voor horeca. unTill Air is de kassa-app die je zelf instelt; unTill Prime is het volledige systeem op maat, via een unTill-partner.',
    pakketten: [
      ['unTill Air Basis', '€ 19 per maand bij jaarabonnement', 'Maandabonnement € 21,85. Excl. btw, voor 1 apparaat'],
      ['unTill Air Standaard', '€ 29 per maand bij jaarabonnement', 'Maandabonnement € 33,85. Excl. btw, met rekeningen en keukenbonnen printen'],
      ['unTill Air Horeca', '€ 39 per maand bij jaarabonnement', 'Maandabonnement € 44,85. Excl. btw, met tafelplan en gangen'],
      ['unTill Prime', 'offerte op maat', 'Inclusief hardware, installatie, training en service, via een unTill-partner'],
    ],
    // unTill Air Basis: € 19,00 per maand op tab 'Jaarlijks', € 21,85 op tab 'Maandelijks' (untillair.nl/prijzen, 27-10-2026).
    vanaf: 19, prijsBasis: 'jaarbetaling', peildatum: '2026-10-27', prijsBron: 'https://untillair.nl/prijzen/',
    vanafTekst: 'unTill Air vanaf € 21,85 per maand (maandelijks) of € 19 per maand bij jaarbetaling, excl. btw; unTill Prime op offerte',
    hardware: null, hardwareNoot: 'unTill Air werkt op je eigen Apple- of Android-apparaat; de abonnementen zijn exclusief hardware. Bij unTill Prime zit de hardware in de offerte.',
    transactie: 'unTill Payments: betalen per transactie, zonder vast contract. Tarieven staan niet op de site.',
    online: { ja: null, t: '' },
    horeca: true, winkel: false,
    extra: ['€ 19 is de prijs per maand bij een jaarabonnement (met maandfacturering). Een maandabonnement kost € 21,85 per maand. Beide excl. btw.', 'unTill Air kun je 14 dagen gratis proberen, zonder betaalmethode.', 'Een Air-abonnement geldt standaard voor 1 apparaat; extra apparaten kosten een meerprijs.'],
    bronnen: [['unTill Air: prijzen', 'https://untillair.nl/prijzen/'], ['unTill: tarieven', 'https://untill.nl/tarieven/'], ['unTill: Prime en Air', 'https://untill.com/'], ['unTill Air', 'https://untillair.com/'], ['unTill Payments', 'https://untill.com/untill-payments'], ['unTill: partners', 'https://untill.com/resellers/']],
    domeinen: ['untill.nl', 'untillair.nl', 'untillair.com'],
    checked: '2026-10-27', updated: '2026-10-28',
  },
  mplus: {
    naam: 'MplusKASSA', slug: 'mpluskassa', soort: 'kassa', url: 'https://www.mpluskassa.nl/',
    kort: 'Kassasysteem op offerte, met advies van een leverancier',
    wat: 'MplusKASSA is een kassasysteem voor horeca en retail. Je stelt je oplossing samen en krijgt een vrijblijvend prijsoverzicht op maat. De verkoop loopt via gecertificeerde kassadealers.',
    pakketten: [['MplusKASSA', 'op offerte', 'Geen bedragen op de site; je krijgt een vrijblijvend prijsoverzicht op maat']],
    vanaf: null, vanafTekst: 'op offerte (geen prijzen op de site)',
    hardware: null, hardwareNoot: 'Op offerte.',
    transactie: 'Pinkoppelingen met onder meer Pay., CCV en Worldline, en een eigen betaalplatform (MplusKASSA Pay). Tarieven staan niet op de site.',
    online: { ja: true, t: 'Webshopkoppelingen met onder meer WooCommerce en Magento, via partners van MplusKASSA.' },
    horeca: true, winkel: true,
    extra: ['Je betaalt eenmalig voor hardware en software; voor aanvullende service en online diensten kunnen maandelijkse kosten gelden.', 'Prijzen alleen via een prijsoverzicht op maat of een demo.', 'Hulp en installatie via een netwerk van MplusKASSA-leveranciers.'],
    bronnen: [['MplusKASSA: site', 'https://www.mpluskassa.nl/'], ['MplusKASSA: kassa samenstellen', 'https://www.mpluskassa.nl/kassa-samenstellen'], ['MplusKASSA: webshopkoppelingen', 'https://www.mpluskassa.nl/koppelingen/webshop'], ['MplusKASSA: dealers', 'https://www.mpluskassa.nl/dealers']],
    checked: '2026-10-20',
  },
};

export const IDS = Object.keys(AANBIEDERS);
export const PIN_IDS = IDS.filter((id) => AANBIEDERS[id].soort === 'pin');
export const KASSA_IDS = IDS.filter((id) => AANBIEDERS[id].soort === 'kassa');
/** Goedkoopste los te kopen pinapparaat (excl. btw) of null als onbekend. */
export const goedkoopsteHardware = (id) => { const h = AANBIEDERS[id].hardware; return h ? Math.min(...h.map(([, p]) => p)) : null; };
