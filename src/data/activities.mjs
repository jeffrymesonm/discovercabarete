/**
 * activities.mjs — Things to do in and around Cabarete.
 *
 * "bookable" are the four the user will sell (2026-12-20), which carry "Booking opens soon", and the
 * dance classes, the option the user chose (2026-12-23): they have a "booking", the teacher's own
 * site, which also has the prices. So does the Italian cooking class (2026-12-29), booked on Elsa's
 * WhatsApp, the only one the guide gives (COOKING_WHATSAPP, in site.mjs); its price is written here because the user gave it. And the rides of
 * Rancho El Contento (2026-12-30), booked with the ranch, with the lowest price of its own list, because the
 * user asked for the ranch's information. The others are general information, with no prices or named schools: those in town and, with "trip", the day trips.
 *
 * - "glance": where it is, when to go and what it costs, for the list at the top of the page and in
 *   its JSON-LD. Distances and driving times: OpenStreetMap, from the center of Cabarete.
 * - "excursion": it is one of the guide's excursions, by id. Its photo and its price come from
 *   there, so no price is written here.
 * - "post": the article that tells more, by id.
 * Photo alt texts live in media.mjs, next to the file they describe.
 */

const USER = { by: 'user', checked: '2026-12-20' };
const GODR_CABARETE = { url: 'https://www.godominicanrepublic.com/destinations/cabarete', checked: '2026-12-20' };
const HOSTELWORLD = { url: 'https://www.hostelworld.com/blog/?p=1306807', checked: '2026-12-20' };
const DOMINICAN_ABROAD = { url: 'https://www.dominicanabroad.com/things-to-do-in-cabarete-travel/', checked: '2026-12-20' };

const checked = '2026-12-27';
const OSM = { url: 'https://www.openstreetmap.org/directions', checked };
const WIKIVOYAGE = { url: 'https://en.wikivoyage.org/wiki/Cabarete', checked };
const GODR_BEACH = { url: 'https://www.godominicanrepublic.com/things-to-do/playa-cabarete', checked };
const DRR_BEACHES = { url: 'https://drrevealed.com/blog/beaches/best-beaches-near-cabarete-ultimate-2026-guide-to-dominican-coast', checked };
const EXPLORAS_PP = { url: 'https://www.exploras.do/things-to-do/puerto-plata', checked };

