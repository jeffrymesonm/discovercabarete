/**
 * media.mjs — Every photo and video of the site: what it shows (its alt text, in both languages) and its credit.
 *
 * Owner: photos from the operator's own sites (tours, boats, whales, Playa Sosúa from the air), and
 * those of Casa Padura, which the house gave the user for the guide (December 2026).
 * Rancho El Contento: photos from the ranch's own site, shown to send people to it (the user's decision,
 * 2026-12-30). They belong to the ranch and have no free license, so the pages name it under them. If it
 * asks to take them down, put drawings in their place (src/data/photos-needed.mjs).
 * The rest come from Wikimedia Commons and Flickr, December 2026, and were taken in the place they are shown for
 * (`taken`); what has no such photo yet shows a drawing (src/data/photos-needed.mjs). The photo of
 * the hero is filed there as Cabarete, without coordinates, so its alt text says "north coast".
 * CC0 and public domain photos need no credit. Creative Commons photos that ask for one (BY, BY-SA)
 * carry `licenseUrl`: the pages then print the author and the license under them (photoNote), and the
 * About page lists them all (photoCredits). Only licenses that allow ads on the page and cropping: no NC, no ND.
 * `place`: a place worth naming next to the photo; the pages print "Photo: <place>" under it.
 */

import { neededPhoto } from './photos-needed.mjs';

/** The photo of the home page, which also stands for the pages without one when they are shared. */
const HOME_PHOTO = 'assets/img/hero-poster.webp';

