/**
 * dance.mjs — The weekly dance nights and their venues.
 *
 * The nights and venues come from the user (2026-12-20), who also confirmed which business each
 * name is. Each description says only what its web sources (read 2026-12-20) say: no hours or
 * cover charges. `map` is its Google Maps search (src/maps.mjs), opened on 2026-12-22. Fodor's and Hotels.com could not be read that day, so they are not used.
 */

const USER = { by: 'user', checked: '2026-12-20' };

export const VENUES = [
  {
    id: 'ojo-club',
    name: 'Ojo Club',
    map: 'Ojo Club Cabarete',
    description: {
      en: 'A beachfront bar, restaurant and club in Cabarete, with tapas from around the world and strong cocktails.',
      es: 'Un bar, restaurante y club frente al mar en Cabarete, con tapas de todo el mundo y cócteles fuertes.',
    },
    sources: [
      { url: 'https://restaurantguru.com/Cabarete', checked: '2026-12-20' },
      { url: 'https://drrevealed.com/blog/food-drink/best-restaurants-in-cabarete-2026-top-places-to-eat-drink', checked: '2026-12-20' },
      USER,
    ],
  },
  {
    id: 'novus-beach',
    name: 'Novus Beach',
    map: 'Novus Beach Sports bar Cabarete',
    description: {
      en: 'A restaurant right on Cabarete beach that mixes American and Caribbean flavors, with fresh seafood and local dishes.',
      es: 'Un restaurante sobre la arena de la playa de Cabarete que mezcla sabores americanos y caribeños, con mariscos frescos y platos locales.',
    },
    sources: [{ url: 'https://wanderlog.com/place/details/10528157/novus-beach', checked: '2026-12-20' }, USER],
  },
  {
    id: 'ultra-infinity',
    name: 'Ultra Infinity Hotel',
    map: 'Ultra Infinity Hotel Cabarete',
    description: {
      en: 'A beachfront hotel in Cabarete. Its restaurant, by the pools and overlooking the sea, serves American-Caribbean food and cocktails, with live music now and then.',
      es: 'Un hotel frente al mar en Cabarete. Su restaurante, junto a las piscinas y con vista al mar, sirve comida americana y caribeña y cócteles, con música en vivo de vez en cuando.',
    },
    sources: [
      { url: 'https://joinpearl.co/restaurants/cabarete/ultra-infinity-restaurant-ultra-infinity-hotel', checked: '2026-12-20' },
      { url: 'https://www.enprimeurclub.com/restaurants/ultra-infinity-restaurant-ultra-infinity-hotel-cabarete', checked: '2026-12-20' },
      USER,
    ],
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
