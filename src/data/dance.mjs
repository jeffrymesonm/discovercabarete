/**
 * dance.mjs — The weekly dance nights and their venues.
 *
 * The nights and venues come from the user (2026-12-20), who also confirmed which business each
 * name is. Each description says only what its web source says: no hours or cover charges.
 */

const USER = { by: 'user', checked: '2026-12-20' };

export const VENUES = [
  {
    id: 'ojo-club',
    name: 'Ojo Club',
    description: {
      en: 'A bar in Cabarete known for its DJs and karaoke nights, open until the early morning.',
      es: 'Un bar de Cabarete conocido por sus DJ y sus noches de karaoke, abierto hasta la madrugada.',
    },
    sources: [
      { url: 'https://www.fodors.com/world/caribbean/dominican-republic/north-coast/places/cabarete/things-to-do/nightlife', checked: '2026-12-20' },
      USER,
    ],
  },
  {
    id: 'novus-beach',
    name: 'Novus Beach',
    description: {
      en: 'A restaurant on the beach in Cabarete, with seafood on the menu.',
      es: 'Un restaurante en la playa de Cabarete, con pescados y mariscos en la carta.',
    },
    sources: [{ url: 'https://wanderlog.com/place/details/10528157/novus-beach', checked: '2026-12-20' }, USER],
  },
  {
    id: 'ultra-infinity',
    name: 'Ultra Infinity Hotel',
    description: {
      en: 'A hotel in Cabarete with a restaurant and karaoke.',
      es: 'Un hotel de Cabarete con restaurante y karaoke.',
    },
    sources: [{ url: 'https://www.hotels.com/ho3908883808/', checked: '2026-12-20' }, USER],
  },
];

/** Dance nights by weekday (0 = Sunday), Tuesday to Friday. */
export const NIGHTS = [
  { day: 2, venue: 'ojo-club' },
  { day: 3, venue: 'novus-beach' },
  { day: 4, venue: 'novus-beach' },
  { day: 5, venue: 'ultra-infinity' },
];

/** Weekday names, Sunday first. */
export const DAY_NAMES = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
};
