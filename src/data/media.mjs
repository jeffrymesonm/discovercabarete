/**
 * media.mjs — Every photo of the site: what it shows (its alt text, in both languages) and its credit.
 *
 * Owner: tour photos from the SG Caribbean site, the operator's own (never named on this site).
 * The rest are free, found through Openverse and Wikimedia Commons in December 2026: Unsplash, Pexels
 * and Pixabay refuse automated downloads or need an API key. CC0 and public domain photos need no
 * credit, and none of them shows Cabarete for sure, so no alt text says it does. Creative Commons
 * photos that ask for one (BY, BY-SA) carry `licenseUrl`: the pages then print the author and the
 * license under them (photoNote). There is no hero video: no free one fitted, so the hero is a still
 * photo (the spec's fallback).
 * `place`: where a photo was taken when it shows another place than the one named next to it; the
 * pages then print "Photo: <place>" under it, so nobody takes it for the named place.
 */

const owner = { license: 'Owner' };
const cc0 = (url, author = null) => ({ license: 'CC0', url, author });
const pd = (url, author = null) => ({ license: 'Public domain', url, author });
/** A Creative Commons license that asks for the credit, e.g. cc('BY-SA', '3.0', url, author). */
const cc = (kind, version, url, author) => ({ license: `CC ${kind} ${version}`, licenseUrl: `https://creativecommons.org/licenses/${kind.toLowerCase()}/${version}/`, url, author });

