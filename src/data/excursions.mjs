/**
 * excursions.mjs — The five excursions of the guide (City Tour, Punta Rusia, Damajagua, horseback
 * riding and private catamarans), with their prices.
 *
 * Source: sgcaribbeantransfertours llms.txt and excursions.html, checked 2026-12-20. Damajagua: added
 * on 2026-12-27 with SG Caribbean's prices of that day; its minimum age and its last tour are the
 * user's (SG Caribbean's page said 8 years that day). `option` is an extra with its own price for
 * each group (`optionUsd`): there, the zipline.
 * The private catamaran has a `booking`, the site that takes it: popcatamarantours.com, where each
 * boat has its own page. The other four have none, because they are booked with the guide itself, by
 * form, WhatsApp or email (the user's decision, 2026-12-31; until then, on SG Caribbean's site).
 * The per-person prices are US$10 over SG Caribbean's list: the user added US$5 on 2026-12-26 and
 * another US$5 on 2026-12-31. The catamarans are priced by the boat, so they keep the price of the source.
 * Only catamarans are listed (the user asked for "los catamaranes", not the yachts), and nothing
 * about the boats beyond this table. No deposits or payment methods: those belong to booking.
 * Photo alt texts live in media.mjs, next to the file they describe.
 */

const SG = [{ by: 'internal', note: 'sgcaribbeantransfertours llms.txt + excursions.html', checked: '2026-12-20' }];

/** The per-person prices: SG Caribbean's list plus the US$10 the user added. */
const SG_PLUS_10 = [...SG, { by: 'user', checked: '2026-12-31' }];
/** The last one is the drought: only the route of 7 falls is open (see blog/damajagua.mjs). */
const DAMAJAGUA = [{ ...SG[0], checked: '2026-12-27' }, { by: 'user', checked: '2026-12-31' }, { by: 'user', checked: '2027-01-01' }];

const POP = 'https://popcatamarantours.com';
const POP_NAME = 'Pop Catamaran Tours';

/** A name that is the same in both languages. */
const same = (name) => ({ en: name, es: name });

const PICKUP = {
  en: 'Pickup at your hotel in Cabarete and the ride back included',
  es: 'Recogida en tu hotel de Cabarete y regreso incluidos',
};

const PER_PERSON = { en: 'Price per person, by group size', es: 'Precio por persona, según el tamaño del grupo' };

/** Group-size labels shared by the per-person tables. */
const GROUP = {
  '1-2': { en: '1–2 people', es: '1–2 personas' },
  '3-5': { en: '3–5 people', es: '3–5 personas' },
  '6-14': { en: '6–14 people', es: '6–14 personas' },
  '15-50': { en: '15–50 people', es: '15–50 personas' },
  '4': { en: '4 people', es: '4 personas' },
  '5-10': { en: '5–10 people', es: '5–10 personas' },
  '11-50': { en: '11–50 people', es: '11–50 personas' },
};

