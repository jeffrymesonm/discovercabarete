/**
 * restaurants.mjs — Where to eat in Cabarete: the top 5 of the guides and the places the user adds.
 *
 * Tripadvisor refused automated reading on 2026-12-20 (HTTP 403, also from a real browser), so
 * the top 5 follows the spec's fallback: the open restaurants named by the most of three guides
 * read that day (Restaurant Guru's Cabarete ranking, Dominican Republic Revealed's 2026 list and
 * Wandering & Tasting's 2026 list), ties broken by Restaurant Guru votes. Each line says only what
 * its sources say.
 *
 * OTHER_PLACES are the places the user asked for on 2026-12-29: local food, and more places. They have
 * blocks of their own, because the top 5 says that it comes from the guides. Ojo Club is also the
 * Tuesday dance venue. Tony Yaroa has no page on Google Maps in Cabarete (its search gives the one in
 * Sosúa), so its map is that of the hardware store across from it, as the user described it:
 * `mapKind` is what the map gives when it is not the place itself (see src/data/services.mjs).
 *
 * `map` is the Google Maps search of the place (src/maps.mjs), opened on 2026-12-22 (those of
 * OTHER_PLACES, on 2026-12-29). `town` is where it is when that is not Cabarete: Casa Tuvà moved in
 * December 2026 to Playa Chiquita, Sosúa (its own post of December 1 and its customers' reviews on
 * Google Maps).
 */

const RG = { url: 'https://restaurantguru.com/Cabarete', checked: '2026-12-20' };
const DRR = { url: 'https://drrevealed.com/blog/food-drink/best-restaurants-in-cabarete-2026-top-places-to-eat-drink', checked: '2026-12-20' };
const WT = { url: 'https://wanderingandtasting.com/the-9-best-restaurants-in-cabarete/', checked: '2026-12-20' };
/** Read again for the places added that day. */
const checked = '2026-12-29';
const USER = { by: 'user', checked };

const TUVA_MAP = { url: 'https://www.google.com/maps/search/?api=1&query=Restaurant%20Tuv%C3%A1%20Sos%C3%BAa', checked: '2026-12-22' };

export const RANKING = {
  kind: 'guides',
  label: {
    en: 'Based on Restaurant Guru and local food guides, December 2026',
    es: 'Según Restaurant Guru y guías gastronómicas locales, diciembre de 2026',
  },
  url: 'https://restaurantguru.com/Cabarete',
  checked: '2026-12-20',
};

export const RESTAURANTS = [
  {
    id: 'la-casita-de-papi',
    name: 'La Casita de Papi',
    map: 'La Casita de Papi Cabarete',
    cuisine: { en: 'Seafood', es: 'Pescados y mariscos' },
    why: {
      en: 'One of Cabarete’s best-known beachfront restaurants. Its signature dish is Shrimp a la Papi, in a creamy curry sauce.',
      es: 'Uno de los restaurantes frente al mar más conocidos de Cabarete. Su plato estrella son los camarones a la Papi, en una salsa cremosa de curry.',
    },
    sources: [RG, DRR, WT],
  },
  {
    id: 'vagamundo',
    name: 'Vagamundo Coffee & Waffles',
    map: 'Vagamundo Coffee & Waffles Cabarete',
    cuisine: { en: 'Breakfast and coffee', es: 'Desayunos y café' },
    why: {
      en: 'On the main street in central Cabarete, known for its creative waffles and its coffee from Dominican mountain farms.',
      es: 'En la calle principal del centro de Cabarete, conocido por sus waffles creativos y su café de fincas de montaña dominicanas.',
    },
    sources: [RG, DRR, WT],
  },
  {
    id: 'gorditos',
    name: 'Gordito’s Fresh Mex',
    map: 'Gordito’s Fresh Mex Cabarete',
    cuisine: { en: 'Mexican', es: 'Mexicana' },
    why: {
      en: 'On the main road in central Cabarete: fish tacos made with mahi caught that morning, and slow-braised carnitas.',
      es: 'En la carretera principal del centro de Cabarete: tacos de pescado con dorado capturado esa mañana y carnitas cocidas a fuego lento.',
    },
    sources: [RG, DRR],
  },
  {
    id: 'casa-tuva',
    name: 'Casa Tuvà',
    map: 'Restaurant Tuvá Sosúa',
    town: 'Sosúa',
    cuisine: { en: 'Italian and Mediterranean', es: 'Italiana y mediterránea' },
    why: {
      en: 'Mediterranean-inspired cooking with fresh local ingredients, a choice for a romantic dinner or a special night out. In December 2026 it moved to Playa Chiquita, in Sosúa.',
      es: 'Cocina de inspiración mediterránea con ingredientes locales frescos, para una cena romántica o una noche especial. En diciembre de 2026 se mudó a Playa Chiquita, en Sosúa.',
    },
    sources: [RG, WT, TUVA_MAP],
  },
  {
    id: 'pomodoro',
    name: 'Pomodoro',
    map: 'Pomodoro Cabarete',
    cuisine: { en: 'Pizza', es: 'Pizza' },
    why: {
      en: 'Wood-fired Neapolitan pizza on the beach in central Cabarete.',
      es: 'Pizza napolitana al horno de leña, en la playa del centro de Cabarete.',
    },
    sources: [RG, DRR],
  },
];