/** Sources, by the short name used below. */
const SRC = {
  northCoastBeach: cc0('https://commons.wikimedia.org/w/index.php?curid=66390160', 'tavarez88 (Pixabay)'),
  tresOjos: pd('https://commons.wikimedia.org/wiki/File:LosTresOjos.JPG', 'Swatigsood'),
  dancers: cc0('https://commons.wikimedia.org/w/index.php?curid=113216032', 'consulador (Flickr)'),
  romanaStreet: pd('https://commons.wikimedia.org/wiki/File:Street_Vendor_in_La_Romana.JPG', 'Andremet'),
  kitesFromBeach: cc0('https://commons.wikimedia.org/w/index.php?curid=110998494', 'Frayle'),
  kiteOnSand: cc0('https://commons.wikimedia.org/w/index.php?curid=26568898', 'Wilfredor'),
  bavaroSunset: cc0('https://commons.wikimedia.org/w/index.php?curid=37698286', 'Joe deSousa'),
  wave: cc0('https://commons.wikimedia.org/w/index.php?curid=62227479', 'Austin Schmid'),
  kitesOverWaves: cc0('https://www.rawpixel.com/image/6076413/img_8692'),
  kiterRiding: cc0('https://www.rawpixel.com/image/5921302/photo-image-public-domain-wave-person'),
  orangeKite: cc0('https://www.rawpixel.com/image/6112788/photo-image-public-domain-blue-orange'),
  surferTurn: cc0('https://www.rawpixel.com/image/3287229/free-photo-image-wave-surf-apparel-cc0'),
  surferStanding: cc0('https://www.rawpixel.com/image/5968579/man-surfing-waves'),
  seafoodDish: cc0('https://stocksnap.io/photo/seafood-dish-WRHZL4AVT0', 'Tim Sullivan'),
  seafoodPlatter: cc0('https://www.rawpixel.com/image/5905087/photo-image-public-domain-person-kitchen'),
  friedShrimp: cc0('https://www.rawpixel.com/image/3338600/free-photo-image-animal-bowl-buffet'),
  shrimpBowls: cc0('https://www.rawpixel.com/image/5918783/image-public-domain-kitchen-food'),
  palmsCloudy: cc0('https://stocksnap.io/photo/tropical-beach-4GIVX80H5X', 'Joe deSousa'),
  palmsBright: cc0('https://stocksnap.io/photo/tropical-beach-4ASM8GQGNN', 'Matt Moloney'),
  sunsetPalm: cc0('https://stocksnap.io/photo/tropical-beach-6M6QUT9CQS', 'Joe deSousa'),
  wideBeach: cc0('https://stocksnap.io/photo/tropical-beach-FRAT9SBXGY', 'Joe deSousa'),
  // Blog and services: the first four show Cabarete
  cabareteBeach: cc('BY', '3.0', 'https://commons.wikimedia.org/wiki/File:Cabarete_beach_-_panoramio.jpg', 'Maris Teteris'),
  cabaretePalms: cc('BY', '2.0', 'https://commons.wikimedia.org/wiki/File:Cabarete,_Dominican_Republic_(8644953576).jpg', 'Alex Proimos'),
  kiteBeach: cc('BY-SA', '2.5', 'https://commons.wikimedia.org/wiki/File:Kitebeach_at_cabarete_2.JPG', 'aroom'),
  cabareteHut: cc('BY', '3.0', 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%BE%D0%BC%D0%B8%D0%BD%D0%B8%D0%BA%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%A0%D0%B5%D1%81%D0%BF%D1%83%D0%B1%D0%BB%D0%B8%D0%BA%D0%B0_-_panoramio_(4).jpg', 'Андрей Бобровский'),
  cayoLevantado: cc('BY', '2.0', 'https://commons.wikimedia.org/wiki/File:Cayo_Levantado,_Samana,_Dominican_Republic.jpg', 'viajor'),
  guagua: cc('BY', '2.0', 'https://www.flickr.com/photos/73416633@N00/340035427', 'colros'),
};

/** Places of photos taken somewhere else than what they illustrate. */
const PLACE = {
  tresOjos: { en: 'Los Tres Ojos caves, Santo Domingo', es: 'cuevas de Los Tres Ojos, Santo Domingo' },
  laRomana: { en: 'La Romana, Dominican Republic', es: 'La Romana, República Dominicana' },
  cayoLevantado: { en: 'Cayo Levantado, Samaná', es: 'Cayo Levantado, Samaná' },
  northCoast: { en: 'north coast', es: 'costa norte' },
};

const SHOWS = {
  tresOjos: { en: 'A turquoise lagoon inside the Los Tres Ojos caves in Santo Domingo', es: 'Una laguna turquesa dentro de las cuevas de Los Tres Ojos, en Santo Domingo' },
  northCoastBeach: { en: 'Bathers in the sea on a palm-lined beach of the Dominican north coast', es: 'Bañistas en el mar de una playa con palmeras en la costa norte dominicana' },
  dancers: { en: 'Dancers in Dominican folk dresses in the colors of the flag', es: 'Bailarinas con trajes típicos dominicanos en los colores de la bandera' },
  romanaStreet: { en: 'A street vendor’s green stall in La Romana, Dominican Republic', es: 'El puesto verde de un vendedor callejero en La Romana, República Dominicana' },
  kitesOverWaves: { en: 'Kitesurfers flying above the waves', es: 'Kitesurfistas volando sobre las olas' },
  seafoodPlatter: { en: 'A seafood platter with lobster and shrimp', es: 'Una bandeja de mariscos con langosta y camarones' },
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
  { file: 'assets/img/kite-beach.webp', credit: SRC.orangeKite, shows: { en: 'An orange kitesurfing kite against a blue sky', es: 'Una cometa de kitesurf naranja contra el cielo azul' } },
  { file: 'assets/img/sister.webp', credit: owner, shows: { en: 'Playa Sosúa from the air: the turquoise bay, rows of umbrellas on the sand and the hotels of the town behind', es: 'Playa Sosúa desde el aire: la bahía turquesa, filas de sombrillas en la arena y los hoteles del pueblo detrás' } },
  { file: 'assets/img/intro/1.webp', credit: SRC.palmsBright, shows: { en: 'Palm trees on a white-sand beach with turquoise water', es: 'Palmeras en una playa de arena blanca con agua turquesa' } },
  { file: 'assets/img/intro/2.webp', credit: SRC.friedShrimp, shows: { en: 'A plate of fried shrimp on a restaurant table', es: 'Un plato de camarones fritos en la mesa de un restaurante' } },
  { file: 'assets/img/intro/3.webp', credit: SRC.dancers, shows: SHOWS.dancers },
  { file: 'assets/img/intro/4.webp', credit: SRC.kitesOverWaves, shows: SHOWS.kitesOverWaves },
  { file: 'assets/img/intro/5.webp', credit: SRC.surferTurn, shows: { en: 'A surfer turning on a breaking wave', es: 'Un surfista girando en una ola que rompe' } },
  { file: 'assets/img/trail/1.webp', credit: SRC.kiteOnSand, shows: { en: 'A kite on the sand of a beach', es: 'Una cometa sobre la arena de una playa' } },
  { file: 'assets/img/trail/2.webp', credit: SRC.seafoodDish, shows: { en: 'A seafood dish with shrimp', es: 'Un plato de mariscos con camarones' } },
  { file: 'assets/img/trail/3.webp', credit: SRC.palmsCloudy, shows: { en: 'Palm trees along a beach under clouds', es: 'Palmeras a lo largo de una playa bajo las nubes' } },
  { file: 'assets/img/trail/4.webp', credit: SRC.kiterRiding, shows: { en: 'A kitesurfer riding through the spray', es: 'Un kitesurfista avanzando entre la espuma' } },
  { file: 'assets/img/trail/5.webp', credit: SRC.seafoodPlatter, shows: SHOWS.seafoodPlatter },
  { file: 'assets/img/trail/6.webp', credit: SRC.bavaroSunset, shows: { en: 'Palm trees and thatched umbrellas on a beach in Bávaro at sunset', es: 'Palmeras y sombrillas de guano en una playa de Bávaro al atardecer' } },
  { file: 'assets/img/trail/7.webp', credit: SRC.wave, shows: { en: 'A turquoise wave breaking', es: 'Una ola turquesa rompiendo' } },
  { file: 'assets/img/trail/8.webp', credit: SRC.dancers, shows: SHOWS.dancers },

  // Page headers
  { file: 'assets/img/pages/eat.webp', credit: SRC.seafoodPlatter, shows: SHOWS.seafoodPlatter },
  { file: 'assets/img/pages/dance.webp', credit: SRC.dancers, shows: SHOWS.dancers },
  { file: 'assets/img/pages/activities.webp', credit: SRC.kitesFromBeach, shows: { en: 'Kitesurfers on the water, seen from the beach', es: 'Kitesurfistas en el agua, vistos desde la playa' } },
  { file: 'assets/img/pages/events.webp', credit: SRC.kitesOverWaves, shows: SHOWS.kitesOverWaves },
  { file: 'assets/img/pages/getting-around.webp', credit: SRC.romanaStreet, shows: SHOWS.romanaStreet, place: PLACE.laRomana },
  { file: 'assets/img/pages/services.webp', credit: SRC.cabareteHut, shows: { en: 'A hut with a palm-leaf roof on the sand of Cabarete beach', es: 'Una caseta con techo de palma sobre la arena de la playa de Cabarete' } },
  { file: 'assets/img/pages/tips.webp', credit: SRC.sunsetPalm, shows: { en: 'Sunset over the sea behind a palm tree', es: 'Atardecer sobre el mar detrás de una palmera' } },
  { file: 'assets/img/pages/blog.webp', credit: SRC.cabareteBeach, shows: { en: 'Cabarete Beach under a cloudy sky: the sea shining, a few walkers on the sand and palm trees behind', es: 'La playa de Cabarete bajo un cielo nublado: el mar brillante, algunos caminantes en la arena y palmeras detrás' } },

  // Blog
  { file: 'assets/img/blog/cabarete-history.webp', credit: SRC.cabaretePalms, shows: { en: 'A point full of palm trees in Cabarete, with surfers going into the water', es: 'Una punta llena de palmeras en Cabarete, con surfistas entrando al agua' } },
  { file: 'assets/img/blog/kitesurfing.webp', credit: SRC.kiteBeach, shows: { en: 'Kites resting on the sand of Kite Beach in Cabarete, with others flying over the sea', es: 'Cometas sobre la arena de Kite Beach, en Cabarete, y otras volando sobre el mar' } },
  { file: 'assets/img/blog/el-choco.webp', credit: SRC.tresOjos, shows: SHOWS.tresOjos, place: PLACE.tresOjos },
  { file: 'assets/img/blog/merengue-bachata.webp', credit: SRC.dancers, shows: SHOWS.dancers },
  { file: 'assets/img/blog/samana.webp', credit: SRC.cayoLevantado, place: PLACE.cayoLevantado, shows: { en: 'Tall palm trees and lounge chairs on the white sand of Cayo Levantado', es: 'Palmeras altas y tumbonas sobre la arena blanca de Cayo Levantado' } },
  { file: 'assets/img/blog/public-transport.webp', credit: SRC.guagua, place: PLACE.northCoast, shows: { en: 'People getting into a white guagua, with two motorbikes parked in front', es: 'Gente subiendo a una guagua blanca, con dos motos estacionadas delante' } },

  // Activities
  { file: 'assets/img/activities/dance-classes.webp', credit: cc0('https://commons.wikimedia.org/wiki/File:Bachata_dip.jpg', 'Salsauom'), shows: { en: 'A couple dancing bachata in a studio with mirrors', es: 'Una pareja bailando bachata en un estudio con espejos' }, place: { en: 'a dance studio in another city', es: 'un estudio de baile de otra ciudad' } },
  { file: 'assets/img/activities/dominican-cooking.webp', credit: SRC.shrimpBowls, shows: { en: 'Bowls of peeled shrimp ready to cook', es: 'Tazones de camarones pelados listos para cocinar' } },
  { file: 'assets/img/activities/neighborhood-tour.webp', credit: SRC.romanaStreet, shows: SHOWS.romanaStreet, place: PLACE.laRomana },
  { file: 'assets/img/activities/laguna-dudu-playa-grande.webp', credit: SRC.wideBeach, shows: { en: 'A wide beach under a blue sky with white clouds', es: 'Una playa amplia bajo un cielo azul con nubes blancas' } },
  { file: 'assets/img/activities/kitesurf.webp', credit: SRC.kiteOnSand, shows: { en: 'A kite on the sand and kitesurfers out at sea', es: 'Una cometa sobre la arena y kitesurfistas en el mar' } },
  { file: 'assets/img/activities/surf-encuentro.webp', credit: SRC.surferStanding, shows: { en: 'A surfer standing up on a small wave', es: 'Un surfista de pie sobre una ola pequeña' } },
  { file: 'assets/img/activities/el-choco.webp', credit: SRC.tresOjos, shows: SHOWS.tresOjos, place: PLACE.tresOjos },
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
