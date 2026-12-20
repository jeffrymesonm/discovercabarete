/**
 * restaurants.mjs — The top 5 restaurants of Cabarete.
 *
 * Tripadvisor refused automated reading on 2026-12-20 (HTTP 403, also from a real browser), so
 * the top 5 follows the spec's fallback: the open restaurants named by the most of three guides
 * read that day (Restaurant Guru's Cabarete ranking, Dominican Republic Revealed's 2026 list and
 * Wandering & Tasting's 2026 list), ties broken by Restaurant Guru votes. Ojo Club is left out
 * here because it is already the Tuesday dance venue. Each line says only what the guides say.
 */

const RG = { url: 'https://restaurantguru.com/Cabarete', checked: '2026-12-20' };
const DRR = { url: 'https://drrevealed.com/blog/food-drink/best-restaurants-in-cabarete-2026-top-places-to-eat-drink', checked: '2026-12-20' };
const WT = { url: 'https://wanderingandtasting.com/the-9-best-restaurants-in-cabarete/', checked: '2026-12-20' };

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
    cuisine: { en: 'Italian and Mediterranean', es: 'Italiana y mediterránea' },
    why: {
      en: 'Mediterranean-inspired cooking with fresh local ingredients, a choice for a romantic dinner or a special night out.',
      es: 'Cocina de inspiración mediterránea con ingredientes locales frescos, para una cena romántica o una noche especial.',
    },
    sources: [RG, WT],
  },
  {
    id: 'pomodoro',
    name: 'Pomodoro',
    cuisine: { en: 'Pizza', es: 'Pizza' },
    why: {
      en: 'Wood-fired Neapolitan pizza on the beach in central Cabarete.',
      es: 'Pizza napolitana al horno de leña, en la playa del centro de Cabarete.',
    },
    sources: [RG, DRR],
  },
];