export const EXCURSIONS = [
  {
    id: 'city-tour',
    name: { en: 'Puerto Plata City Tour', es: 'City Tour por Puerto Plata' },
    summary: {
      en: 'See the best of Puerto Plata with a guide, then wrap up with free time at Playa Dorada.',
      es: 'Conoce lo mejor de Puerto Plata con un guía y termina con tiempo libre en Playa Dorada.',
    },
    facts: [
      { en: 'With a guide', es: 'Con guía' },
      { en: 'Ends with free time at Playa Dorada', es: 'Termina con tiempo libre en Playa Dorada' },
      PICKUP,
    ],
    photo: { src: 'assets/img/excursions/city-tour.webp' },
    priceUnit: PER_PERSON,
    prices: [
      { group: GROUP['1-2'], usd: 40 },
      { group: GROUP['3-5'], usd: 30 },
      { group: GROUP['6-14'], usd: 25 },
      { group: GROUP['15-50'], usd: 22 },
    ],
    from: { usd: 22, condition: { en: 'per person, groups of 15+', es: 'por persona, grupos de 15 o más' } },
    sources: SG_PLUS_10,
  },
  {
    id: 'punta-rusia',
    name: { en: 'Punta Rusia & Cayo Arena', es: 'Punta Rusia y Cayo Arena' },
    summary: {
      en: 'A full day on the north coast: a boat ride to Cayo Arena, a sandbar in the middle of the sea off Punta Rusia.',
      es: 'Un día completo en la costa norte: paseo en barco a Cayo Arena, un banco de arena en medio del mar frente a Punta Rusia.',
    },
    facts: [
      { en: 'Full day, 8:00 AM to 5:30 PM', es: 'Día completo, de 8:00 AM a 5:30 PM' },
      { en: 'Dominican buffet lunch and drinks included', es: 'Almuerzo buffet dominicano y bebidas incluidos' },
      { en: 'From 4 people', es: 'Desde 4 personas' },
      PICKUP,
    ],
    photo: { src: 'assets/img/excursions/punta-rusia.webp' },
    priceUnit: PER_PERSON,
    prices: [
      { group: GROUP['4'], usd: 133.95 },
      { group: GROUP['5-10'], usd: 110 },
      { group: GROUP['11-50'], usd: 95 },
    ],
    from: { usd: 95, condition: { en: 'per person, groups of 11+', es: 'por persona, grupos de 11 o más' } },
    sources: SG_PLUS_10,
  },
  {
    id: 'damajagua',
    name: { en: 'Damajagua Waterfalls', es: 'Charcos de Damajagua' },
    summary: {
      en: 'Walk up a forested canyon with a guide and come back down the river, sliding and jumping from pool to pool. You can add a zipline.',
      es: 'Sube con un guía por un cañón de bosque y baja por el río, resbalando y saltando de charco en charco. Puedes añadir el zipline (tirolina).',
    },
    facts: [
      { en: '7 waterfalls at the moment, because of the drought', es: 'De momento se hacen 7 saltos, por la sequía' },
      { en: 'Minimum age: 12', es: 'Edad mínima: 12 años' },
      { en: 'The last tour leaves at 3 PM', es: 'El último tour sale a las 3 PM' },
      { en: 'Buffet lunch at the falls and water on the way included', es: 'Almuerzo buffet en las cascadas y agua en el camino incluidos' },
      PICKUP,
    ],
    photo: { src: 'assets/img/excursions/damajagua.webp' },
    priceUnit: PER_PERSON,
    option: { without: { en: 'Without zipline', es: 'Sin zipline' }, with: { en: 'With zipline', es: 'Con zipline' } },
    prices: [
      { group: GROUP['1-2'], usd: 110, optionUsd: 130 },
      { group: GROUP['3-5'], usd: 85, optionUsd: 110 },
      { group: GROUP['6-14'], usd: 75, optionUsd: 90 },
      { group: GROUP['15-50'], usd: 60, optionUsd: 80 },
    ],
    from: { usd: 60, condition: { en: 'per person, groups of 15+', es: 'por persona, grupos de 15 o más' } },
    sources: DAMAJAGUA,
  },
  {
    id: 'horseback',
    name: { en: 'Horseback Riding', es: 'Cabalgata' },
    summary: {
      en: 'Ride along the beach and through the countryside, right into the sea.',
      es: 'Cabalga por la playa y por el campo, hasta entrar en el mar.',
    },
    facts: [
      { en: '1 h 30 ride', es: 'Paseo de 1 h 30' },
      { en: 'Shared with other visitors', es: 'Compartida con otros visitantes' },
      PICKUP,
    ],
    photo: { src: 'assets/img/excursions/horseback.webp' },
    priceUnit: PER_PERSON,
    prices: [
      { group: GROUP['1-2'], usd: 95 },
      { group: GROUP['3-5'], usd: 80 },
      { group: GROUP['6-14'], usd: 75 },
      { group: GROUP['15-50'], usd: 70 },
    ],
    from: { usd: 70, condition: { en: 'per person, groups of 15+', es: 'por persona, grupos de 15 o más' } },
    sources: SG_PLUS_10,
  },
  {
    id: 'catamaran',
    name: { en: 'Private Catamaran', es: 'Catamarán privado' },
    summary: {
      en: 'Four hours at sea from Sosúa beach, with the whole boat just for your group.',
      es: 'Cuatro horas en el mar desde la playa de Sosúa, con el barco entero solo para tu grupo.',
    },
    facts: [
      { en: '4 hours from Sosúa beach', es: '4 horas desde la playa de Sosúa' },
      { en: 'Only your group on board', es: 'Solo tu grupo a bordo' },
      { en: 'Snorkeling included', es: 'Snorkel incluido' },
      { en: 'Transport to Sosúa beach not included', es: 'El transporte hasta la playa de Sosúa no está incluido' },
    ],
    photo: { src: 'assets/img/excursions/boat-ocean-king.webp' },
    priceUnit: { en: 'Price for the whole boat', es: 'Precio por el barco entero' },
    prices: [],
    boats: [
      { name: same('The Ocean King IV'), usd: 1000, included: 15, extraUsd: 45, photo: { src: 'assets/img/excursions/boat-ocean-king.webp' },
        url: { en: `${POP}/boats/ocean-king-iv/`, es: `${POP}/es/barcos/ocean-king-iv/` } },
      { name: same('Fountaine Pajot 43 ft'), usd: 1100, included: 15, extraUsd: 25, photo: { src: 'assets/img/excursions/boat-fp43.webp' },
        url: { en: `${POP}/boats/fountaine-pajot-43/`, es: `${POP}/es/barcos/fountaine-pajot-43/` } },
      { name: same('Libreterre 52 ft'), usd: 1250, included: 20, extraUsd: 25, photo: { src: 'assets/img/excursions/boat-libreterre.webp' },
        url: { en: `${POP}/boats/libreterre-52/`, es: `${POP}/es/barcos/libreterre-52/` } },
      { name: { en: 'Blue Sky (with jacuzzi)', es: 'Blue Sky (con jacuzzi)' }, usd: 1300, included: 15, extraUsd: 30, photo: { src: 'assets/img/excursions/boat-cat-jacuzzi.webp' },
        url: { en: `${POP}/boats/catamaran-with-jacuzzi/`, es: `${POP}/es/barcos/catamaran-con-jacuzzi/` } },
    ],
    from: { usd: 1000, condition: { en: 'whole boat, up to 15 people', es: 'barco entero, hasta 15 personas' } },
    booking: { site: POP_NAME, url: { en: `${POP}/catamaran-cabarete/`, es: `${POP}/es/catamaran-cabarete/` } },
    sources: SG,
  },
];
