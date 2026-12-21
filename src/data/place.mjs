/**
 * place.mjs — Cabarete itself, as search engines and AI assistants know it: the town, its
 * province and country, its coordinates and its entries in Wikipedia and Wikidata. The JSON-LD of
 * every page says the page is about this place, so answer engines tie the guide to the right town.
 *
 * Coordinates, province and Wikidata id: Wikipedia and Wikidata, read 2026-12-20. "World-renowned
 * for kitesurfing": Go Dominican Republic, the country's tourism site, read the same day.
 */

const WIKIPEDIA = 'https://en.wikipedia.org/wiki/Cabarete';
const WIKIDATA = 'https://www.wikidata.org/wiki/Q459919';

export const CABARETE = {
  id: 'cabarete',
  name: 'Cabarete',
  province: 'Puerto Plata',
  country: { code: 'DO', name: { en: 'Dominican Republic', es: 'República Dominicana' } },
  geo: { latitude: 19.75111, longitude: -70.40833 },
  sameAs: [WIKIPEDIA, WIKIDATA],
  /** Places of the town that the activities page describes (by activity id). */
  attractions: [
    { activity: 'kitesurf', name: { en: 'Kite Beach', es: 'Kite Beach' } },
    { activity: 'surf-encuentro', name: { en: 'Playa Encuentro', es: 'Playa Encuentro' } },
    { activity: 'el-choco', name: { en: 'El Choco National Park', es: 'Parque Nacional El Choco' } },
  ],
  description: {
    en: 'A beach town in Puerto Plata province, on the north coast of the Dominican Republic, world-renowned for kitesurfing.',
    es: 'Un pueblo de playa de la provincia de Puerto Plata, en la costa norte de la República Dominicana, famoso en todo el mundo por el kitesurf.',
  },
  sources: [
    { url: WIKIPEDIA, checked: '2026-12-20' },
    { url: WIKIDATA, checked: '2026-12-20' },
    { url: 'https://www.godominicanrepublic.com/destinations/cabarete', checked: '2026-12-20' },
  ],
};