export const ACTIVITIES = [
  {
    id: 'kitesurf',
    bookable: false,
    name: { en: 'Kitesurfing at Kite Beach', es: 'Kitesurf en Kite Beach' },
    body: {
      en: 'Cabarete is a world-renowned kitesurfing spot. Kite Beach, just west of town, is lined with schools that teach beginners, and watching the kiters in the afternoon wind costs nothing.',
      es: 'Cabarete es un lugar de kitesurf famoso en todo el mundo. Kite Beach, justo al oeste del pueblo, está llena de escuelas que enseñan a principiantes, y ver a los kiters con el viento de la tarde no cuesta nada.',
    },
    glance: {
      where: { en: 'Kite Beach, just west of town', es: 'Kite Beach, justo al oeste del pueblo' },
      when: { en: 'In the afternoon, with the wind', es: 'Por la tarde, con el viento' },
      cost: { en: 'Free to watch; lessons are paid', es: 'Mirar es gratis; las clases se pagan' },
    },
    post: 'kitesurf-guide',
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
    glance: {
      where: { en: '6 km from town, 10 minutes by car', es: 'A 6 km del pueblo, 10 minutos en carro' },
      when: { en: 'Early morning, before the wind', es: 'Temprano, antes del viento' },
      cost: { en: 'The beach is free; lessons are paid', es: 'La playa es gratis; las clases se pagan' },
    },
    post: 'surfing',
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
    glance: {
      where: { en: 'On the edge of town', es: 'A la orilla del pueblo' },
      when: { en: 'About an hour and a half in the caves', es: 'Cerca de hora y media en las cuevas' },
      cost: { en: 'Small entry fee, with a guide', es: 'Entrada pequeña, con guía' },
    },
    post: 'el-choco',
    photo: { src: 'assets/img/activities/el-choco.webp' },
    sources: [GODR_CABARETE, HOSTELWORLD, DOMINICAN_ABROAD],
  },
  {
    id: 'cabarete-beach',
    bookable: false,
    name: { en: 'Cabarete beach', es: 'La playa de Cabarete' },
    body: {
      en: 'The main beach is a long bay in front of the town. Swim on the eastern side, near the restaurants, many of them right on the sand, and leave the west to the windsurfers and the kites. The water is calmest in the morning.',
      es: 'La playa principal es una bahía larga frente al pueblo. Báñate del lado este, cerca de los restaurantes, muchos de ellos sobre la arena, y deja el oeste para el windsurf y las cometas. El agua está más tranquila por la mañana.',
    },
    glance: {
      where: { en: 'In the center of town', es: 'En el centro del pueblo' },
      when: { en: 'Morning for calm water, evening for dinner', es: 'Por la mañana el agua está más tranquila; de noche, para cenar' },
      cost: { en: 'Free', es: 'Gratis' },
    },
    photo: { src: 'assets/img/activities/cabarete-beach.webp' },
    sources: [HOSTELWORLD, { url: 'https://drrevealed.com/blog/food-drink/best-restaurants-in-cabarete-2026-top-places-to-eat-drink', checked: '2026-12-20' }, GODR_BEACH,
      { url: 'https://drrevealed.com/blog/beaches/best-beaches-near-sos-a-2026-ultimate-beach-guide-top-picks', checked }],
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
    glance: {
      where: { en: 'In town', es: 'En el pueblo' },
      when: { en: 'Tuesday to Friday, at night', es: 'De martes a viernes, de noche' },
      cost: { en: 'Depends on the place', es: 'Depende del local' },
    },
    sources: [USER],
  },
  {
    id: 'paddle-windsurf',
    bookable: false,
    name: { en: 'Paddleboarding and windsurfing', es: 'Paddleboard y windsurf' },
    body: {
      en: 'Two more ways to be on the water. On days without wind, the sea inside the reef is flat enough for a paddleboard. When the wind comes, Cabarete Bay is the place for windsurfing, the sport that made the town known before the kites arrived.',
      es: 'Dos formas más de estar en el agua. Los días sin viento, el mar dentro del arrecife queda plano y sirve para el paddleboard. Cuando sopla, la bahía de Cabarete es el sitio del windsurf, el deporte que dio a conocer el pueblo antes de que llegaran las cometas.',
    },
    glance: {
      where: { en: 'Cabarete Bay', es: 'La bahía de Cabarete' },
      when: { en: 'Paddleboard without wind, windsurf with it', es: 'Paddleboard sin viento, windsurf con viento' },
      cost: { en: 'Rentals and lessons are paid', es: 'El alquiler y las clases se pagan' },
    },
    photo: { src: 'assets/img/activities/paddle-windsurf.webp' },
    sources: [WIKIVOYAGE, GODR_BEACH, { url: 'https://cabaretedr.com/cabarete/history/', checked: '2026-12-22' }],
  },
  {
    id: 'la-boca',
    bookable: false,
    name: { en: 'La Boca, where the river meets the sea', es: 'La Boca, donde el río llega al mar' },
    body: {
      en: 'East of town, the Yásica river runs into the ocean. People swim on the river side, and small places grill fish by the water. The last stretch is sand and puddles, so go by motorcycle or in a high vehicle. On Sundays many Dominican families come.',
      es: 'Al este del pueblo, el río Yásica desemboca en el mar. La gente se baña del lado del río, y hay sitios sencillos que asan pescado junto al agua. El último tramo es de arena y charcos, así que ve en moto o en un vehículo alto. Los domingos vienen muchas familias dominicanas.',
    },
    glance: {
      where: { en: 'About 15 minutes from town', es: 'A unos 15 minutos del pueblo' },
      when: { en: 'Sunday is the lively day', es: 'El domingo es el día más animado' },
      cost: { en: 'Free', es: 'Gratis' },
    },
    photo: { src: 'assets/img/activities/la-boca.webp' },
    sources: [{ ...DOMINICAN_ABROAD, checked }, DRR_BEACHES],
  },
  {
    id: 'natura-market',
    bookable: false,
    name: { en: 'Natura Market', es: 'Natura Market' },
    body: {
      en: 'Once a month, the beach in front of the Natura Cabana hotel turns into a market. The stalls sell jewelry, soap, honey, sauces, second-hand clothes and art, by makers from here and abroad.',
      es: 'Una vez al mes, la playa frente al hotel Natura Cabana se convierte en un mercado. Los puestos venden joyas, jabones, miel, salsas, ropa de segunda mano y arte, hechos por gente de aquí y de fuera.',
    },
    glance: {
      where: { en: 'On the beach at Natura Cabana', es: 'En la playa de Natura Cabana' },
      when: { en: 'First Sunday of the month, 10:30 AM to 3 PM', es: 'Primer domingo del mes, de 10:30 AM a 3 PM' },
      cost: { en: 'Only what you buy', es: 'Solo lo que compres' },
    },
    photo: { src: 'assets/img/activities/natura-market.webp' },
    sources: [{ url: 'https://naturacabana.com/natura-market-cabarete/', checked }],
  },
  {
    id: 'damajagua',
    bookable: false,
    trip: true,
    excursion: 'damajagua',
    post: 'damajagua',
    name: { en: 'The 27 waterfalls of Damajagua', es: 'Los 27 Charcos de Damajagua' },
    body: {
      en: 'You walk up a forested canyon with a guide and come back down through the river, sliding and jumping from pool to pool. There are routes of 7, 12 and 27 waterfalls. Helmet, life jacket and guide are compulsory; the jumps are not. The minimum age is 12.',
      es: 'Subes a pie por un cañón de bosque con un guía y bajas por el río, resbalando y saltando de charco en charco. Hay rutas de 7, 12 y 27 saltos. El casco, el chaleco y el guía son obligatorios; los saltos, no. La edad mínima es de 12 años.',
    },
    glance: {
      where: { en: 'Near Imbert, 70 km, about 1 h 20 by car', es: 'Cerca de Imbert, a 70 km, 1 h 20 en carro' },
      when: { en: 'In the morning; the last tour leaves at 3 PM', es: 'Por la mañana; el último tour sale a las 3 PM' },
    },
    sources: [
      { url: 'https://www.exploras.do/blog/27-charcos-de-damajagua-waterfalls-guide', checked },
      { url: 'https://www.godominicanrepublic.com/things-to-do/27-charcos-de-damajagua', checked },
      OSM,
      { by: 'user', checked },
    ],
  },
  {
    id: 'puerto-plata',
    bookable: false,
    trip: true,
    excursion: 'city-tour',
    name: { en: 'Puerto Plata: the fort, the amber and the old town', es: 'Puerto Plata: la fortaleza, el ámbar y el centro antiguo' },
    body: {
      en: 'The old port city has a fort finished in 1577, an amber museum in a restored mansion and streets of wooden houses around the central park. Umbrella Street and the pink Paseo de Doña Blanca are free to walk. Most of it fits in half a day.',
      es: 'La vieja ciudad portuaria tiene una fortaleza terminada en 1577, un museo del ámbar en una mansión restaurada y calles de casas de madera alrededor del parque central. Pasear por la calle de las Sombrillas y el Paseo de Doña Blanca es gratis. Casi todo cabe en medio día.',
    },
    glance: {
      where: { en: '39 km, about 50 minutes by car', es: 'A 39 km, unos 50 minutos en carro' },
      when: { en: 'Tuesday to Saturday, when the museums open', es: 'De martes a sábado, cuando abren los museos' },
    },
    sources: [EXPLORAS_PP, { url: 'https://www.ambermuseum.com/', checked }, { url: 'https://en.wikivoyage.org/wiki/Puerto_Plata', checked }, OSM],
  },
  {
    id: 'cayo-arena',
    bookable: false,
    trip: true,
    excursion: 'punta-rusia',
    name: { en: 'Cayo Arena, a sandbar in the sea', es: 'Cayo Arena, un banco de arena en el mar' },
    body: {
      en: 'A boat takes you from Punta Rusia to a tiny island of sand with coral all around it, where you snorkel among fish in shallow water. It is also called Cayo Paraíso, or Paradise Island.',
      es: 'Un barco te lleva desde Punta Rusia hasta una islita de arena rodeada de coral, donde haces snorkel entre peces en agua poco profunda. También la llaman Cayo Paraíso.',
    },
    glance: {
      where: { en: 'Off Punta Rusia, on the coast to the west', es: 'Frente a Punta Rusia, en la costa hacia el oeste' },
      when: { en: 'Full day, 8:00 AM to 5:30 PM', es: 'Día completo, de 8:00 AM a 5:30 PM' },
    },
    sources: [{ url: 'https://www.godominicanrepublic.com/things-to-do/cayo-arena', checked }],
  },
  {
    id: 'horseback',
    bookable: false,
    trip: true,
    excursion: 'horseback',
    name: { en: 'Horseback riding on the beach', es: 'Paseo a caballo por la playa' },
    body: {
      en: 'An hour and a half on horseback through the countryside and along the sand, until the horses walk into the sea. It is shared with other visitors, and they pick you up at your hotel.',
      es: 'Hora y media a caballo por el campo y por la arena, hasta que los caballos entran en el mar. Se comparte con otros visitantes, y te recogen en tu hotel.',
    },
    glance: {
      where: { en: 'Pickup at your hotel in Cabarete', es: 'Recogida en tu hotel de Cabarete' },
      when: { en: '1 h 30 ride', es: 'Paseo de 1 h 30' },
    },
    sources: [{ by: 'internal', note: 'sgcaribbeantransfertours llms.txt + excursions.html', checked: '2026-12-20' }],
  },
  {
    id: 'catamaran',
    bookable: false,
    trip: true,
    excursion: 'catamaran',
    name: { en: 'A private catamaran', es: 'Un catamarán privado' },
    body: {
      en: 'Four hours at sea with only your group on board, with snorkeling included. The price is for the whole boat, so it makes sense for a large family or a group of friends. It leaves from Sosúa beach.',
      es: 'Cuatro horas en el mar con solo tu grupo a bordo y el snorkel incluido. El precio es por el barco entero, así que conviene a una familia grande o a un grupo de amigos. Sale de la playa de Sosúa.',
    },
    glance: {
      where: { en: 'From Sosúa beach, 14 km away', es: 'Desde la playa de Sosúa, a 14 km' },
      when: { en: '4 hours', es: '4 horas' },
    },
    sources: [{ by: 'internal', note: 'sgcaribbeantransfertours llms.txt + excursions.html', checked: '2026-12-20' }, OSM],
  },
  {
    id: 'sosua',
    bookable: false,
    trip: true,
    name: { en: 'Sosúa: swim and snorkel in a calm bay', es: 'Sosúa: nadar y hacer snorkel en una bahía tranquila' },
    body: {
      en: 'The town next door has what Cabarete lacks: a sheltered bay with flat water and a reef you can reach from the beach. Rent a mask on the sand, eat at one of the stalls and walk over to Playa Alicia for the sunset.',
      es: 'El pueblo de al lado tiene lo que a Cabarete le falta: una bahía protegida, de agua quieta, con un arrecife al que se llega desde la playa. Alquila una máscara en la arena, come en uno de los puestos y camina hasta Playa Alicia para ver el atardecer.',
    },
    glance: {
      where: { en: '14 km, about 20 minutes', es: 'A 14 km, unos 20 minutos' },
      when: { en: 'A weekday morning; Sundays are full', es: 'Una mañana entre semana; el domingo se llena' },
      cost: { en: 'Free', es: 'Gratis' },
    },
    photo: { src: 'assets/img/sister.webp' },
    sources: [{ url: 'https://www.exploras.do/blog/sosua-beach-guide', checked }, OSM],
  },
  {
    id: 'rio-san-juan',
    bookable: false,
    trip: true,
    name: { en: 'Laguna Gri-Gri and Playa Caletón', es: 'Laguna Gri-Gri y Playa Caletón' },
    body: {
      en: 'In Río San Juan, a fishing town to the east, boats cross a lagoon of mangroves full of birds, look into the Cave of the Swallows and end at Playa Caletón, a small cove of shallow, sheltered water.',
      es: 'En Río San Juan, un pueblo de pescadores hacia el este, los botes cruzan una laguna de manglares llena de aves, se asoman a la Cueva de las Golondrinas y terminan en Playa Caletón, una cala pequeña de agua baja y protegida.',
    },
    glance: {
      where: { en: 'Río San Juan, 50 km, about 50 minutes by car', es: 'Río San Juan, a 50 km, unos 50 minutos en carro' },
      when: { en: 'The boats run every day; at sunset you see more birds', es: 'Hay botes todos los días; al atardecer se ven más aves' },
      cost: { en: 'The boat is paid; the beach is free', es: 'El bote se paga; la playa es gratis' },
    },
    photo: { src: 'assets/img/activities/rio-san-juan.webp' },
    sources: [
      { url: 'https://www.godominicanrepublic.com/things-to-do/laguna-gri-gri', checked },
      { url: 'https://lagunagrigri.com/attractions/playa-caleton/', checked },
      OSM,
    ],
  },
  {
    id: 'dance-classes',
    bookable: true,
    booking: { site: 'Salsa Bachata Cabarete', url: { en: 'https://salsabachatacabarete.com/index-en.html', es: 'https://salsabachatacabarete.com/' } },
    name: { en: 'Dance classes', es: 'Clases de baile' },
    body: {
      en: 'Private classes of Dominican bachata, salsa and merengue with Fraimy Pérez, a Dominican teacher who lives in Cabarete. Beginners are welcome and you don’t need a partner. You agree on the day and the place by WhatsApp: a meeting point in town or, when possible, your hotel.',
      es: 'Clases privadas de bachata dominicana, salsa y merengue con Fraimy Pérez, instructor dominicano que vive en Cabarete. Puedes empezar desde cero y venir sin pareja. El día y el lugar se acuerdan por WhatsApp: un punto de encuentro en el pueblo o, cuando se puede, tu hotel.',
    },
    glance: {
      where: { en: 'In Cabarete, or at your hotel when possible', es: 'En Cabarete, o en tu hotel cuando se puede' },
      when: { en: 'The day you agree with the teacher', es: 'El día que acuerdes con el instructor' },
      cost: { en: 'Prices on the teacher’s site', es: 'Precios en la web del instructor' },
    },
    photo: { src: 'assets/img/activities/dance-classes.webp' },
    sources: [{ by: 'user', checked: '2026-12-23' }, { url: 'https://salsabachatacabarete.com/', checked: '2026-12-23' }],
  },
  {
    id: 'italian-cooking',
    bookable: true,
    booking: { site: 'WhatsApp', url: { en: 'https://wa.me/18099134772', es: 'https://wa.me/18099134772' } },
    post: 'italian-cooking',
    name: { en: 'Italian cooking at Casa Padura', es: 'Cocina italiana en Casa Padura' },
    body: {
      en: 'Make fresh pasta from scratch with Elsa, an Italian from Puglia who has lived in Cabarete for more than 20 years, and then sit down to eat with the group. The class is in her house, open to a garden and a pool, and includes the ingredients, the meal, a glass of wine and dessert. Groups of 12 to 30 people.',
      es: 'Haz pasta fresca desde cero con Elsa, una italiana de Puglia que lleva más de 20 años en Cabarete, y después siéntate a comer con el grupo. La clase es en su casa, abierta al jardín y a la piscina, e incluye los ingredientes, la comida, una copa de vino y el postre. Grupos de 12 a 30 personas.',
    },
    glance: {
      where: { en: 'Casa Padura, or Playa Encuentro', es: 'Casa Padura, o Playa Encuentro' },
      when: { en: 'About 2 hours, on the dates announced on Instagram', es: 'Unas 2 horas, en las fechas que se anuncian en Instagram' },
      cost: { en: 'RD$2,500 per person', es: 'RD$2,500 por persona' },
    },
    photo: { src: 'assets/img/activities/italian-cooking.webp' },
    sources: [
      { by: 'user', checked: '2026-12-29' },
      { url: 'https://www.instagram.com/casapaduracabarete/', checked: '2026-12-29' },
      { url: 'https://www.instagram.com/p/DhgnaIPh2pf/', checked: '2026-12-29' },
      { url: 'https://www.instagram.com/p/DfSkGvUAagn/', checked: '2026-12-29' },
    ],
  },
  {
    id: 'horse-ranch',
    bookable: true,
    booking: { site: 'Rancho El Contento', url: { en: 'https://www.ranchoelcontento.com/kontakt/', es: 'https://www.ranchoelcontento.com/kontakt/' } },
    post: 'horse-ranch',
    name: { en: 'Horseback riding with Rancho El Contento', es: 'Paseos a caballo con Rancho El Contento' },
    body: {
      en: 'A small ranch with 29 horses that live loose on the pasture. Choose between the beach, the villages, the river and the mountains, from an hour to a full day, with rides for beginners and for families with children. Write at least one day before: they answer in English, Spanish and German.',
      es: 'Un rancho pequeño con 29 caballos que viven sueltos en el pasto. Elige entre la playa, los pueblos, el río y las montañas, desde una hora hasta el día entero, con rutas para principiantes y para familias con niños. Escribe al menos un día antes: responden en español, inglés y alemán.',
    },
    glance: {
      where: { en: 'Veragua, about 15 minutes from Cabarete', es: 'Veragua, a unos 15 minutos de Cabarete' },
      when: { en: '1 to 7 hours; book the day before', es: 'De 1 a 7 horas; reserva el día antes' },
      cost: { en: 'from US$50 per person, without transport', es: 'desde US$50 por persona, sin transporte' },
    },
    photo: { src: 'assets/img/activities/horse-ranch.webp' },
    sources: [
      { by: 'user', checked: '2026-12-30' },
      { url: 'https://www.ranchoelcontento.com/preise-und-weitere-infos/', checked: '2026-12-30' },
      { url: 'https://www.ranchoelcontento.com/ueber-uns/', checked: '2026-12-30' },
    ],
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
    glance: {
      where: { en: 'Playa Grande at 60 km, Dudú at 78 km', es: 'Playa Grande a 60 km, Dudú a 78 km' },
      when: { en: 'A full day; careful with the sea in winter', es: 'Un día entero; cuidado con el mar en invierno' },
      cost: { en: 'The beach is free; ask at the lagoon', es: 'La playa es gratis; pregunta en la laguna' },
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
    glance: {
      where: { en: 'Samaná Bay, more than 3 hours by car', es: 'Bahía de Samaná, a más de 3 horas en carro' },
      when: { en: 'January to March', es: 'De enero a marzo' },
      cost: { en: 'The boat trip is paid', es: 'El paseo en barco se paga' },
    },
    photo: { src: 'assets/img/activities/whale-watching.webp' },
    sources: [USER, { url: 'https://www.godominicanrepublic.com/destinations/samana', checked: '2026-12-20' }],
  },
];
