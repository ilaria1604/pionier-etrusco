// Generates the four accommodation detail pages from one template.
import { writeFileSync, readFileSync } from 'fs';
import { INTRO, ARTICLES, clean } from './regolamento.mjs';
const OUT = process.argv[2];

const ICONS = {
  kitchen: '<path d="M4 11h16v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM2 11h20M9 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
  stove: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="9" r="2.5"/><circle cx="15.5" cy="9" r="2.5"/><circle cx="8.5" cy="16" r="2"/><circle cx="15.5" cy="16" r="2"/>',
  fridge: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 9h12M9 5v2M9 12v4"/>',
  shower: '<path d="M5 21V9a5 5 0 0 1 10 0v1M11 10h8M13 13v1M16 13v1M19 13v1M14 16v1M17 16v1"/>',
  dryer: '<path d="M3 8a5 5 0 0 1 5-5h7l4 2v6l-4 2H8a5 5 0 0 1-5-5zM9 13l-2 8h4l2-8"/><circle cx="8" cy="8" r="2"/>',
  ac: '<path d="M12 2v20M4.9 6l14.2 12M4.9 18L19.1 6M9 3l3 3 3-3M9 21l3-3 3 3"/>',
  heat: '<path d="M6 20c0-3 3-3 3-6s-3-3-3-6M12 20c0-3 3-3 3-6s-3-3-3-6M18 20c0-3 3-3 3-6s-3-3-3-6"/>',
  rack: '<path d="M4 20L9 5M20 20L15 5M6 14h12M7 10h10"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  bed: '<path d="M3 18V7M3 14h18v4M21 18v-5a3 3 0 0 0-3-3h-7v4"/><circle cx="7" cy="11" r="2"/>',
  bunk: '<path d="M5 3v18M19 3v18M5 9h14M5 16h14M8 6h8M8 13h8"/>',
  veranda: '<path d="M2 9l10-5 10 5M4 9v11M20 9v11M4 14h16M2 20h20"/>',
  umbrella: '<path d="M12 3C7 3 3 7 3 11h18c0-4-4-8-9-8zM12 11v10M8 21h8"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
  pool: '<path d="M8 4v12M16 4v12M8 8h8M8 12h8M2 19c2 0 2 1.5 4 1.5S8 19 10 19s2 1.5 4 1.5S16 19 18 19s2 1.5 4 1.5"/>',
  dish: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M8 5.5h2"/><circle cx="12" cy="14.5" r="3"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  camper: '<path d="M3 17V8a2 2 0 0 1 2-2h10l4 5v6M3 17h16M7 10h4"/><circle cx="7" cy="19" r="2"/><circle cx="16" cy="19" r="2"/>',
  star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.3 6L12 16.3 6.6 19.4l1.3-6L3.4 9.3l6-.7z"/>',
  paw: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 3-4 2-2 1-4 0-4-2z"/>',
  floors: '<path d="M8 3v18M16 3v18M8 7h8M8 12h8M8 17h8"/>',
  clean: '<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6zM18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8zM5.5 15l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6L3.3 17.2l1.6-.6z"/>',
  linen: '<path d="M4 7h16v4H4zM4 11h16v6H4zM7 7V5h10v2M4 14h16"/>',
  towel: '<path d="M6 3h12v13H6zM6 7h12M9 16v5h6v-5"/>',
  sofa: '<path d="M4 11V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2M19 18v2"/>',
};
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

