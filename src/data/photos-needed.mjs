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

export const PHOTOS_NEEDED = [
  { file: 'assets/img/pages/dance.webp', icon: 'dancers', size: WIDE, need: 'Gente bailando en una noche de baile de Cabarete', where: 'Cabecera de Bailar y tarjeta de las noches de baile en la portada' },
  { file: 'assets/img/pages/events.webp', icon: 'sail', size: WIDE, need: 'El Master of the Ocean o una competencia en la playa de Cabarete', where: 'Cabecera de Eventos y su tarjeta en la portada' },
  { file: 'assets/img/activities/dance-classes.webp', icon: 'dancers', size: CARD, need: 'Una clase de salsa o bachata de Salsa Bachata Cabarete', where: 'Actividades y portada' },
  { file: 'assets/img/activities/la-boca.webp', icon: 'palm', size: CARD, need: 'La desembocadura del río Yásica en La Boca', where: 'Actividades y portada' },
  { file: 'assets/img/activities/natura-market.webp', icon: 'house', size: CARD, need: 'Los puestos del Natura Market en la playa de Natura Cabana', where: 'Actividades y portada' },
  { file: 'assets/img/activities/horse-ranch.webp', icon: 'horseshoe', size: CARD, need: 'Un paseo de Rancho El Contento por la playa o el río (con permiso del rancho)', where: 'Actividades y portada' },
  { file: 'assets/img/blog/horse-ranch.webp', icon: 'horseshoe', size: WIDE, need: 'Los caballos o el grupo de Rancho El Contento (con permiso del rancho)', where: 'Artículo de Rancho El Contento' },
  { file: 'assets/img/blog/merengue-bachata.webp', icon: 'bongos', size: WIDE, need: 'Músicos o parejas bailando merengue o bachata en Cabarete', where: 'Artículo de merengue y bachata' },
  { file: 'assets/img/blog/public-transport.webp', icon: 'guagua', size: WIDE, need: 'Una guagua recogiendo gente en Cabarete', where: 'Artículo de transporte público' },
];

/**
 * Looks up a photo still to take.
 * @param {string} file - Path from the site root.
 * @returns {{file: string, icon: string, size: string, need: string, where: string}|undefined} The entry, if it is on the list.
 */
export function neededPhoto(file) {
  return PHOTOS_NEEDED.find((p) => p.file === file);
}