const owner = { license: 'Owner' };
const casaPadura = { ...owner, author: 'Casa Padura' };
const cc0 = (url, author = null) => ({ license: 'CC0', url, author });
const pd = (url, author = null) => ({ license: 'Public domain', url, author });
const RANCH = { en: 'Rancho El Contento', es: 'Rancho El Contento' };
/** A photo of the ranch, by its file name on the ranch's site. */
const ranch = (file) => ({ license: 'Rancho El Contento', author: 'Rancho El Contento', url: `https://www.ranchoelcontento.com/wp-content/uploads/2020/10/${file}`, taken: 'Rancho El Contento' });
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
  // Page headers, activities and the pictures of the home page
  kites: taken('Cabarete', cc('BY-SA', '3.0', 'https://commons.wikimedia.org/wiki/File:Cabarete.jpg', 'Reimar Hoven')),
  kitesurfer: taken('Cabarete', cc('BY-SA', '3.0', 'https://commons.wikimedia.org/wiki/File:Kitesurfing_Cabarete.jpg', 'Loupiot77')),
  kiteFoil: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/zachd1_618/43379406150/', 'Zach Dischner')),
  kiteDusk: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/extra_chrisb/5411944542/', 'Chris Breikss')),
  kitesEvening: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/73416633@N00/340396629/', 'colros')),
  sunset: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/73416633@N00/340422841/', 'colros')),
  beachLanterns: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/stupiddingo/3886725253/', 'Stupid Dingo')),
  beachBars: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/stupiddingo/3886723761/', 'Stupid Dingo')),
  beachDay: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/stupiddingo/3887507382/', 'Stupid Dingo')),
  windsurfBoards: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/stupiddingo/3886702873/', 'Stupid Dingo')),
  windsurfSails: taken('Cabarete', cc('BY', '2.0', 'https://www.flickr.com/photos/stupiddingo/3887510840/', 'Stupid Dingo')),
  emptyBeach: taken('Cabarete', cc('BY-SA', '4.0', 'https://commons.wikimedia.org/wiki/File:Island_by_Camille_Kleinman.jpg', 'Camille Kleinman')),
  paintedPosts: taken('Cabarete', cc('BY-SA', '2.0', 'https://www.flickr.com/photos/reyperezoso/34943718553/', 'rey perezoso')),
  chickenStand: taken('Cabarete', cc('BY-SA', '2.0', 'https://www.flickr.com/photos/criminalintent/52002142117/', 'Lars Plougmann')),
  surfer: taken('Cabarete', cc('BY-SA', '2.0', 'https://www.flickr.com/photos/swellsurfcamp/7950852228/', 'Swell Surf Camp')),
  encuentro: taken('Cabarete', cc('BY-SA', '2.0', 'https://commons.wikimedia.org/wiki/File:Playa_Encuentro.jpg', 'Rock Cohen')),
  chocoCave: taken('Cabarete', cc('BY-SA', '4.0', 'https://commons.wikimedia.org/wiki/File:Cuevascabarete.jpg', 'Rafysindema')),
  chocoLagoon: taken('Cabarete', cc('BY-SA', '4.0', 'https://commons.wikimedia.org/wiki/File:Paseo_en_vote_laguna_cabarete.jpg', 'Rafysindema')),
  // Day trips and the dish of the cooking class (its place is printed next to the photo)
  dudu: taken('Cabrera', cc('BY', '2.0', 'https://www.flickr.com/photos/gosheshe/2359528937/', 'gosheshe')),
  caleton: taken('Río San Juan', cc('BY-SA', '2.0', 'https://commons.wikimedia.org/wiki/File:Playa_Rio_San_Juan_-_Caleton.jpg', 'Sacale Provecho')),
  sancocho: taken('Punta Cana', cc('BY-SA', '4.0', 'https://commons.wikimedia.org/wiki/File:Sancocho_Dominicano.jpg', 'LittleT889')),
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
  { file: 'assets/img/excursions/damajagua.webp', credit: owner, shows: { en: 'A group in helmets and life jackets in a turquoise pool of Damajagua, below a small waterfall between rock walls', es: 'Un grupo con casco y chaleco en una poza turquesa de Damajagua, al pie de un salto de agua entre paredes de roca' } },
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
  { file: 'assets/img/kite-beach.webp', credit: SRC.kiteBeach, shows: { en: 'Kites resting on the sand of Kite Beach in Cabarete, with others flying over the sea', es: 'Cometas sobre la arena de Kite Beach, en Cabarete, y otras volando sobre el mar' } },
  { file: 'assets/img/intro/1.webp', credit: SRC.emptyBeach, shows: { en: 'The wet sand of Cabarete beach reflecting the sky, with palm trees along the shore', es: 'La arena mojada de la playa de Cabarete reflejando el cielo, con palmeras a lo largo de la orilla' } },
  { file: 'assets/img/intro/2.webp', credit: SRC.beachLanterns, shows: { en: 'Restaurant tables under palm trees and lit lanterns on Cabarete beach at nightfall', es: 'Mesas de restaurante bajo palmeras y faroles encendidos en la playa de Cabarete, al caer la noche' } },
  { file: 'assets/img/intro/3.webp', credit: SRC.kitesEvening, shows: { en: 'Kites and people walking on Cabarete beach late in the afternoon', es: 'Cometas y gente paseando por la playa de Cabarete al final de la tarde' } },
  { file: 'assets/img/intro/4.webp', credit: SRC.kites, shows: { en: 'More than a dozen kites in the air over Cabarete bay, with two kitesurfers on the water', es: 'Más de una docena de cometas en el aire sobre la bahía de Cabarete, con dos kitesurfistas en el agua' } },
  { file: 'assets/img/intro/5.webp', credit: SRC.surfer, shows: { en: 'A surfer standing on a wave at Playa Encuentro', es: 'Un surfista de pie sobre una ola en Playa Encuentro' } },
  { file: 'assets/img/trail/1.webp', credit: SRC.kiteFoil, shows: { en: 'A kitesurfer crossing the sea off Cabarete under a blue and yellow kite', es: 'Un kitesurfista cruzando el mar frente a Cabarete con una cometa azul y amarilla' } },
  { file: 'assets/img/trail/2.webp', credit: SRC.beachLanterns, shows: { en: 'Restaurant tables under palm trees and lit lanterns on Cabarete beach at nightfall', es: 'Mesas de restaurante bajo palmeras y faroles encendidos en la playa de Cabarete, al caer la noche' } },
  { file: 'assets/img/trail/3.webp', credit: SRC.emptyBeach, shows: { en: 'The wet sand of Cabarete beach reflecting the sky, with palm trees along the shore', es: 'La arena mojada de la playa de Cabarete reflejando el cielo, con palmeras a lo largo de la orilla' } },
  { file: 'assets/img/trail/4.webp', credit: SRC.windsurfSails, shows: { en: 'A bather going into the sea in Cabarete, with windsurf sails on the horizon', es: 'Un bañista entrando al mar en Cabarete, con velas de windsurf en el horizonte' } },
  { file: 'assets/img/trail/5.webp', credit: SRC.paintedPosts, shows: { en: 'A sidewalk in Cabarete with hand-painted posts, parked scooters and a kitesurfing school', es: 'Una acera de Cabarete con postes pintados a mano, motores estacionados y una escuela de kitesurf' } },
  { file: 'assets/img/trail/6.webp', credit: SRC.sunset, shows: { en: 'The sun going down over the sea in Cabarete, behind palm trees and a pool', es: 'El sol poniéndose sobre el mar en Cabarete, detrás de unas palmeras y una piscina' } },
  { file: 'assets/img/trail/7.webp', credit: SRC.encuentro, shows: { en: 'A woman and a dog walking along Playa Encuentro, leaving footprints on the sand', es: 'Una mujer y un perro caminando por Playa Encuentro, dejando huellas en la arena' } },
  { file: 'assets/img/trail/8.webp', credit: SRC.kiteDusk, shows: { en: 'A kitesurfer near the shore of Cabarete at dusk', es: 'Un kitesurfista cerca de la orilla de Cabarete al anochecer' } },

  // Page headers
  { file: 'assets/img/pages/services.webp', credit: SRC.cabareteHut, shows: { en: 'A hut with a palm-leaf roof on the sand of Cabarete beach', es: 'Una caseta con techo de palma sobre la arena de la playa de Cabarete' } },
  { file: 'assets/img/pages/blog.webp', credit: SRC.cabareteBeach, shows: { en: 'Cabarete Beach under a cloudy sky: the sea shining, a few walkers on the sand and palm trees behind', es: 'La playa de Cabarete bajo un cielo nublado: el mar brillante, algunos caminantes en la arena y palmeras detrás' } },
  { file: 'assets/img/pages/eat.webp', credit: SRC.beachBars, shows: { en: 'Beach bars with lanterns between the palm trees of Cabarete, seen from the sand', es: 'Bares de playa con faroles entre las palmeras de Cabarete, vistos desde la arena' } },
  { file: 'assets/img/pages/activities.webp', credit: SRC.kites, shows: { en: 'More than a dozen kites in the air over Cabarete bay, with two kitesurfers on the water', es: 'Más de una docena de cometas en el aire sobre la bahía de Cabarete, con dos kitesurfistas en el agua' } },
  { file: 'assets/img/pages/getting-around.webp', credit: SRC.paintedPosts, shows: { en: 'A sidewalk in Cabarete with hand-painted posts, parked scooters and a kitesurfing school', es: 'Una acera de Cabarete con postes pintados a mano, motores estacionados y una escuela de kitesurf' } },
  { file: 'assets/img/pages/tips.webp', credit: SRC.sunset, shows: { en: 'The sun going down over the sea in Cabarete, behind palm trees and a pool', es: 'El sol poniéndose sobre el mar en Cabarete, detrás de unas palmeras y una piscina' } },

  // Blog
  { file: 'assets/img/blog/cabarete-history.webp', credit: SRC.cabaretePalms, shows: { en: 'A point full of palm trees in Cabarete, with surfers going into the water', es: 'Una punta llena de palmeras en Cabarete, con surfistas entrando al agua' } },
  { file: 'assets/img/blog/kitesurfing.webp', credit: SRC.kiteBeach, shows: { en: 'Kites resting on the sand of Kite Beach in Cabarete, with others flying over the sea', es: 'Cometas sobre la arena de Kite Beach, en Cabarete, y otras volando sobre el mar' } },
  { file: 'assets/img/blog/samana.webp', credit: SRC.cayoLevantado, place: PLACE.cayoLevantado, shows: { en: 'Tall palm trees and lounge chairs on the white sand of Cayo Levantado', es: 'Palmeras altas y tumbonas sobre la arena blanca de Cayo Levantado' } },
  { file: 'assets/img/blog/with-kids.webp', credit: SRC.beachDay, shows: { en: 'Cabarete beach with a parasol and loungers, people at the water’s edge and kites in the distance', es: 'La playa de Cabarete con una sombrilla y tumbonas, gente en la orilla y cometas a lo lejos' } },
  { file: 'assets/img/blog/el-choco.webp', credit: SRC.chocoLagoon, shows: { en: 'A guide poling a blue rowboat with visitors in life jackets across the Cabarete lagoon', es: 'Un guía empujando con una vara un bote azul, con visitantes en chaleco, por la laguna de Cabarete' } },
  { file: 'assets/img/blog/italian-cooking.webp', credit: casaPadura, shows: { en: 'Three smiling women of the Casa Padura team, in aprons, behind the table of the class and in front of the garden', es: 'Tres mujeres del equipo de Casa Padura, sonrientes y con delantal, detrás de la mesa de la clase y delante del jardín' } },
  { file: 'assets/img/blog/italian-cooking-kitchen.webp', credit: casaPadura, shows: { en: 'The room of the class: a wooden table with a bench, the open kitchen behind it and ivy on the wall', es: 'La sala de la clase: una mesa de madera con un banco, la cocina abierta al fondo y enredaderas en la pared' } },
  { file: 'assets/img/blog/italian-cooking-pool.webp', credit: casaPadura, shows: { en: 'The pool of Casa Padura between palm trees and the white house, with ivy up to the roof', es: 'La piscina de Casa Padura entre palmeras y la casa blanca, con enredaderas hasta el techo' } },
  { file: 'assets/img/blog/italian-cooking-table.webp', credit: casaPadura, shows: { en: 'A board with eggs, grapes and raw vegetables on the kitchen counter of Casa Padura', es: 'Una tabla con huevos, uvas y verduras crudas sobre la encimera de Casa Padura' } },
  { file: 'assets/video/casa-padura-table.mp4', credit: casaPadura, shows: { en: 'The kitchen counter of Casa Padura at Christmas, served with focaccia, eggs, salads and sauces', es: 'La encimera de Casa Padura en Navidad, servida con focaccia, huevos, ensaladas y salsas' } },
  { file: 'assets/img/blog/horse-ranch.webp', credit: ranch('DSCN7787.jpg'), place: RANCH, shows: { en: 'Riders on horseback crossing a shallow river at the foot of green hills', es: 'Un grupo a caballo cruza un río poco profundo al pie de unas lomas verdes' } },

  // Activities
  { file: 'assets/img/activities/cabarete-beach.webp', credit: SRC.northCoastBeach, shows: SHOWS.northCoastBeach },
  { file: 'assets/img/activities/kitesurf.webp', credit: SRC.kitesurfer, shows: { en: 'A kitesurfer in mid-jump, seen from below against the clouds', es: 'Un kitesurfista en pleno salto, visto desde abajo contra las nubes' } },
  { file: 'assets/img/activities/surf-encuentro.webp', credit: SRC.surfer, shows: { en: 'A surfer standing on a wave at Playa Encuentro', es: 'Un surfista de pie sobre una ola en Playa Encuentro' } },
  { file: 'assets/img/activities/el-choco.webp', credit: SRC.chocoCave, shows: { en: 'Stalactites and rock columns inside a cave of El Choco National Park', es: 'Estalactitas y columnas de roca dentro de una cueva del Parque Nacional El Choco' } },
  { file: 'assets/img/activities/paddle-windsurf.webp', credit: SRC.windsurfBoards, shows: { en: 'Windsurf boards on the sand of Cabarete, with bathers in the sea and kites overhead', es: 'Tablas de windsurf sobre la arena de Cabarete, con bañistas en el mar y cometas en el aire' } },
  { file: 'assets/img/activities/neighborhood-tour.webp', credit: SRC.chickenStand, shows: { en: 'A wooden stand that sells charcoal chicken on a Cabarete street, lit up at night', es: 'Un puesto de madera que vende pollo al carbón en una calle de Cabarete, iluminado de noche' } },
  { file: 'assets/img/activities/dominican-cooking.webp', credit: SRC.sancocho, place: { en: 'Punta Cana', es: 'Punta Cana' }, shows: { en: 'A bowl of sancocho, the Dominican stew, with corn and a side of white rice', es: 'Un plato de sancocho dominicano con mazorca y arroz blanco al lado' } },
  { file: 'assets/img/activities/italian-cooking.webp', credit: casaPadura, shows: { en: 'The long tables of Casa Padura seen from above, set for the class with boards, bowls and aprons', es: 'Las mesas largas de Casa Padura vistas desde arriba, preparadas para la clase con tablas, boles y delantales' } },
  { file: 'assets/img/activities/horse-ranch.webp', credit: ranch('91de680b-cbd3-4675-938b-95fb146f48f8.jpg'), place: RANCH, shows: { en: 'Three riders seen from behind, one after the other, on a stony river bank between green trees', es: 'Tres jinetes de espaldas, uno detrás de otro, por la orilla de piedras de un río entre árboles verdes' } },
  { file: 'assets/img/activities/laguna-dudu-playa-grande.webp', credit: SRC.dudu, shows: { en: 'Laguna Dudú: still, dark water below a rock wall covered in trees', es: 'La Laguna Dudú: agua oscura y quieta al pie de una pared de roca cubierta de árboles' } },
  { file: 'assets/img/activities/rio-san-juan.webp', credit: SRC.caleton, shows: { en: 'Playa Caletón, in Río San Juan: golden sand, turquoise water and a green cliff', es: 'Playa Caletón, en Río San Juan: arena dorada, agua turquesa y un acantilado verde' } },
];

/**
 * Looks up a photo or a video.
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

/**
 * The photos whose license asks for a credit, for the list on the About page: one entry per photo,
 * even when the site shows several crops of it.
 * @returns {object[]} Entries of MEDIA.
 */
export function photoCredits() {
  return MEDIA.filter((m, i) => m.credit.licenseUrl && MEDIA.findIndex((o) => o.credit.url === m.credit.url) === i);
}