const SEASONS = {
  bung: ["dal 17 aprile al 22 maggio<br>dall'11 al 25 settembre", "dal 22 maggio al 19 giugno<br>dal 28 agosto all'11 settembre", "dal 19 giugno al 24 luglio<br>dal 21 al 28 agosto", "dal 24 luglio al 21 agosto"],
  home: ["dal 18 aprile al 23 maggio<br>dal 12 al 26 settembre", "dal 23 maggio al 20 giugno<br>dal 29 agosto al 12 settembre", "dal 20 giugno al 25 luglio<br>dal 22 al 29 agosto", "dal 25 luglio al 22 agosto"],
  glam: ["dal 18 aprile al 23 maggio<br>dal 12 al 26 settembre", "dal 23 maggio al 13 giugno<br>dal 29 agosto al 12 settembre", "dal 13 giugno al 1° agosto<br>dal 22 al 29 agosto", "dal 1° al 22 agosto"],
  day: ["dal 15 aprile al 20 maggio<br>dal 14 al 26 settembre", "dal 21 maggio al 17 giugno<br>dal 1° al 13 settembre", "dal 18 giugno al 23 luglio<br>dal 25 al 31 agosto", "dal 23 luglio al 24 agosto"],
};
const SN = ['Bassissima', 'Bassa', 'Media', 'Alta'];
const table = (first, seasons, rows) => `<table class="ptable">
        <thead><tr><th scope="col">${first}</th>${SEASONS[seasons].map((d, i) => `
          <th scope="col"><i class="sw${i + 1}"></i>${SN[i]}<small>${d}</small></th>`).join('')}</tr></thead>
        <tbody>${rows.map(r => `
          <tr><th scope="row">${r[0]}${r[1] ? `<small>${r[1]}</small>` : ''}</th>${r[2].map((p, i) => `<td data-s="${SN[i]}">${p}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>`;

const INCL_UNIT = ['Ombrellone e 2 lettini allo stabilimento balneare', 'Pulizia iniziale e finale', 'Biancheria da letto, con cambio settimanale su richiesta', 'Acqua, luce e gas', 'Parcheggio di 1 auto', 'Wi-fi', 'Mini Club nel periodo previsto', "Accesso all'area relax"];
const KNOW_UNIT = (day) => ['Check-in dalle 16 alle 20, check-out entro le 10', `La settimana va ${day}`, "Pulizia dell'angolo cottura € 50 all'arrivo", 'Biancheria da bagno su richiesta: 2 asciugamani € 5', "Documenti di tutti gli ospiti e saldo all'arrivo", 'Braccialetti di riconoscimento obbligatori', 'Gli animali non sono ammessi', 'Su richiesta, periodi brevi dal 4 aprile al 14 giugno e dal 1° settembre'];

const UNITS = {
  piazzole: { href: 'piazzole.html', title: 'Piazzole', img: 'assets/foto/piazzole-pineta.jpg', alt: 'Piazzole per camper sotto i pini curvi della pineta', meta: 'Camper · Roulotte · Tende', price: ['€ 9', 'a notte'] },
  bungalow: { href: 'bungalow.html', title: 'Bungalow', img: 'assets/foto/bung-cover-card.jpg', alt: 'Bungalow in legno circondato da siepi e pini', meta: 'Da 20 a 48 mq · fino a 6 posti', price: ['€ 350', 'a settimana'] },
  glamping: { href: 'glamping.html', title: 'Glamping', img: 'assets/foto/glam-esterno.jpg', alt: 'Il glamping a forma di A tra i pini, con la veranda in legno', meta: 'Luxury Lodge 45 mq · 4 posti', price: ['€ 450', 'a settimana'] },
  home: { href: 'home.html', title: 'Mobile home', img: 'assets/foto/home-2.jpg', alt: 'La mobile home con la veranda coperta, nella luce della sera', meta: 'Premium Comfort 34 mq · 4 posti', price: ['€ 600', 'a settimana'] },
};
const card = (u, i) => `<a class="unit rv" style="--i:${i}" href="${u.href}">
        <div class="ph"><img src="${u.img}" alt="${u.alt}" loading="lazy"></div>
        <span class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        <div class="body"><h3>${u.title}</h3><span class="meta">${u.meta}</span>
          <div class="price"><small>da</small><b>${u.price[0]}</b><small>${u.price[1]}</small></div></div>
      </a>`;

const PAGES = [
  {
    file: 'piazzole.html', reels: [['reel-piazzole', 'Le piazzole'], ['reel-piazzole-verde', 'Tra i pini']], key: 'piazzole', pick: 'Piazzola camper',
    title: 'Piazzole e camper stop a Montalto Marina · Camping Pionier Etrusco',
    desc: 'Piazzole ombreggiate per camper, roulotte e tende nella pineta di Montalto Marina, a 100 metri dal mare. Area camper stop pet friendly. Tariffe 2027.',
    heroImg: 'assets/foto/piaz-11.jpg', heroPos: '50% 45%',
    // rev 162: the light opening (proposal B), with a small mosaic of photos on the right, no tags on them;
    // rev 163: one button only, "Vedi dettagli" (line style), down to the kinds of pitch; Richiedi disponibilità stays in the nav and the action bar
    kicker: 'A 100 metri dal mare',
    mosaic: [['piazzole-pineta', '50% 60%'], ['piazzola-tenda', '50% 60%'], ['piazzola-camper', '50% 55%'], ['viale-camper', '50% 60%']],
    h1: 'Piazzole',
    lede: "Piazzole nel cuore della pineta, all'ombra dei pini, per camper, roulotte, tende e tendauto. E un'area camper stop per le soste brevi, dove anche il tuo cane è il benvenuto.",
    facts: ['Camper · Roulotte · Tende', "All'ombra dei pini", '100 metri dal mare', ['da € 9 a notte', '#prezzi']], calc: 'piaz',
    introH: "All'ombra, a 100 metri dal <em>mare</em>.",
    mapLink: 'Guarda la mappa del camping, con tutte le piazzole numerate.',
    intro: ["Le nostre piazzole sono nel cuore della pineta. L'ombra dei pini ripara dal caldo d'estate e ti lascia uno spazio verde dove stare a contatto con la natura.", 'Ci sono zone dedicate a camper, tende e roulotte. Dicci come viaggi e ti suggeriamo noi la zona giusta.'],
    gearH: 'Incluso nel prezzo',
    gear: [['bolt', 'Corrente 3 A'], ['shower', 'Docce calde'], ['parking', 'Parcheggio di 1 auto'], ['wifi', 'Wi-fi gratuito'], ['camper', 'Camper service'], ['star', 'Animazione mini club nel periodo in cui è prevista'], ['pool', 'Area relax e piscina']],
    typesLabel: 'Quale scegliere', typesH: 'Con la tua <em>attrezzatura</em>, o solo di passaggio.',
    mapFocus: 'camp', mapH: 'Ogni <em>piazzola</em>, ogni servizio.',
    types: [
      { id: 'piazzola', cover: 'piazzola-camper.jpg', photos: [['piazzola-camper.jpg', 'Camper con veranda e tenda su una piazzola ombreggiata'], ['piazzole-pineta.jpg', 'Piazzole per camper sotto i pini curvi'], ['piaz-9.jpg', 'Un viale del campeggio con le roulotte e i teli ombreggianti'], ['piaz-tenda.jpg', 'Una tenda su una piazzola tra i pini, accanto a un bungalow'], ['piaz-tetto.jpg', 'Un\'auto con la tenda sul tetto sotto un telo ombreggiante'], ['piaz-1.jpg', 'Piazzole tra i pini e le piante mediterranee']], h: 'Piazzola', cap: 'Camper, roulotte, tendauto o tenda', p: "All'ombra dei pini, nel cuore della pineta, a 100 metri dal mare. Ci sono zone dedicate a camper, roulotte e tende: dicci come viaggi e ti suggeriamo la zona giusta.", from: ['€ 9', 'a notte, più le persone'], pick: 'Piazzola camper', calc: 'piaz' },
      { id: 'camper-stop', cover: 'camper-stop-pineta.jpg', photos: [['camper-stop-pineta.jpg', 'Un camper sotto i pini, con il tendalino aperto, il tavolo e una bicicletta'], ['cani-spiaggia.jpg', 'Un cagnolino seduto sulla sabbia della spiaggia, nella luce del tramonto']], h: 'Area camper stop', cap: 'Soste brevi, anche con il cane', p: "Con tutti i comfort del campeggio: corrente, docce calde, servizi, carico e scarico al camper service interno. Cani di piccola e media taglia ammessi, sempre al guinzaglio: possono venire al ristorante, in pizzeria e al bar; restano esclusi la piscina, il parco giochi e l'area camping.", fromText: 'Tariffe al telefono', tel: true, pick: 'Area camper stop con cane' },
    ],
    photosH: 'Le piazzole, sotto i <em>pini</em>.',
    gallery: [['piaz-9.jpg', 'Un viale del campeggio con le roulotte e i teli ombreggianti'], ['piazzole-pineta.jpg', 'Piazzole per camper sotto i pini curvi'], ['piaz-tenda.jpg', 'Una tenda su una piazzola tra i pini, accanto a un bungalow'], ['piaz-tetto.jpg', 'Un\'auto con la tenda sul tetto sotto un telo ombreggiante'], ['piazzola-camper.jpg', 'Camper con veranda e tenda su una piazzola ombreggiata'], ['piaz-1.jpg', 'Piazzole tra i pini e le piante mediterranee'], ['bagni-1.jpg', 'Il blocco bagni e docce tra i pini'], ['bagni-docce.jpg', 'Le cabine doccia sotto la tettoia'], ['bagni-fiori.jpg', 'Fiori davanti ai servizi']],
    pricesH: 'Piazzole, al <em>giorno</em>',
    prices: table('Voce', 'day', [['Piazzola', 'roulotte, camper, tendauto o tenda', ['€ 9', '€ 11', '€ 14', '€ 20']], ['Persona', '', ['€ 10', '€ 11', '€ 14', '€ 16']], ['Bambini', 'da 3 a 8 anni non compiuti', ['gratis', '€ 4', '€ 6', '€ 8']], ['Seconda auto', '', ['€ 4', '€ 5', '€ 5', '€ 6']], ['Ospite', 'a persona, al giorno', ['€ 10', '€ 12', '€ 15', '€ 16']]]),
    incl: ['Corrente 3 A', 'Parcheggio di 1 auto', 'Docce calde', 'Animazione nel periodo previsto', 'Wi-fi', 'Camper service', "Accesso all'area relax"],
    know: ['In alta stagione il minimo è di 7 notti', 'Partenza entro le 12', 'Per ogni piazzola si conteggia un minimo di 2 persone', "All'arrivo servono i documenti di tutto l'equipaggio", 'Braccialetti di riconoscimento obbligatori', 'Una sola attrezzatura per il pernottamento per piazzola', "Nell'area camping i cani non sono ammessi", 'Abbonamenti mensili e stagionali: vedi le tariffe'],
    ctaH: 'Ti teniamo la piazzola <em>giusta</em>.',
  },
  {
    file: 'bungalow.html', reels: [['reel-pineta', 'Bungalow e glamping nella pineta']], key: 'bungalow', pick: 'Bungalow trilocale 28 mq',
    title: 'Bungalow in legno a Montalto Marina · Camping Pionier Etrusco',
    desc: 'Bungalow in legno nella pineta di Montalto Marina: monolocale 20 mq, trilocale 28 mq e trilocale superior 48 mq, fino a 6 persone. Planimetrie e tariffe 2027.',
    heroImg: 'assets/foto/bung-cover.jpg', heroPos: '50% 50%',
    // rev 168: light opening with the title and lede on top and the three type cards straight under them
    typesTop: true, kicker: 'Da 20 a 48 mq · fino a 6 posti',
    h1: 'Bungalow',
    lede: 'Bungalow in legno immersi nella pineta secolare, fino a 6 persone, con tutti i comfort: cucina, bagno con doccia, veranda e aria condizionata.',
    facts: [['Da 20 a 48 mq', '#tipologie'], ['Fino a 6 posti', '#tipologie'], ['Da sabato a sabato', '#prezzi'], ['da € 350 a settimana', '#prezzi']], calc: 'mono,tri,sup5,sup6',
    typesLabel: 'Quale scegliere', typesH: 'Tre misure, da 2 a 6 <em>persone</em>.',
    mapFocus: 'B', mapH: 'Dove sono i <em>bungalow</em>.',
    introH: 'Camping sotto i pini, in un bungalow di <em>legno</em>.',
    intro: ['Ogni bungalow ha la sua veranda, dove fare colazione all\'ombra e cenare al fresco.', 'È composto da: camera matrimoniale, cucina attrezzata, bagno con doccia e aria condizionata per le giornate più calde. I trilocali hanno anche una seconda camera: con letto a castello nel Trilocale 28 mq, con letti singoli nel Superior 48 mq.'],
    gearH: 'Dotazioni e servizi',
    gear: [['bed', 'Camera matrimoniale'], ['bunk', 'Letto a castello (Trilocale 28 mq)'], ['bed', 'Letti singoli (Superior 48 mq)'], ['kitchen', 'Cucina attrezzata'], ['fridge', 'Frigorifero con freezer'], ['shower', 'Bagno con doccia'], ['dryer', 'Asciugacapelli'], ['ac', 'Aria condizionata'], ['heat', 'Riscaldamento'], ['tv', 'TV'], ['rack', 'Stendibiancheria'], ['veranda', 'Veranda attrezzata'], ['umbrella', 'Ombrellone e 2 lettini in spiaggia'], ['clean', 'Pulizia iniziale e finale'], ['linen', 'Biancheria da letto (lenzuola)'], ['towel', 'Biancheria da bagno su richiesta'], ['parking', 'Parcheggio di 1 auto'], ['wifi', 'Wi-fi']],
    types: [
      { id: 'monolocale', cover: 'mono-veranda.jpg', photos: [['mono-passerella.jpg', 'Monolocale: il vialetto nel verde che porta ai bungalow piccoli'], ['mono-camera.jpg', 'Monolocale: la camera matrimoniale'], ['mono-cucina.jpg', 'Monolocale: angolo cottura e tavolo'], ['mono-veranda.jpg', 'Monolocale: la veranda con i fiori'], ['mono-bagno.jpg', 'Monolocale: il bagno'], ['mono-doccia.jpg', 'Monolocale: lavabo e cabina doccia']], h: 'Monolocale 20 mq', cap: 'Fino a 2 persone + lettino da campeggio su prenotazione', p: 'Un\'ampia camera matrimoniale con guardaroba, tavolo, aria condizionata e TV. Bagno con cabina doccia e asciugacapelli, angolo cottura con piano a gas e veranda.', plans: [['monolocale.jpg', 'Planimetria (due monolocali affiancati)']], from: ['€ 350', 'a settimana, in bassissima stagione'], pick: 'Bungalow monolocale 20 mq', calc: 'mono' },
      { id: 'trilocale', cover: 'tri-esterno.jpg', photos: [['tri-esterno.jpg', 'Trilocale 28 mq: il bungalow tra le siepi'], ['tri-ingresso.jpg', 'Trilocale 28 mq: l\'ingresso con i gradini'], ['tri-104.jpg', 'Trilocale 28 mq: il bungalow con la tenda da sole'], ['tri-cucina.jpg', 'Trilocale 28 mq: la cucina'], ['tri-camera.jpg', 'Trilocale 28 mq: la camera matrimoniale'], ['tri-castello.jpg', 'Trilocale 28 mq: la camera con letto a castello'], ['tri-bagno.jpg', 'Trilocale 28 mq: il bagno con doccia'], ['tri-veranda.jpg', 'Trilocale 28 mq: la veranda'], ['tri-veranda-2.jpg', 'Trilocale 28 mq: la veranda da un\'altra prospettiva']], h: 'Trilocale 28 mq', cap: 'Fino a 3 o 4 persone', p: 'Camera matrimoniale, camera con letto a castello, soggiorno con TV, bagno con cabina doccia, angolo cottura con piano a gas e veranda.', plans: [['trilocale-a.jpg', 'Planimetria tipo A'], ['trilocale-b.jpg', 'Planimetria tipo B']], from: ['€ 450', 'a settimana, in bassissima stagione'], pick: 'Bungalow trilocale 28 mq', calc: 'tri' },
      { id: 'superior', cover: 'sup-esterno.jpg', photos: [['sup-pineta.jpg', 'Trilocale Superior: il bungalow sul prato, sotto i pini'], ['sup-esterno.jpg', 'Trilocale Superior: il bungalow con la veranda'], ['sup-soggiorno.jpg', 'Trilocale Superior: il soggiorno'], ['sup-soggiorno-2.jpg', 'Trilocale Superior: il soggiorno con il tavolo'], ['sup-cucina.jpg', 'Trilocale Superior: la cucina con piano a induzione'], ['sup-camera.jpg', 'Trilocale Superior: la camera matrimoniale'], ['sup-cameretta.jpg', 'Trilocale Superior: la seconda camera, con due letti'], ['sup-bagno.jpg', 'Trilocale Superior: il bagno'], ['sup-veranda.jpg', 'Trilocale Superior: la veranda']], h: 'Trilocale Superior 48 mq', cap: 'Fino a 6 persone', p: 'Un\'ampia camera matrimoniale con guardaroba, una camera con letti singoli e un soggiorno grande con divano letto da 2 posti, TV e tavolo. Bagno con cabina doccia e asciugacapelli, cucina con piano a induzione e veranda.', plans: [['trilocale-superior.jpg', 'Planimetria']], from: ['€ 500', 'a settimana per 4 o 5 posti, € 560 per 6 posti'], pick: 'Bungalow trilocale superior 48 mq', calc: 'sup5' },
    ],
    photosH: 'I bungalow, dentro e <em>fuori</em>.',
    gallery: [['sup-pineta.jpg', 'Un bungalow sul prato, sotto i pini'], ['bung-pino.jpg', 'La veranda di un bungalow accanto al tronco di un pino'], ['tri-esterno.jpg', 'Un bungalow tra le siepi'], ['mono-veranda.jpg', 'La veranda con i fiori'], ['bung-matrimoniale.jpg', 'Camera matrimoniale con armadio'], ['bung-castello.jpg', 'Camera con letto a castello'], ['sup-soggiorno.jpg', 'Il soggiorno del Superior'], ['bung-cucina-bianca.jpg', 'Angolo cottura con piano a gas'], ['tri-veranda.jpg', 'Una veranda attrezzata']],
    pricesH: 'Bungalow, a <em>settimana</em>',
    prices: table('Tipologia', 'bung', [['Monolocale 20 mq', '2 posti', ['€ 350', '€ 500', '€ 750', '€ 900']], ['Trilocale 28 mq', '3 o 4 posti', ['€ 450', '€ 650', '€ 1.000', '€ 1.250']], ['Trilocale Superior 48 mq', '4 o 5 posti', ['€ 500', '€ 700', '€ 1.150', '€ 1.400']], ['Trilocale Superior 48 mq', '6 posti', ['€ 560', '€ 750', '€ 1.200', '€ 1.500']], ['Ospite', 'a persona, al giorno', ['€ 10', '€ 12', '€ 15', '€ 16']]]),
    incl: INCL_UNIT, know: KNOW_UNIT('da sabato a sabato'),
    ctaH: 'Ti piace? Chiedici se è <em>libero</em>.',
  },
  {
    file: 'glamping.html', reels: [['reel-glamping', 'Il glamping'], ['reel-glamping-verde', 'Il verde intorno'], ['reel-glamping-amaca', "Dall'amaca al glamping"]], key: 'glamping', pick: 'Glamping Luxury Lodge',
    title: 'Glamping Luxury Lodge a Montalto Marina · Camping Pionier Etrusco',
    desc: 'Glamping Luxury Lodge 45 mq a forma di A, su due piani, per 4 persone, con bagno privato e cucina, nella pineta di Montalto Marina. Tariffe 2027.',
    heroImg: 'assets/foto/glam-cover.jpg', heroPos: '50% 56%',
    // rev 169: same opening as the bungalow page (rev 168), the card straight under the title
    typesTop: true, kicker: 'Luxury Lodge 45 mq · 4 posti',
    h1: 'Glamping',
    lede: 'La Glamping Luxury Lodge è una tenda a forma di A su due piani, con tutti i comfort: cucina, bagno privato e due camere.',
    facts: [['Luxury Lodge 45 mq', '#tipologie'], '4 posti', 'Su due piani', ['Da domenica a domenica', '#prezzi'], ['da € 450 a settimana', '#prezzi']], calc: 'glam',
    photosH: 'Il glamping, dentro e <em>fuori</em>.',
    typesLabel: 'La sistemazione', typesH: 'Una tenda su <em>due piani</em>, per 4 persone.',
    mapFocus: 'GL', mapH: 'Dove si trova il <em>glamping</em>.',
    introH: 'Dormire in <em>tenda</em>, con il bagno in camera.',
    intro: ['Un incontro tra glamour e camping: vicino alla natura, senza rinunciare ai comfort. Dentro trovi due camere da letto, il bagno privato con doccia, la cucina attrezzata e una grande area lounge che continua all\'aperto.', 'La sera, tra i pini, si accendono le lucine.'],
    gearH: 'Dotazioni e servizi',
    gear: [['floors', 'Su due piani'], ['bed', '2 camere da letto'], ['shower', 'Bagno privato con doccia'], ['kitchen', 'Cucina attrezzata'], ['stove', 'Piano cottura a induzione'], ['fridge', 'Frigorifero con freezer'], ['ac', 'Aria condizionata'], ['heat', 'Riscaldamento'], ['tv', 'TV'], ['dryer', 'Asciugacapelli'], ['veranda', 'Veranda attrezzata'], ['umbrella', 'Ombrellone e 2 lettini in spiaggia'], ['clean', 'Pulizia iniziale e finale'], ['linen', 'Biancheria da letto (lenzuola)'], ['towel', 'Biancheria da bagno su richiesta'], ['parking', 'Parcheggio di 1 auto'], ['wifi', 'Wi-fi']],
    types: [
      { id: 'lodge', calc: 'glam', cover: 'glam-esterno.jpg', photos: [['glam-esterno.jpg', 'Il glamping a forma di A tra i pini, con la veranda in legno'], ['glam-interno-surf.jpg', "L'ingresso sotto la tela, con la cucina in fondo"], ['glam-cover.jpg', 'Il glamping tra i pini, in fondo al prato'], ['glam-fiori.jpg', 'Il glamping di giorno, con una bici e i fiori nel cestino'], ['glamping-interno-1.jpg', "L'interno, con la cucina e la scala per il piano di sopra"], ['glamping-interno-3.jpg', 'Il divano della zona lounge'], ['glam-notte.jpg', 'Il glamping di sera, con le lucine accese tra i pini']], h: 'Glamping Luxury Lodge 45 mq', cap: 'Fino a 4 persone', p: 'Alloggio in tenda su due piani, con due camere, bagno privato, cucina e un\'ampia area lounge che si estende all\'esterno.', plans: [['glamping.jpg', 'Planimetria e sezione']], from: ['€ 450', 'a settimana, in bassissima stagione'], pick: 'Glamping Luxury Lodge' },
    ],
    // 7 photos and 3 videos: the first photo large, the videos at 2, 6 and 7 fill a 4-column grid with no holes
    gallery: [['glam-esterno.jpg', 'Il glamping a forma di A tra i pini, con la veranda in legno'], ['glam-fiori.jpg', 'Il glamping di giorno, con una bici e i fiori nel cestino'], ['glamping-interno-1.jpg', "L'interno, con la cucina e la scala per il piano di sopra"], ['glam-interno-surf.jpg', "L'ingresso sotto la tela, con la cucina in fondo"], ['glamping-interno-3.jpg', 'Il divano della zona lounge'], ['glam-notte.jpg', 'Il glamping di sera, con le lucine accese tra i pini'], ['glam-cover.jpg', 'Il glamping tra i pini, in fondo al prato']], reelSlots: [2, 6, 7],
    pricesH: 'Glamping, a <em>settimana</em>',
    prices: table('Tipologia', 'glam', [['Glamping Luxury Lodge 45 mq', '4 posti', ['€ 450', '€ 650', '€ 1.000', '€ 1.250']], ['Ospite', 'a persona, al giorno', ['€ 10', '€ 12', '€ 15', '€ 16']]]),
    incl: INCL_UNIT, know: KNOW_UNIT('da domenica a domenica'),
    ctaH: 'Ti piace? Chiedici se è <em>libera</em>.',
  },
  {
    file: 'home.html', key: 'home', pick: 'Mobile home Premium Comfort',
    title: 'Mobile home a Montalto Marina · Camping Pionier Etrusco',
    desc: 'Mobile home Premium Comfort 34 mq per 4 persone, con due camere, due bagni, lavastoviglie e veranda sulla pineta di Montalto Marina. Tariffe 2027.',
    heroImg: 'assets/foto/home-2.jpg', heroPos: '50% 55%',
    // rev 169: same opening as the bungalow page (rev 168), the card straight under the title
    typesTop: true, kicker: 'Premium Comfort 34 mq · 4 posti',
    h1: 'Mobile home',
    lede: 'Le nuovissime mobile home Premium Comfort: 34 mq con due camere, due bagni e una veranda arredata affacciata sulla pineta.',
    facts: [['Premium Comfort 34 mq', '#tipologie'], '4 posti', '2 bagni', ['Da domenica a domenica', '#prezzi'], ['da € 600 a settimana', '#prezzi']], calc: 'home',
    photosH: 'La mobile home, dentro e <em>fuori</em>.',
    typesLabel: 'La sistemazione', typesH: 'Due camere e <em>due bagni</em>, per 4 persone.',
    mapFocus: 'H', mapH: 'Dove sono le <em>mobile home</em>.',
    introH: 'Due camere, due bagni, tutto <em>nuovo</em>.',
    intro: ['Le mobile home sono la scelta giusta per chi cerca relax e comodità. La cucina ha lavastoviglie e piano a induzione, i bagni sono due, con cabina doccia e asciugacapelli, e uno ha anche il bidet.', 'Una camera matrimoniale, una con due letti singoli, il soggiorno con TV e una grande veranda arredata per godersi il fresco della pineta.'],
    gearH: 'Dotazioni e servizi',
    gear: [['bed', '2 camere da letto'], ['shower', '2 bagni con doccia'], ['kitchen', 'Cucina attrezzata'], ['dish', 'Lavastoviglie'], ['stove', 'Piano cottura a induzione'], ['fridge', 'Frigorifero con freezer'], ['ac', 'Aria condizionata'], ['heat', 'Riscaldamento'], ['tv', 'TV'], ['dryer', 'Asciugacapelli'], ['veranda', 'Veranda arredata'], ['umbrella', 'Ombrellone e 2 lettini in spiaggia'], ['clean', 'Pulizia iniziale e finale'], ['linen', 'Biancheria da letto (lenzuola)'], ['towel', 'Biancheria da bagno su richiesta'], ['parking', 'Parcheggio di 1 auto'], ['wifi', 'Wi-fi']],
    types: [
      { id: 'premium', calc: 'home', cover: 'home-3.jpg', photos: [['home-2.jpg', 'La mobile home con la veranda coperta, nella luce della sera'], ['home-3.jpg', 'La mobile home tra le siepi e gli alberi'], ['home-soggiorno.jpg', 'Il soggiorno con divano giallo e tavolo'], ['home-cucina.jpg', 'La cucina attrezzata'], ['home-matrimoniale.jpg', 'La camera matrimoniale'], ['home-letti-singoli.jpg', 'La camera con due letti singoli'], ['home-bagno.jpg', 'Uno dei due bagni'], ['home-veranda.jpg', 'La veranda arredata con tavolo in legno']], h: 'Mobile home Premium Comfort 34 mq', cap: 'Fino a 4 persone', p: 'Cucina attrezzata con lavastoviglie e piano a induzione, 2 bagni, 1 camera matrimoniale e 1 con due letti singoli, soggiorno con TV e ampia veranda arredata.', plans: [['home.jpg', 'Planimetria con veranda']], from: ['€ 600', 'a settimana, in bassissima stagione'], pick: 'Mobile home Premium Comfort' },
    ],
    gallery: [['home-3.jpg', 'La mobile home tra le siepi e gli alberi'], ['home-soggiorno.jpg', 'Il soggiorno con divano giallo e tavolo'], ['home-cucina.jpg', 'La cucina attrezzata'], ['home-matrimoniale.jpg', 'La camera matrimoniale'], ['home-letti-singoli.jpg', 'La camera con due letti singoli'], ['home-bagno.jpg', 'Uno dei due bagni'], ['home-veranda.jpg', 'La veranda arredata con tavolo in legno']],
    pricesH: 'Mobile home, a <em>settimana</em>',
    prices: table('Tipologia', 'home', [['Mobile home Premium Comfort 34 mq', '4 posti', ['€ 600', '€ 800', '€ 1.150', '€ 1.450']], ['Ospite', 'a persona, al giorno', ['€ 10', '€ 12', '€ 15', '€ 16']]]),
    incl: INCL_UNIT, know: KNOW_UNIT('da domenica a domenica'),
    ctaH: 'Ti piace? Chiedici se è <em>libera</em>.',
  },
];

// the interactive map of the home page (written there by tools/gen-mappa.mjs), on every detail page, opening on what the page is about (rev 153)
const MAP = (() => {
  const s = readFileSync(`${OUT}/index.html`, 'utf8'), A = '<!-- mappa:start -->', Z = '<!-- mappa:end -->';
  return s.slice(s.indexOf(A) + A.length, s.indexOf(Z)).trim();
})();
const mapFor = P => MAP
  .replace('<section class="cmap-sec" id="mappa"', `<section class="cmap-sec" id="mappa" data-focus="${P.mapFocus}"`)
  .replace(/(<h2 class="h2 rv" id="mappa-t" style="--i:1">)[\s\S]*?(<\/h2>)/, (m, x, y) => x + P.mapH + y);

const NAV = cur => `<header class="nav" id="nav">
  <a class="brand" href="index.html" aria-label="Camping Pionier Etrusco, pagina principale"><span class="mark" aria-hidden="true"></span><span class="name">Pionier Etrusco</span></a>
  <nav aria-label="Principale">
    <ul class="links">
      <li><a href="strutture.html">Strutture</a></li>
      <li><a href="piazzole.html">Piazzole</a></li>
      <li><a href="index.html#mappa">Mappa</a></li>
      <li><a href="index.html#tariffe">Tariffe</a></li>
      <li><a href="index.html#servizi">Servizi</a></li>
      <li><a href="index.html#mare">Spiagge</a></li>
      <li><a href="index.html#dintorni">Escursioni</a></li>
      <li><a href="index.html#camping">Chi siamo</a></li>
      <li><a href="index.html#richiesta">Contatti</a></li>
    </ul>
  </nav>
  <a class="lang-link" href="en/${cur}.html" hreflang="en" lang="en" aria-label="English version">EN</a>
  <a class="btn btn-sm" href="index.html#form">Richiedi disponibilità</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span class="burger" aria-hidden="true"></span></button>
</header>
<div class="menu" id="menu">
  <ul>
    <li><a href="strutture.html">Strutture</a></li>
    <li><a href="piazzole.html">Piazzole</a></li>
    <li><a href="index.html#mappa">Mappa</a></li>
    <li><a href="index.html#tariffe">Tariffe</a></li>
    <li><a href="index.html#servizi">Servizi</a></li>
    <li><a href="index.html#mare">Spiagge</a></li>
    <li><a href="index.html#dintorni">Escursioni</a></li>
    <li><a href="index.html#camping">Chi siamo</a></li>
    <li><a href="index.html#richiesta">Contatti</a></li>
    <li><a href="en/${cur}.html" hreflang="en" lang="en">English</a></li>
  </ul>
  <div class="menu-ask"><a class="btn" href="index.html#form">Richiedi disponibilità</a></div>
</div>`;

const FOOT = `<footer class="foot">
  <div class="wrap foot-grid">
    <div class="logo" role="img" aria-label="Camping Pionier Etrusco"></div>
    <address>
      <strong style="color:var(--canvas);font-family:var(--f-display);font-weight:700;font-size:20px">Camping Pionier Etrusco</strong><br>
      <a href="https://www.google.com/maps/search/?api=1&amp;query=Camping%20Pionier%20Etrusco%2C%20Via%20Vulsinia%202%2C%2001014%20Marina%20di%20Montalto%20di%20Castro" target="_blank" rel="noopener">Via Vulsinia 2, 01014 Marina di Montalto di Castro</a><br>
      <a href="tel:+390766802807">0766 802807</a> · <a href="tel:+393293671083">329 3671083</a><br>
      <a href="mailto:info@pionieretrusco.com">info@pionieretrusco.com</a><br>
      Aperto dal 15 aprile al 26 settembre 2027
    </address>
    <div><h4>Sistemazioni</h4><ul><li><a href="piazzole.html">Piazzole e camper stop</a></li><li><a href="strutture.html">Strutture</a><ul><li><a href="bungalow.html">Bungalow</a></li><li><a href="glamping.html">Glamping</a></li><li><a href="home.html">Mobile home</a></li></ul></li></ul></div>
    <div><h4>Info</h4><ul><li><a href="index.html#tariffe">Tariffe 2027</a></li><li><a href="assets/tariffe-2027.pdf" download>Listino 2027 in PDF</a></li><li><a href="index.html#servizi">Servizi</a></li><li><a href="index.html#richiesta">Contatti</a></li></ul></div>
    <div class="fine">
      <span class="firma"><span>© Camping Pionier Etrusco · P. IVA 01513620565 · REA 90814 · Capitale sociale € 25.822,84</span><span class="by">Powered by ladylana &amp; seralfa</span></span>
      <span class="legal"><a href="regolamento.html">Regolamento</a><a href="privacy.html">Privacy e cookie</a><button class="cookie-link" type="button" data-cookie-prefs hidden>Preferenze cookie</button></span>
    </div>
  </div>
</footer>`;

const att = v => JSON.stringify(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const SVG = {
  cam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  plan: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v16H3zM3 12h8M11 4v16M15 12h6M15 12v8"/></svg>',
  calc: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h0M14 11h2M8 15h2M14 15h2M8 18h2M14 18h2"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
};
const reelTile = r => `
      <figure class="reel g-reel m-reel" tabindex="0" role="button" aria-label="Video: ${r[1]}. Tocca per ingrandire">
        <video muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" data-src="assets/video/${r[0]}.mp4" data-poster="assets/video/${r[0]}.jpg"></video>
        <div class="reel-bar" aria-hidden="true"><i></i></div>
        <div class="who" aria-hidden="true"><span></span>Pionier Etrusco</div>
        <div class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg></div>
        <figcaption class="cap"><b>${r[1]}</b></figcaption>
      </figure>`;

for (const P of PAGES) {
  const ask = (pick) => `index.html?sist=${encodeURIComponent(pick)}#form`;
  const single = P.types && P.types.length === 1 ? P.types[0] : null;
  // "del Bungalow…", but "della mobile home…" (rev 135)
  const ofUnit = h => /^Mobile home /.test(h) ? 'della m' + h.slice(1) : /^Piazzola/.test(h) ? 'della p' + h.slice(1) : /^Area /.test(h) ? "dell'a" + h.slice(1) : 'del ' + h;
  const plansOf = t => t.plans.map(pl => [`assets/planimetrie/${pl[0]}`, `${pl[1]} ${ofUnit(t.h)}`]);

  // 1. the photos: one mosaic, the first picture large, videos in between
  const mosaic = (() => {
    const tiles = P.gallery.map(g => `
      <button type="button" class="m-ph" aria-label="Ingrandisci: ${g[1]}"><img src="assets/foto/${g[0]}" alt="${g[1]}" loading="lazy"></button>`);
    const slots = P.reelSlots || [2, 6];
    (P.reels || []).forEach((r, i) => tiles.splice(Math.min(slots[i] ?? tiles.length, tiles.length), 0, reelTile(r)));
    return tiles.join('');
  })();
  const photos = `
<section class="detail d-photos" id="foto" aria-labelledby="foto-t">
  <div class="wrap">
    <div data-reveal><p class="label rv" style="--i:0">Le foto</p><h2 class="h2 rv" id="foto-t" style="--i:1">${P.photosH}</h2></div>
    <div class="gallery mosaic">${mosaic}
    </div>
  </div>
</section>`;

  // 2. which one (only when there is a real choice)
  const choose = P.types ? `
${P.typesTop ? `<section class="detail d-choose ch-top" id="tipologie" aria-label="${P.typesLabel}">
  <div class="wrap">` : `<section class="detail d-choose" id="tipologie" aria-labelledby="tip-t">
  <div class="wrap">
    <div data-reveal><p class="label rv" style="--i:0">${P.typesLabel}</p><h2 class="h2 rv" id="tip-t" style="--i:1">${P.typesH}</h2></div>`}
    <div class="choose${single ? ' single' : P.types.length === 2 ? ' two' : ''}">${P.types.map(t => {
      const ph = t.photos.map(x => [`assets/foto/${x[0]}`, x[1]]);
      const start = Math.max(0, t.photos.findIndex(x => x[0] === t.cover));
      return `
      <article class="ch-card" id="${t.id}">
        <button type="button" class="ch-ph" data-photos="${att(ph)}" data-start="${start}" aria-label="Guarda le ${ph.length} foto ${ofUnit(t.h)}"><img src="assets/foto/${t.cover}" alt="" loading="lazy"><span class="b-count">${SVG.cam}${ph.length} foto</span></button>
        <div class="ch-body">
          <h3>${t.h}</h3>
          <p class="cap">${t.cap}</p>
          <p class="ch-desc">${t.p}</p>
          <p class="ch-price">${t.from ? `<small>da</small><b>${t.from[0]}</b><span>${t.from[1]}</span>` : `<span>${t.fromText}</span>`}</p>
          <div class="ch-links">
            ${t.plans ? `<button type="button" class="ch-link" data-photos="${att(plansOf(t))}">${SVG.plan}Guarda la planimetria</button>` : `<a class="ch-link" href="#mappa">${SVG.pin}Guarda sulla mappa</a>`}
            ${t.calc ? `<a class="ch-link" href="#calcola" data-calc-pick="${t.calc}">${SVG.calc}Calcola il prezzo</a>` : `<a class="ch-link" href="tel:+390766802807">${SVG.phone}Chiama per le tariffe</a>`}
          </div>
        </div>
      </article>`;
    }).join('')}
    </div>
  </div>
</section>` : '';

  // 3. what you find inside: the description, the equipment and what the price includes
  const inside = `
<section class="detail d-inside" id="dentro" aria-labelledby="intro-t">
  <div class="wrap two">
    <div data-reveal>
      <p class="label rv" style="--i:0">${P.types ? 'Cosa è incluso' : 'Cosa trovi'}</p>
      <h2 class="h2 rv" id="intro-t" style="--i:1">${P.introH}</h2>
      ${P.intro.map((t, i) => `<p class="lede rv" style="--i:${i + 2}">${t}</p>`).join('\n      ')}
      ${P.mapLink ? `<p class="lede rv"><a class="tlink" href="#mappa">${P.mapLink}</a></p>` : ''}
    </div>
    <div data-reveal>
      <p class="label rv" style="--i:0">${P.gearH}</p>
      <ul class="gear">${P.gear.map((g, i) => `<li class="rv" style="--i:${Math.min(i, 8)}">${ic(g[0])}${g[1]}</li>`).join('')}</ul>
    </div>
  </div>
</section>`;

  const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${P.title}</title>
<meta name="description" content="${P.desc}">
<meta name="theme-color" content="#17211D">
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/favicon.png">
<meta property="og:type" content="website">
<meta property="og:locale" content="it_IT">
<meta property="og:title" content="${P.title}">
<meta property="og:description" content="${P.desc}">
<!-- DEPLOY STEP: sostituire https://example.com con l'indirizzo reale del sito prima di pubblicare -->
<meta property="og:url" content="https://example.com/${P.file}">
<meta property="og:image" content="https://example.com/${P.heroImg}">
<link rel="canonical" href="https://example.com/${P.file}">
<link rel="alternate" hreflang="it" href="https://example.com/${P.file}">
<link rel="alternate" hreflang="en" href="https://example.com/en/${P.file}">
<link rel="alternate" hreflang="x-default" href="https://example.com/${P.file}">
<link rel="stylesheet" href="assets/site.css">
<link rel="stylesheet" href="assets/mappa.css">
</head>
<body class="detail-page">
<a class="skip" href="#main">Vai al contenuto</a>
<div class="env" aria-hidden="true"></div>

${NAV(P.key)}

<main id="main" tabindex="-1">

${P.mosaic ? `<section class="page-hero ph-light" aria-labelledby="page-t">
  <div class="wrap">
    <nav class="crumbs" aria-label="Percorso"><ol><li><a href="index.html">Home</a></li><li><a href="index.html#sistemazioni">Sistemazioni</a></li><li aria-current="page">${P.h1}</li></ol></nav>
    <div class="ph-grid">
    <div class="ph-words">
      <p class="label">${P.kicker}</p>
      <h1 id="page-t">${P.h1}</h1>
      <p class="lede">${P.lede}</p>
      <div class="cta-row"><a class="btn line" href="#tipologie">Vedi dettagli</a></div>
    </div>
    <div class="ph-mosaic m4" aria-hidden="true">${P.mosaic.map(([f, pos]) => `<span><img src="assets/foto/${f}.jpg" alt="" style="object-position:${pos}"></span>`).join('')}</div>
    </div>
  </div>
</section>` : P.typesTop ? `<section class="page-hero ph-light ph-top" aria-labelledby="page-t">
  <div class="wrap">
    <nav class="crumbs" aria-label="Percorso"><ol><li><a href="index.html">Home</a></li><li><a href="index.html#sistemazioni">Sistemazioni</a></li><li><a href="strutture.html">Strutture</a></li><li aria-current="page">${P.h1}</li></ol></nav>
    <div class="ph-head">
      <div><p class="label">${P.kicker}</p><h1 id="page-t">${P.h1}</h1></div>
      <p class="lede">${P.lede}</p>
    </div>
  </div>
</section>` : `<section class="page-hero" data-nav-over aria-labelledby="page-t">
  <img src="${P.heroImg}" alt="" style="object-position:${P.heroPos}">
  <nav class="unit-switch" aria-label="Sistemazioni">
    <div class="wrap">
      <a class="back" href="strutture.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Tutte le strutture</a>
    </div>
  </nav>
  <div class="wrap">
    <h1 id="page-t">${P.h1}</h1>
    <p class="lede">${P.lede}</p>
    <div class="cta-row"><a class="btn" href="${ask(P.pick)}">Richiedi disponibilità</a><a class="btn ghost" href="#prezzi">Vedi i prezzi</a></div>
  </div>
</section>`}
${P.types ? choose : photos}

<section class="detail tariffe" id="prezzi" aria-labelledby="prezzi-t">
  <div class="wrap">
    <div data-reveal><p class="label rv" style="--i:0">Quanto costa</p><h2 class="h2 rv" id="prezzi-t" style="--i:1">${P.pricesH}.</h2><p class="lede rv" style="--i:2">Tariffe 2027, con tasse e IVA al 10% incluse.</p></div>
    <div class="calc-wrap" id="calcola">
      <h3 class="calc-title">Calcola il tuo prezzo</h3>
      <p class="calc-sub">${P.calc === 'piaz' ? 'Scegli le date e quanti siete: il totale compare subito.' : 'Scegli il giorno di arrivo e quello di partenza: il totale compare subito.'}</p>
      <div class="calc" data-types="${P.calc}"></div>
    </div>
    <h3 class="listino-h">Il listino completo</h3>
    <details class="listino d-list" data-open-wide>
      <summary><span class="t">Vedi il listino completo<small>Tutte le tariffe 2027, stagione per stagione</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>
      <div class="listino-in">
    ${P.prices}
    <p style="margin-top:20px"><a class="tlink" href="assets/tariffe-2027.pdf" download>Scarica il listino 2027 in PDF</a></p>
      </div>
    </details>
  </div>
</section>
${inside}

${P.types ? photos : ''}
${mapFor(P)}
<section class="detail d-know" aria-labelledby="know-t">
  <div class="wrap">
    <div data-reveal><p class="label rv" style="--i:0">Da sapere</p><h2 class="h2 rv" id="know-t" style="--i:1">Prima di <em>arrivare</em>.</h2></div>
    <ul class="know">${P.know.map(x => `<li>${SVG.info}${x}</li>`).join('')}</ul>
  </div>
</section>

<section class="cta-band" aria-labelledby="cta-t">
  <div class="wrap">
    <h2 class="h2" id="cta-t">${P.ctaH}</h2>
    <div class="actions"><a class="btn" href="${ask(P.pick)}">Richiedi disponibilità</a><a class="btn line" href="tel:+390766802807">Chiama lo 0766 802807</a></div>
  </div>
</section>

${P.extra || ''}
<section class="others" aria-labelledby="oth-t">
  <div class="wrap">
    <div data-reveal><p class="label rv" style="--i:0">Altre sistemazioni</p><h2 class="h2 rv" id="oth-t" style="--i:1">Oppure guarda <em>anche</em>...</h2></div>
    <div class="units" data-reveal>
      ${Object.entries(UNITS).filter(([k]) => k !== P.key).map(([, u], i) => card(u, i)).join('\n      ')}
    </div>
  </div>
</section>

</main>

${FOOT}

<div class="actbar" role="navigation" aria-label="Azioni rapide">
  <a class="btn line" href="#prezzi">Prezzi</a>
  <a class="btn" href="${ask(P.pick)}">Richiedi disponibilità</a>
</div>

<dialog class="lightbox" id="lightbox" aria-label="Foto ingrandita">
  <button class="close" type="button">Chiudi</button>
  <img src="" alt="">
  <p class="lb-foot"><span class="lb-count"></span></p>
  <button class="nav-b prev" type="button" aria-label="Foto precedente"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
  <button class="nav-b next" type="button" aria-label="Foto successiva"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
</dialog>

<script src="assets/consent.js"></script>
<script src="assets/site.js"></script>
<script src="assets/mappa.js"></script>
<script src="assets/calc.js"></script>
</body>
</html>
`;
  writeFileSync(`${OUT}/${P.file}`, html);
  console.log('wrote', P.file, html.length);
}

// ---------- the Strutture page (rev 149): the three structures side by side, each to its own page ----------
{
  const H = {
    file: 'strutture.html', key: 'strutture',
    title: 'Bungalow, glamping e mobile home a Montalto Marina · Camping Pionier Etrusco',
    desc: 'Le strutture del Camping Pionier Etrusco nella pineta di Montalto Marina: bungalow in legno fino a 6 posti, glamping su due piani e mobile home con due bagni. Lenzuola incluse. Tariffe 2027.',
    heroImg: 'assets/foto/home-3.jpg', heroPos: '50% 60%',
  };
  const PTS = {
    bungalow: ['In legno, con la sua veranda', 'Monolocale, trilocale o superior', 'In estate da sabato a sabato'],
    glamping: ['Tenda a forma di A su due piani', 'Bagno privato e cucina', 'In estate da domenica a domenica'],
    home: ['Nuove, con due bagni', 'Lavastoviglie e veranda arredata', 'In estate da domenica a domenica'],
  };
  const CHK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  // rev 162 (proposal B): the opening shows the outside of each structure, the list below shows the inside;
  // rev 166: the list is back to three cards side by side (owner's request), still with the inside photos
  const OUTSIDE = { glamping: ['glam-fiori', '50% 55%'], bungalow: ['bung-hero', '50% 60%'], home: ['home-2', '50% 60%'] };
  const INSIDE = {
    bungalow: ['bungalow-veranda', '50% 55%', 'La veranda del bungalow, con il tavolo apparecchiato'],
    glamping: ['glam-interno-surf', '50% 50%', "L'ingresso sotto la tela, con la cucina in fondo"],
    home: ['home-soggiorno', '50% 55%', 'Il soggiorno con divano giallo e tavolo'],
  };
  // rev 167: no prices on the opening photos; rev 170: no name pills and no links either, plain photos as on Piazzole
  const hubTile = k => `<span><img src="assets/foto/${OUTSIDE[k][0]}.jpg" alt="" style="object-position:${OUTSIDE[k][1]}"></span>`;
  const hubCard = (k, i) => {
    const u = UNITS[k], [f, pos, alt] = INSIDE[k];
    return `<a class="unit rv" style="--i:${i}" href="${u.href}">
        <div class="ph"><img src="assets/foto/${f}.jpg" alt="${alt}" style="object-position:${pos}" loading="lazy"></div>
        <span class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        <div class="body"><h3>${u.title}</h3><span class="meta">${u.meta}</span>
          <ul class="u-pts">${PTS[k].map(t => `<li>${CHK}${t}</li>`).join('')}</ul>
          <div class="price"><small>da</small><b>${u.price[0]}</b><small>${u.price[1]}</small></div></div>
      </a>`;
  };
  const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${H.title}</title>
<meta name="description" content="${H.desc}">
<meta name="theme-color" content="#17211D">
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/favicon.png">
<meta property="og:type" content="website">
<meta property="og:locale" content="it_IT">
<meta property="og:title" content="${H.title}">
<meta property="og:description" content="${H.desc}">
<!-- DEPLOY STEP: sostituire https://example.com con l'indirizzo reale del sito prima di pubblicare -->
<meta property="og:url" content="https://example.com/${H.file}">
<meta property="og:image" content="https://example.com/${H.heroImg}">
<link rel="canonical" href="https://example.com/${H.file}">
<link rel="alternate" hreflang="it" href="https://example.com/${H.file}">
<link rel="alternate" hreflang="en" href="https://example.com/en/${H.file}">
<link rel="alternate" hreflang="x-default" href="https://example.com/${H.file}">
<link rel="stylesheet" href="assets/site.css">
</head>
<body class="detail-page hub-page">
<a class="skip" href="#main">Vai al contenuto</a>
<div class="env" aria-hidden="true"></div>

${NAV(H.key)}

<main id="main" tabindex="-1">

<section class="page-hero ph-light" aria-labelledby="page-t">
  <div class="wrap">
    <nav class="crumbs" aria-label="Percorso"><ol><li><a href="index.html">Home</a></li><li><a href="index.html#sistemazioni">Sistemazioni</a></li><li aria-current="page">Strutture</li></ol></nav>
    <div class="ph-grid">
    <div class="ph-words">
      <p class="label">Trovi tutto pronto</p>
      <h1 id="page-t">Strutture</h1>
      <p class="lede">Bungalow in legno, glamping su due piani e mobile home nuove, nella pineta a 3 minuti dal mare. Trovi tutto pronto.</p>
      <div class="cta-row"><a class="btn line" href="#elenco">Vedi dettagli</a></div>
    </div>
    <div class="ph-mosaic m3" aria-hidden="true">${['glamping', 'bungalow', 'home'].map(hubTile).join('')}</div>
    </div>
  </div>
</section>

<section class="detail hub-list" id="elenco" aria-labelledby="elenco-t">
  <div class="wrap">
    <div data-reveal><p class="label rv" style="--i:0">Scegli la struttura</p><h2 class="h2 rv" id="elenco-t" style="--i:1">Tre modi di trovare tutto <em>pronto</em>.</h2></div>
    <div class="units hub-units" data-reveal>
      ${['bungalow', 'glamping', 'home'].map(hubCard).join('\n      ')}
    </div>
    <ul class="hub-all" data-reveal>
      <li class="rv" style="--i:0">${CHK}<span><b>In tutte le strutture:</b> lenzuola incluse, aria condizionata, ombrellone e 2 lettini in spiaggia, parcheggio di 1 auto e wi-fi.</span></li>
      <li class="rv" style="--i:1">${CHK}<span><b>Come si prenota:</b> nei periodi di alta e media stagione con formula settimanale, nei periodi di bassa e bassissima stagione anche per periodi brevi.</span></li>
    </ul>
  </div>
</section>

<section class="cta-band" aria-labelledby="cta-t">
  <div class="wrap">
    <h2 class="h2" id="cta-t">Trovi tutto <em>pronto</em>, manchi solo tu.</h2>
    <div class="actions"><a class="btn" href="index.html#form">Richiedi disponibilità</a><a class="btn line" href="tel:+390766802807">Chiama lo 0766 802807</a></div>
  </div>
</section>

<section class="others" aria-labelledby="oth-t">
  <div class="wrap">
    <div data-reveal><p class="label rv" style="--i:0">Altre sistemazioni</p><h2 class="h2 rv" id="oth-t" style="--i:1">Oppure con la tua <em>attrezzatura</em>.</h2></div>
    <div class="units" data-reveal>
      ${card(UNITS.piazzole, 0)}
    </div>
  </div>
</section>

</main>

${FOOT}

<div class="actbar" role="navigation" aria-label="Azioni rapide">
  <a class="btn line" href="tel:+390766802807">Chiama</a>
  <a class="btn" href="index.html#form">Richiedi disponibilità</a>
</div>

<script src="assets/consent.js"></script>
<script src="assets/site.js"></script>
</body>
</html>
`;
  writeFileSync(`${OUT}/${H.file}`, html);
  console.log('wrote', H.file, html.length);
}

// the privacy and cookie page
const LEGAL_TITLE = 'Privacy e cookie · Camping Pionier Etrusco';
const LEGAL_DESC = 'Come il Camping Pionier Etrusco tratta i dati di chi visita il sito e di chi invia una richiesta, e quali cookie usa.';
writeFileSync(`${OUT}/privacy.html`, `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${LEGAL_TITLE}</title>
<meta name="description" content="${LEGAL_DESC}">
<meta name="theme-color" content="#17211D">
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/favicon.png">
<link rel="canonical" href="https://example.com/privacy.html">
<link rel="alternate" hreflang="it" href="https://example.com/privacy.html">
<link rel="alternate" hreflang="en" href="https://example.com/en/privacy.html">
<link rel="alternate" hreflang="x-default" href="https://example.com/privacy.html">
<link rel="stylesheet" href="assets/site.css">
</head>
<body class="detail-page">
<a class="skip" href="#main">Vai al contenuto</a>
<div class="env" aria-hidden="true"></div>

${NAV('privacy')}

<main id="main" tabindex="-1" class="legal-page">
  <div class="wrap">
    <p class="label">Ultimo aggiornamento: 31 ottobre 2026</p>
    <h1 class="h2">Privacy e cookie</h1>
    <p class="lede">Cosa facciamo con i dati di chi visita questo sito e di chi ci scrive.</p>

    <h2>Chi tratta i dati</h2>
    <p>Il titolare del trattamento è <strong>Coreal di Eleuteri M. &amp; C. s.n.c.</strong>, che gestisce il Camping Pionier Etrusco: Via Vulsinia 2, 01014 Marina di Montalto di Castro, P. IVA 01513620565, REA 90814. Per qualsiasi domanda sui tuoi dati scrivi a <a class="tlink" href="mailto:info@pionieretrusco.com">info@pionieretrusco.com</a> o chiama lo <a class="tlink" href="tel:+390766802807">0766 802807</a>.</p>

    <h2>Quali dati usiamo e perché</h2>
    <h3>Richieste dal modulo, email e telefonate</h3>
    <ul>
      <li><strong>Dati:</strong> nome, email, telefono, date del soggiorno, sistemazione, numero di persone e quello che scegli di scriverci.</li>
      <li><strong>Perché:</strong> per risponderti e preparare il tuo soggiorno.</li>
      <li><strong>Base giuridica:</strong> la tua richiesta e le misure precontrattuali (art. 6, par. 1, lett. b del GDPR).</li>
      <li><strong>Per quanto tempo:</strong> fino a 24 mesi dall'ultimo contatto. Se prenoti, i dati necessari restano per il tempo previsto dalle norme fiscali e contabili.</li>
    </ul>
    <p>Senza i campi obbligatori del modulo non possiamo rispondere alla richiesta. I dati del modulo non vengono usati per newsletter o pubblicità.</p>
    <h3>Statistiche di visita, solo se accetti</h3>
    <ul>
      <li><strong>Dati:</strong> pagine viste, durata della visita, tipo di dispositivo, zona geografica approssimativa e un identificativo casuale del browser.</li>
      <li><strong>Perché:</strong> per capire quali pagine sono utili e migliorare il sito, con Google Analytics. Le funzioni pubblicitarie sono disattivate.</li>
      <li><strong>Base giuridica:</strong> il tuo consenso (art. 6, par. 1, lett. a del GDPR), che puoi revocare quando vuoi.</li>
      <li><strong>Per quanto tempo:</strong> fino a 14 mesi.</li>
    </ul>
    <h3>Dati tecnici di navigazione</h3>
    <ul>
      <li><strong>Dati:</strong> indirizzo IP, tipo di browser, data e ora delle visite.</li>
      <li><strong>Perché:</strong> per far funzionare il sito e proteggerlo da abusi.</li>
      <li><strong>Base giuridica:</strong> il nostro legittimo interesse (art. 6, par. 1, lett. f del GDPR).</li>
      <li><strong>Per quanto tempo:</strong> per il tempo strettamente necessario a questi scopi.</li>
    </ul>

    <h2>Chi può vedere i dati</h2>
    <p>I dati li vede chi lavora al campeggio. Non li vendiamo a nessuno. Ci aiutano alcuni fornitori, che li trattano per nostro conto:</p>
    <ul>
      <li><strong>Google</strong> per la posta e per l'archivio delle richieste (Gmail e Fogli Google) e per le statistiche (Google Analytics), queste ultime solo se accetti.</li>
      <li><strong>Il fornitore che ospita il sito</strong>, che tratta i dati tecnici di navigazione.</li>
    </ul>
    <p>Alcuni di questi fornitori hanno sede negli Stati Uniti. In quei casi il trasferimento avviene sulla base del Data Privacy Framework UE-USA o delle clausole contrattuali standard approvate dalla Commissione europea. Possiamo comunicare i dati alle autorità solo quando la legge lo richiede.</p>

    <h2 id="cookie">Cookie</h2>
    <p>Non usiamo cookie pubblicitari o di profilazione. Sul tuo dispositivo possono essere salvati solo questi elementi:</p>
    <ul>
      <li><strong>cp-consenso</strong> (questo sito, memoria del browser): ricorda la tua scelta sui cookie per 6 mesi. È tecnico e non richiede consenso.</li>
      <li><strong>_ga e _ga_*</strong> (Google Analytics): distinguono i visitatori nelle statistiche, fino a 2 anni. Vengono salvati solo se accetti.</li>
    </ul>
    <p>Se rifiuti, il sito funziona lo stesso. <button class="tlink cookie-link" type="button" data-cookie-prefs hidden>Cambia la tua scelta</button></p>

    <h2>I tuoi diritti</h2>
    <p>Puoi chiederci di vedere i tuoi dati, correggerli, cancellarli o limitarne l'uso, di riceverli in un formato leggibile e di opporti al trattamento. Basta scrivere a <a class="tlink" href="mailto:info@pionieretrusco.com">info@pionieretrusco.com</a>. Puoi anche presentare un reclamo al <a class="tlink" href="https://www.garanteprivacy.it" target="_blank" rel="noopener">Garante per la protezione dei dati personali</a>.</p>

    <h2>Modifiche</h2>
    <p>Se cambiamo questa pagina, aggiorniamo la data in alto.</p>
  </div>
</main>

${FOOT}

<script src="assets/consent.js"></script>
<script src="assets/site.js"></script>
</body>
</html>
`);
console.log('wrote privacy.html');

// the campsite regulations (words in tools/regolamento.mjs)
const RULES_TITLE = 'Regolamento 2027 · Camping Pionier Etrusco';
const RULES_DESC = 'Il regolamento 2027 del Camping Pionier Etrusco: prenotazioni, caparra e disdette, orari, auto, ospiti e silenzio.';
const article = (rows, i) => {
  let h = `    <section class="art" id="art-${i + 1}">\n      <h2>Art. ${i + 1}</h2>\n`, open = '';
  for (const [it] of rows) {
    const kind = !it.startsWith('- ') ? '' : /^- [a-k]\) /.test(it) ? 'ol' : 'ul';
    if (kind !== open) { if (open) h += `      </${open}>\n`; if (kind) h += `      <${kind}>\n`; open = kind; }
    h += kind ? `        <li>${clean(it)}</li>\n` : `      <p>${it}</p>\n`;
  }
  return h + (open ? `      </${open}>\n` : '') + '    </section>';
};
writeFileSync(`${OUT}/regolamento.html`, `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${RULES_TITLE}</title>
<meta name="description" content="${RULES_DESC}">
<meta name="theme-color" content="#17211D">
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/favicon.png">
<link rel="canonical" href="https://example.com/regolamento.html">
<link rel="alternate" hreflang="it" href="https://example.com/regolamento.html">
<link rel="alternate" hreflang="en" href="https://example.com/en/regolamento.html">
<link rel="alternate" hreflang="x-default" href="https://example.com/regolamento.html">
<link rel="stylesheet" href="assets/site.css">
</head>
<body class="detail-page">
<a class="skip" href="#main">Vai al contenuto</a>
<div class="env" aria-hidden="true"></div>

${NAV('regolamento')}

<main id="main" tabindex="-1" class="legal-page">
  <div class="wrap">
    <p class="label">Stagione 2027</p>
    <h1 class="h2">Regolamento</h1>
    <p>${INTRO[0]}</p>

${ARTICLES.map(article).join('\n')}
  </div>
</main>

${FOOT}

<script src="assets/consent.js"></script>
<script src="assets/site.js"></script>
</body>
</html>
`);
console.log('wrote regolamento.html');
