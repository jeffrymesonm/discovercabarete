/**
 * media.mjs — Every photo of the site: what it shows (its alt text, in both languages) and its credit.
 *
 * Owner: photos from the operator's own sites (tours, boats, whales, Playa Sosúa from the air).
 * The rest come from Wikimedia Commons, December 2026, and were taken in the place they are shown for
 * (`taken`); what has no such photo yet shows a drawing (src/data/photos-needed.mjs). The photo of
 * the hero is filed there as Cabarete, without coordinates, so its alt text says "north coast".
 * CC0 and public domain photos need no credit. Creative Commons photos that ask for one (BY, BY-SA)
 * carry `licenseUrl`: the pages then print the author and the license under them (photoNote).
 * `place`: a place worth naming next to the photo; the pages print "Photo: <place>" under it.
 */

import { neededPhoto } from './photos-needed.mjs';

/** The photo of the home page, which also stands for the pages without one when they are shared. */
const HOME_PHOTO = 'assets/img/hero-poster.webp';

const owner = { license: 'Owner' };
const cc0 = (url, author = null) => ({ license: 'CC0', url, author });
const pd = (url, author = null) => ({ license: 'Public domain', url, author });
/** A Creative Commons license that asks for the credit, e.g. cc('BY-SA', '3.0', url, author). */
const cc = (kind, version, url, author) => ({ license: `CC ${kind} ${version}`, licenseUrl: `https://creativecommons.org/licenses/${kind.toLowerCase()}/${version}/`, url, author });

/** Where a photo that is not the owner's was taken: a test keeps out the ones from other places. */
const taken = (place, credit) => ({ ...credit, taken: place });

