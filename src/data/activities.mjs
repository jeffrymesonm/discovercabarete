/**
 * activities.mjs — Things to do in and around Cabarete.
 *
 * "bookable" are the four the user will sell (2026-12-20), which carry "Booking opens soon", and the
 * dance classes, the option the user chose (2026-12-23): they have a "booking", the teacher's own
 * site, which also has the prices. The others are general information, with no prices, schedules or
 * named schools.
 * Photo alt texts live in media.mjs, next to the file they describe.
 */

const USER = { by: 'user', checked: '2026-12-20' };
const GODR_CABARETE = { url: 'https://www.godominicanrepublic.com/destinations/cabarete', checked: '2026-12-20' };
const HOSTELWORLD = { url: 'https://www.hostelworld.com/blog/?p=1306807', checked: '2026-12-20' };
const DOMINICAN_ABROAD = { url: 'https://www.dominicanabroad.com/things-to-do-in-cabarete-travel/', checked: '2026-12-20' };

export const ACTIVITIES = [
  {
    id: 'dance-classes',
    bookable: true,
    booking: { site: 'Salsa Bachata Cabarete', url: { en: 'https://salsabachatacabarete.com/index-en.html', es: 'https://salsabachatacabarete.com/' } },
    name: { en: 'Dance classes', es: 'Clases de baile' },
    body: {
      en: 'Private classes of Dominican bachata, salsa and merengue with Fraimy Pérez, a Dominican teacher who lives in Cabarete. Beginners are welcome and you don’t need a partner. You agree on the day and the place by WhatsApp: a meeting point in town or, when possible, your hotel.',
      es: 'Clases privadas de bachata dominicana, salsa y merengue con Fraimy Pérez, instructor dominicano que vive en Cabarete. Puedes empezar desde cero y venir sin pareja. El día y el lugar se acuerdan por WhatsApp: un punto de encuentro en el pueblo o, cuando se puede, tu hotel.',
    },
    photo: { src: 'assets/img/activities/dance-classes.webp' },
    sources: [{ by: 'user', checked: '2026-12-23' }, { url: 'https://salsabachatacabarete.com/', checked: '2026-12-23' }],
  },
  {
    id: 'dominican-cooking',
    bookable: true,
    name: { en: 'Dominican cooking', es: 'Cocina dominicana' },
    body: {
      en: 'Learn to cook Dominican dishes, the everyday food of the country you are visiting.',
      es: 'Aprende a cocinar platos dominicanos, la comida de todos los días del país que estás visitando.',
    },
    photo: { src: 'assets/img/activities/dominican-cooking.webp' },
    sources: [USER],
  },
  {
    id: 'neighborhood-tour',
    bookable: true,
    name: { en: 'Neighborhood tour', es: 'Tour por el barrio' },
    body: {
      en: 'Get to know a local neighborhood of Cabarete, beyond the beach and the main street.',
      es: 'Conoce un barrio local de Cabarete, más allá de la playa y la calle principal.',
    },
    photo: { src: 'assets/img/activities/neighborhood-tour.webp' },
    sources: [USER],
  },
  {
    id: 'laguna-dudu-playa-grande',
    bookable: true,
    name: { en: 'Laguna Dudú and Playa Grande', es: 'Laguna Dudú y Playa Grande' },
    body: {
      en: 'Laguna Dudú, in Cabrera, is a series of turquoise freshwater lagoons surrounded by caves and forest, where you can swim, kayak or take the zipline into the deepest lagoon. Playa Grande, about an hour away, is a wide Atlantic beach backed by cliffs and forest.',
      es: 'La Laguna Dudú, en Cabrera, es una serie de lagunas de agua dulce color turquesa rodeadas de cuevas y bosque, donde puedes nadar, remar en kayak o tirarte en tirolina a la laguna más profunda. Playa Grande, a una hora de allí, es una playa amplia del Atlántico con acantilados y bosque detrás.',
    },
    photo: { src: 'assets/img/activities/laguna-dudu-playa-grande.webp' },
    sources: [
      USER,
      { url: 'https://www.godominicanrepublic.com/things-to-do/laguna-dudu', checked: '2026-12-20' },
      { url: 'https://www.godominicanrepublic.com/destinations/cabrera', checked: '2026-12-20' },
      { by: 'internal', note: 'sgcaribbeantransfertours rio-san-juan.html (Playa Grande)', checked: '2026-12-20' },
    ],
  },
  {
    id: 'whale-watching',
    bookable: true,
    name: { en: 'Whale watching', es: 'Avistamiento de ballenas' },
    body: {
      en: 'Every year humpback whales migrate to Samaná Bay, and whale-watching trips run there from January to March.',
      es: 'Cada año las ballenas jorobadas migran a la bahía de Samaná, y allí salen las excursiones para verlas de enero a marzo.',
    },
    photo: { src: 'assets/img/activities/whale-watching.webp' },
    sources: [USER, { url: 'https://www.godominicanrepublic.com/destinations/samana', checked: '2026-12-20' }],
  },
  {
    id: 'kitesurf',
    bookable: false,
    name: { en: 'Kitesurfing at Kite Beach', es: 'Kitesurf en Kite Beach' },
    body: {
      en: 'Cabarete is a world-renowned kitesurfing spot. Kite Beach, just west of town, is lined with schools that teach beginners, and watching the kiters in the afternoon wind costs nothing.',
      es: 'Cabarete es un lugar de kitesurf famoso en todo el mundo. Kite Beach, justo al oeste del pueblo, está llena de escuelas que enseñan a principiantes, y ver a los kiters con el viento de la tarde no cuesta nada.',
    },
    photo: { src: 'assets/img/activities/kitesurf.webp' },
    sources: [GODR_CABARETE, HOSTELWORLD, DOMINICAN_ABROAD],
  },
  {
    id: 'surf-encuentro',
    bookable: false,
    name: { en: 'Surfing at Playa Encuentro', es: 'Surf en Playa Encuentro' },
    body: {
      en: 'Playa Encuentro, a few minutes from town, has reef breaks for surfers of every level and is a good beach to learn. Go in the morning, before the wind picks up.',
      es: 'Playa Encuentro, a pocos minutos del pueblo, tiene olas de arrecife para surfistas de todos los niveles y es buena para aprender. Ve por la mañana, antes de que suba el viento.',
    },
    photo: { src: 'assets/img/activities/surf-encuentro.webp' },
    sources: [GODR_CABARETE, HOSTELWORLD, DOMINICAN_ABROAD],
  },
  {
    id: 'el-choco',
    bookable: false,
    name: { en: 'El Choco National Park', es: 'Parque Nacional El Choco' },
    body: {
      en: 'On the edge of town, with caves and freshwater pools to swim in, a lagoon and trails. Guides wait at the entrances, the caves charge small entry fees, and sturdy shoes help on the way down.',
      es: 'A la orilla del pueblo, con cuevas y pozas de agua dulce para nadar, una laguna y senderos. En las entradas esperan guías, las cuevas cobran una entrada pequeña y conviene llevar calzado firme para bajar.',
    },
    photo: { src: 'assets/img/activities/el-choco.webp' },
    sources: [GODR_CABARETE, HOSTELWORLD, DOMINICAN_ABROAD],
  },
  {
    id: 'cabarete-beach',
    bookable: false,
    name: { en: 'Cabarete beach', es: 'La playa de Cabarete' },
    body: {
      en: 'The main beach is lined with kite schools, and many of the town’s restaurants sit right on the sand.',
      es: 'La playa principal está llena de escuelas de kite, y muchos de los restaurantes del pueblo están sobre la arena.',
    },
    photo: { src: 'assets/img/activities/cabarete-beach.webp' },
    sources: [HOSTELWORLD, { url: 'https://drrevealed.com/blog/food-drink/best-restaurants-in-cabarete-2026-top-places-to-eat-drink', checked: '2026-12-20' }],
  },
  {
    id: 'dance',
    bookable: false,
    page: 'dance',
    name: { en: 'Dancing', es: 'Bailar' },
    body: {
      en: 'Dance nights from Tuesday to Friday at Ojo Club, Novus Beach and Ultra Infinity Hotel.',
      es: 'Noches de baile de martes a viernes en Ojo Club, Novus Beach y Ultra Infinity Hotel.',
    },
    sources: [USER],
  },
];
