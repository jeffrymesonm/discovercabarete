/**
 * photos-needed.mjs — The photos the site still needs. The site shows no photo of another place as if
 * it were Cabarete (the owner's rule, December 2026), so until there is a real one, a drawing holds
 * its place (src/icons.mjs). The build also writes this list to docs/photos-needed.md.
 *
 * When a photo arrives: save it as WebP under the name in `file`, take it off this list and add it to
 * src/data/media.mjs, saying what it shows. The pages then show it by themselves.
 * `need`, `where` and `size` are for the owner, so they are in Spanish: what to photograph, where the site
 * shows it, and its shape and size in pixels.
 */
const WIDE = 'horizontal, 1600 × 900';
const CARD = 'horizontal, 1200 × 900';
const OPENING = 'horizontal, 900 × 600';
const TALL = 'vertical, 600 × 800';

export const PHOTOS_NEEDED = [
  { file: 'assets/img/kite-beach.webp', icon: 'kite', size: TALL, need: 'Una cometa de kitesurf en el aire o en la arena de Kite Beach', where: 'Portada, tarjeta flotante «Kite Beach»' },
  { file: 'assets/img/pages/eat.webp', icon: 'plate', size: WIDE, need: 'Un plato servido en un restaurante de Cabarete', where: 'Cabecera de Comer' },
  { file: 'assets/img/pages/dance.webp', icon: 'dancers', size: WIDE, need: 'Gente bailando en una noche de baile de Cabarete', where: 'Cabecera de Bailar y tarjeta de las noches de baile en la portada' },
  { file: 'assets/img/pages/activities.webp', icon: 'kite', size: WIDE, need: 'Kitesurfistas en el agua, vistos desde la playa de Cabarete', where: 'Cabecera de Actividades' },
  { file: 'assets/img/pages/events.webp', icon: 'sail', size: WIDE, need: 'El Master of the Ocean o una competencia en la playa de Cabarete', where: 'Cabecera de Eventos y su tarjeta en la portada' },
  { file: 'assets/img/pages/getting-around.webp', icon: 'guagua', size: WIDE, need: 'Una guagua, un carrito o un motoconcho en la calle principal de Cabarete', where: 'Cabecera de Cómo moverse y su tarjeta en la portada' },
  { file: 'assets/img/pages/tips.webp', icon: 'sun', size: WIDE, need: 'Un atardecer o una vista del pueblo de Cabarete', where: 'Cabecera de Consejos y su tarjeta en la portada' },
  { file: 'assets/img/activities/dance-classes.webp', icon: 'dancers', size: CARD, need: 'Una clase de salsa o bachata de Salsa Bachata Cabarete', where: 'Actividades y portada' },
  { file: 'assets/img/activities/dominican-cooking.webp', icon: 'pot', size: CARD, need: 'Una clase de cocina dominicana o los platos que se cocinan en ella', where: 'Actividades y portada' },
  { file: 'assets/img/activities/neighborhood-tour.webp', icon: 'house', size: CARD, need: 'Una calle o un colmado de un barrio de Cabarete', where: 'Actividades y portada' },
  { file: 'assets/img/activities/laguna-dudu-playa-grande.webp', icon: 'palm', size: CARD, need: 'La Laguna Dudú o Playa Grande', where: 'Actividades y portada' },
  { file: 'assets/img/activities/kitesurf.webp', icon: 'kite', size: CARD, need: 'Una persona haciendo kitesurf en Kite Beach', where: 'Actividades y portada' },
  { file: 'assets/img/activities/surf-encuentro.webp', icon: 'surf', size: CARD, need: 'Una persona surfeando en Playa Encuentro', where: 'Actividades y portada' },
  { file: 'assets/img/activities/el-choco.webp', icon: 'cave', size: CARD, need: 'Las cuevas o la laguna del Parque Nacional El Choco', where: 'Actividades y portada' },
  { file: 'assets/img/blog/el-choco.webp', icon: 'cave', size: WIDE, need: 'Las cuevas o la laguna del Parque Nacional El Choco (otra toma)', where: 'Artículo de El Choco' },
  { file: 'assets/img/blog/merengue-bachata.webp', icon: 'bongos', size: WIDE, need: 'Músicos o parejas bailando merengue o bachata en Cabarete', where: 'Artículo de merengue y bachata' },
  { file: 'assets/img/blog/public-transport.webp', icon: 'guagua', size: WIDE, need: 'Una guagua recogiendo gente en Cabarete', where: 'Artículo de transporte público' },
  { file: 'assets/img/intro/1.webp', icon: 'palm', size: OPENING, need: 'Cualquier escena de Cabarete: playa, comida, baile, viento u olas (1 de 5)', where: 'Portada, la cometa con la que abre la página' },
  { file: 'assets/img/intro/2.webp', icon: 'plate', size: OPENING, need: 'Cualquier escena de Cabarete: playa, comida, baile, viento u olas (2 de 5)', where: 'Portada, la cometa con la que abre la página' },
  { file: 'assets/img/intro/3.webp', icon: 'dancers', size: OPENING, need: 'Cualquier escena de Cabarete: playa, comida, baile, viento u olas (3 de 5)', where: 'Portada, la cometa con la que abre la página' },
  { file: 'assets/img/intro/4.webp', icon: 'sail', size: OPENING, need: 'Cualquier escena de Cabarete: playa, comida, baile, viento u olas (4 de 5)', where: 'Portada, la cometa con la que abre la página' },
  { file: 'assets/img/intro/5.webp', icon: 'surf', size: OPENING, need: 'Cualquier escena de Cabarete: playa, comida, baile, viento u olas (5 de 5)', where: 'Portada, la cometa con la que abre la página' },
  { file: 'assets/img/trail/1.webp', icon: 'kite', size: TALL, need: 'Cualquier escena de Cabarete en vertical (1 de 8)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/2.webp', icon: 'plate', size: TALL, need: 'Cualquier escena de Cabarete en vertical (2 de 8)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/3.webp', icon: 'palm', size: TALL, need: 'Cualquier escena de Cabarete en vertical (3 de 8)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/4.webp', icon: 'sail', size: TALL, need: 'Cualquier escena de Cabarete en vertical (4 de 8)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/5.webp', icon: 'bongos', size: TALL, need: 'Cualquier escena de Cabarete en vertical (5 de 8)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/6.webp', icon: 'sun', size: TALL, need: 'Cualquier escena de Cabarete en vertical (6 de 8)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/7.webp', icon: 'surf', size: TALL, need: 'Cualquier escena de Cabarete en vertical (7 de 8)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/8.webp', icon: 'dancers', size: TALL, need: 'Cualquier escena de Cabarete en vertical (8 de 8)', where: 'Portada, las imágenes que siguen al cursor' },
];

/**
 * Looks up a photo still to take.
 * @param {string} file - Path from the site root.
 * @returns {{file: string, icon: string, size: string, need: string, where: string}|undefined} The entry, if it is on the list.
 */
export function neededPhoto(file) {
  return PHOTOS_NEEDED.find((p) => p.file === file);
}