/** Local food, added by the user. */
const LOCAL_RESTAURANTS = [
  {
    id: 'tony-yaroa',
    name: 'Tony Yaroa',
    map: 'Centro Ferretero Linares Cabarete',
    mapKind: 'spot',
    cuisine: { en: 'Yaroa and fast food', es: 'Yaroa y comida rápida' },
    why: {
      en: 'Fast food at night, across from the Centro Ferretero Linares hardware store. Yaroa is a Dominican street dish: fries or mashed plantain under a layer of meat and another of cheese.',
      es: 'Comida rápida de noche, frente al Centro Ferretero Linares. La yaroa es un plato callejero dominicano: papas fritas o puré de plátano con una capa de carne y otra de queso.',
    },
    sources: [
      USER,
      { url: 'https://en.wikipedia.org/wiki/Yaroa', checked },
      { url: 'https://www.google.com/maps/search/?api=1&query=Centro%20Ferretero%20Linares%20Cabarete', checked },
    ],
  },
];

/** Other places to eat that the user adds. */
const MORE_RESTAURANTS = [
  {
    id: 'ojo-club',
    name: 'Ojo Club',
    map: 'Ojo Club Cabarete',
    cuisine: { en: 'Tapas, pizza and burgers', es: 'Tapas, pizza y hamburguesas' },
    why: {
      en: 'On the beach in the center of town: tapas from around the world, pizza, burgers and strong cocktails. At night it is also a club, and Tuesday is its dance night.',
      es: 'En la playa, en el centro del pueblo: tapas de todo el mundo, pizza, hamburguesas y cócteles fuertes. De noche es también un club, y el martes es su noche de baile.',
    },
    sources: [
      USER, { ...DRR, checked },
      { url: 'https://wanderlog.com/place/details/63001', checked },
      { url: 'https://www.ojoclubmenu.com/happyhours', checked },
    ],
  },
  {
    id: 'mojito-bar',
    name: 'Mojito Bar',
    map: 'Mojito Bar Cabarete',
    cuisine: { en: 'Dominican and sandwiches', es: 'Dominicana y sándwiches' },
    why: {
      en: 'A relaxed bar on the beach where you can also have a meal: sandwiches, salads, natural juices and Dominican dishes such as mofongo. The mojitos are what it is known for.',
      es: 'Un bar tranquilo en la playa donde también se come: sándwiches, ensaladas, jugos naturales y platos dominicanos como el mofongo. Lo más conocido son sus mojitos.',
    },
    sources: [
      USER, { ...WT, checked }, { ...DRR, checked },
      { url: 'https://wanderlog.com/place/details/63004', checked },
    ],
  },
];

/** The places under the top 5, by block, in the order of the page (titles: eat.<id>Title). */
export const OTHER_PLACES = [{ id: 'local', places: LOCAL_RESTAURANTS }, { id: 'more', places: MORE_RESTAURANTS }];

/** Every place to eat, in the order of the page. */
export const ALL_RESTAURANTS = [...RESTAURANTS, ...OTHER_PLACES.flatMap((g) => g.places)];