/** Sources, by the short name used below. */
const SRC = {
  northCoastBeach: taken('Cabarete', cc0('https://commons.wikimedia.org/w/index.php?curid=66390160', 'tavarez88 (Pixabay)')),
  // Blog and services
  cabareteBeach: taken('Cabarete', cc('BY', '3.0', 'https://commons.wikimedia.org/wiki/File:Cabarete_beach_-_panoramio.jpg', 'Maris Teteris')),
  cabaretePalms: taken('Cabarete', cc('BY', '2.0', 'https://commons.wikimedia.org/wiki/File:Cabarete,_Dominican_Republic_(8644953576).jpg', 'Alex Proimos')),
  kiteBeach: taken('Cabarete', cc('BY-SA', '2.5', 'https://commons.wikimedia.org/wiki/File:Kitebeach_at_cabarete_2.JPG', 'aroom')),
  cabareteHut: taken('Cabarete', cc('BY', '3.0', 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%BE%D0%BC%D0%B8%D0%BD%D0%B8%D0%BA%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%A0%D0%B5%D1%81%D0%BF%D1%83%D0%B1%D0%BB%D0%B8%D0%BA%D0%B0_-_panoramio_(4).jpg', 'Андрей Бобровский')),
  cayoLevantado: taken('Samaná', cc('BY', '2.0', 'https://commons.wikimedia.org/wiki/File:Cayo_Levantado,_Samana,_Dominican_Republic.jpg', 'viajor')),
};

/** Places of photos taken somewhere else than what they illustrate. */
const PLACE = {
  cayoLevantado: { en: 'Cayo Levantado, Samaná', es: 'Cayo Levantado, Samaná' },
};

const SHOWS = {
  northCoastBeach: { en: 'Bathers in the sea on a palm-lined beach of the Dominican north coast', es: 'Bañistas en el mar de una playa con palmeras en la costa norte dominicana' },
  puntaRusia: { en: 'Aerial view of the Cayo Arena sandbar, ringed by reef and turquoise water', es: 'Vista aérea del banco de arena de Cayo Arena, rodeado de arrecife y agua turquesa' },
};

export const MEDIA = [
  // Tour photos (owner)
  { file: 'assets/img/excursions/city-tour.webp', credit: owner, shows: { en: 'The gazebo in Puerto Plata’s central park', es: 'La glorieta del parque central de Puerto Plata' } },
  { file: 'assets/img/excursions/punta-rusia.webp', credit: owner, shows: SHOWS.puntaRusia },
  { file: 'assets/img/excursions/horseback.webp', credit: owner, shows: { en: 'A group on horseback on the beach', es: 'Un grupo a caballo en la playa' } },
  { file: 'assets/img/excursions/boat-ocean-king.webp', credit: owner, shows: { en: 'The Ocean King IV catamaran at anchor', es: 'El catamarán The Ocean King IV anclado' } },
  { file: 'assets/img/excursions/boat-fp43.webp', credit: owner, shows: { en: 'The Fountaine Pajot 43 ft catamaran at sea', es: 'El catamarán Fountaine Pajot de 43 pies en el mar' } },
  { file: 'assets/img/excursions/boat-libreterre.webp', credit: owner, shows: { en: 'The Libreterre 52 ft catamaran anchored in clear water off a beach', es: 'El catamarán Libreterre de 52 pies anclado en agua clara frente a una playa' } },
  { file: 'assets/img/excursions/boat-cat-jacuzzi.webp', credit: owner, shows: { en: 'The jacuzzi on the deck of a catamaran', es: 'El jacuzzi en la cubierta de un catamarán' } },
  { file: 'assets/img/activities/whale-watching.webp', credit: owner, shows: { en: 'A humpback whale leaping out of the sea', es: 'Una ballena jorobada saltando fuera del mar' } },
  { file: 'assets/img/pages/excursions.webp', credit: owner, shows: SHOWS.puntaRusia },

  // Brand (the logo the owner supplied)
  { file: 'assets/img/logo.webp', credit: owner, shows: { en: 'Discover Cabarete logo: a palm tree, the sun and a kitesurfer on a wave above the name', es: 'Logotipo de Discover Cabarete: una palmera, el sol y un kitesurfista sobre una ola sobre el nombre' } },

  // Home
  { file: 'assets/img/hero-poster.webp', credit: SRC.northCoastBeach, shows: SHOWS.northCoastBeach },
  { file: 'assets/img/sister.webp', credit: owner, shows: { en: 'Playa Sosúa from the air: the turquoise bay, rows of umbrellas on the sand and the hotels of the town behind', es: 'Playa Sosúa desde el aire: la bahía turquesa, filas de sombrillas en la arena y los hoteles del pueblo detrás' } },

  // Page headers
  { file: 'assets/img/pages/services.webp', credit: SRC.cabareteHut, shows: { en: 'A hut with a palm-leaf roof on the sand of Cabarete beach', es: 'Una caseta con techo de palma sobre la arena de la playa de Cabarete' } },
  { file: 'assets/img/pages/blog.webp', credit: SRC.cabareteBeach, shows: { en: 'Cabarete Beach under a cloudy sky: the sea shining, a few walkers on the sand and palm trees behind', es: 'La playa de Cabarete bajo un cielo nublado: el mar brillante, algunos caminantes en la arena y palmeras detrás' } },

  // Blog
  { file: 'assets/img/blog/cabarete-history.webp', credit: SRC.cabaretePalms, shows: { en: 'A point full of palm trees in Cabarete, with surfers going into the water', es: 'Una punta llena de palmeras en Cabarete, con surfistas entrando al agua' } },
  { file: 'assets/img/blog/kitesurfing.webp', credit: SRC.kiteBeach, shows: { en: 'Kites resting on the sand of Kite Beach in Cabarete, with others flying over the sea', es: 'Cometas sobre la arena de Kite Beach, en Cabarete, y otras volando sobre el mar' } },
  { file: 'assets/img/blog/samana.webp', credit: SRC.cayoLevantado, place: PLACE.cayoLevantado, shows: { en: 'Tall palm trees and lounge chairs on the white sand of Cayo Levantado', es: 'Palmeras altas y tumbonas sobre la arena blanca de Cayo Levantado' } },

  // Activities
  { file: 'assets/img/activities/cabarete-beach.webp', credit: SRC.northCoastBeach, shows: SHOWS.northCoastBeach },
];

/**
 * Looks up a photo.
 * @param {string} file - Path from the site root, e.g. "assets/img/hero-poster.webp".
 * @returns {{file: string, credit: object, shows: {en: string, es: string}}} The entry.
 * @throws {Error} When the file is not listed, so no photo ships without an alt text.
 */
export function media(file) {
  const entry = MEDIA.find((m) => m.file === file);
  if (!entry) throw new Error(`No MEDIA entry for ${file}`);
  return entry;
}

/**
 * @param {string} file - Path from the site root.
 * @returns {boolean} Whether the site has this photo.
 */
export function hasPhoto(file) {
  return MEDIA.some((m) => m.file === file);
}

/**
 * The photo that stands for a page where a drawing cannot: social previews and search results.
 * @param {string} file - Path of the page's photo from the site root.
 * @returns {string} The same photo, or the home page's while it is still to take.
 * @throws {Error} When the file is on neither list.
 */
export function shareImage(file) {
  return neededPhoto(file) ? HOME_PHOTO : media(file).file;
}
