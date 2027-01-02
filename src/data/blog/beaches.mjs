/** beaches.mjs — The beaches of Cabarete and those within a day's reach: which one for what, and how far. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'beaches',
  slug: { en: 'best-beaches-cabarete', es: 'mejores-playas-cabarete' },
  published: '2026-12-27',
  photo: 'assets/img/activities/cabarete-beach.webp',
  topic: { en: 'Beaches', es: 'Playas' },
  title: { en: 'Best beaches in Cabarete and nearby: which one for what', es: 'Las mejores playas de Cabarete y cerca: cuál para qué' },
  description: {
    en: 'Which beach in Cabarete is good for swimming, which for kitesurfing or surfing, and where to find calm water nearby, with the distance to each one by road.',
    es: 'Qué playa de Cabarete sirve para bañarse, cuál para el kitesurf o el surf y dónde hay agua tranquila cerca, con la distancia por carretera a cada una.',
  },
  h1: { en: 'The beaches of Cabarete, and which one to choose', es: 'Las playas de Cabarete y cuál elegir' },
  answer: {
    en: 'To swim in Cabarete, choose the eastern side of the town beach, in the morning, before the wind. Kite Beach is for kitesurfing and Playa Encuentro for surfing. For calm, shallow water go to Playa Sosúa, 14 km away, or to Playa Caletón, 52 km to the east. The most spectacular beach on this coast is Playa Grande, an hour away by car, with strong surf in winter.',
    es: 'Para bañarte en Cabarete, elige el lado este de la playa del pueblo, por la mañana, antes del viento. Kite Beach es para el kitesurf y Playa Encuentro para el surf. Si buscas agua tranquila y poco profunda, ve a Playa Sosúa, a 14 km, o a Playa Caletón, 52 km hacia el este. La más espectacular de esta costa es Playa Grande, a una hora en carro, con mar fuerte en invierno.',
  },
  sections: [
    {
      id: 'in-town',
      heading: { en: 'The town beach, part by part', es: 'La playa del pueblo, por partes' },
      body: [
        { p: {
          en: 'Cabarete has one long bay, and each part of it has its own use. From west to east:',
          es: 'Cabarete tiene una sola bahía larga, y cada parte tiene su uso. De oeste a este:',
        } },
        { list: [
          { en: '**Kite Beach.** The [kitesurfing beach](page:activities/kitesurf). Students launch and drop their kites in front of the schools, so it is a place to watch, not to put down a towel. Past the last buildings the sand goes on, almost empty, with rocks under the water in some stretches.', es: '**Kite Beach.** La [playa del kitesurf](page:activities/kitesurf). Los alumnos levantan y dejan caer sus cometas frente a las escuelas, así que es para mirar, no para poner la toalla. Después de los últimos edificios la arena sigue, casi vacía, con rocas bajo el agua en algunos tramos.' },
          { en: '**Bozo Beach.** The western half of the bay. There are fewer people than in the center, and kites as well.', es: '**Bozo Beach.** La mitad oeste de la bahía. Hay menos gente que en el centro, y también cometas.' },
          { en: '**The center.** Wide sand, palm shade, sunbeds for rent and [restaurants](page:eat) with tables on the beach. This is the best part for swimming.', es: '**El centro.** Arena ancha, sombra de palmeras, tumbonas de alquiler y [restaurantes](page:eat) con mesas en la playa. Es la mejor parte para bañarse.' },
          { en: '**La Punta.** The eastern tip, quieter. The reef is right in front and the waves are livelier, so take care with the coral.', es: '**La Punta.** El extremo este, más tranquilo. El arrecife está justo enfrente y el mar se mueve más, así que cuidado con el coral.' },
        ] },
      ],
    },
    {
      id: 'close-by',
      heading: { en: 'Less than half an hour away', es: 'A menos de media hora' },
      body: [
        { list: [
          { en: '**Playa Encuentro,** 6 km to the west. Five surf breaks over a reef, best early in the morning. Come to [learn to surf](page:activities/surf-encuentro) or to have breakfast looking at the waves. It is not a beach for weak swimmers.', es: '**Playa Encuentro,** 6 km hacia el oeste. Cinco rompientes sobre arrecife, mejores temprano por la mañana. Ven a [aprender surf](page:activities/surf-encuentro) o a desayunar mirando las olas. No es una playa para quien nada poco.' },
          { en: '**La Boca,** about 15 minutes to the east. The Yásica river meets the sea here, and people swim on the river side. The track is sand and puddles.', es: '**La Boca,** a unos 15 minutos hacia el este. Aquí el río Yásica llega al mar, y la gente se baña del lado del río. El camino es de arena y charcos.' },
          { en: '**Playa Sosúa,** 14 km to the west. A bay closed by a reef, with calm, shallow water, places to eat and masks for rent. On Sundays it fills up.', es: '**Playa Sosúa,** 14 km hacia el oeste. Una bahía cerrada por un arrecife, con agua tranquila y poco profunda, sitios para comer y máscaras de alquiler. Los domingos se llena.' },
          { en: '**Playa Alicia,** next to it. Quieter, with the sunset in front and hardly any services: bring water and something for shade.', es: '**Playa Alicia,** al lado. Más tranquila, con el atardecer de frente y casi sin servicios: lleva agua y algo para la sombra.' },
        ] },
      ],
    },
    {
      id: 'day-trips',
      heading: { en: 'Worth a day trip', es: 'Para ir a pasar el día' },
      body: [
        { p: {
          en: 'The coast to the east has the postcard beaches. **Playa Caletón,** near Río San Juan, is a small cove with fine sand and protected water; the [boats of Laguna Gri-Gri](page:activities/rio-san-juan) end there. **Playa Grande** is two kilometers of golden sand in front of cliffs, with seafood shacks. Next to it, **Playa Preciosa** is wilder and has nothing: no shade, no food and a strong current.',
          es: 'La costa hacia el este tiene las playas de postal. **Playa Caletón,** cerca de Río San Juan, es una cala pequeña de arena fina y agua protegida; ahí terminan los [botes de la Laguna Gri-Gri](page:activities/rio-san-juan). **Playa Grande** son dos kilómetros de arena dorada frente a unos acantilados, con casetas de mariscos. A su lado, **Playa Preciosa** es más salvaje y no tiene nada: ni sombra, ni comida, y sí una corriente fuerte.',
        } },
        { p: {
          en: 'Farther on, in Cabrera, **Playa Diamante** is almost a pool: the sea comes in through a narrow opening and the water stays shallow a long way out. It goes well with [Laguna Dudú](page:activities/laguna-dudu-playa-grande), which is close to it.',
          es: 'Más allá, en Cabrera, **Playa Diamante** es casi una piscina: el mar entra por una abertura estrecha y el agua sigue baja por un buen trecho. Combina bien con la [Laguna Dudú](page:activities/laguna-dudu-playa-grande), que está cerca.',
        } },
        { p: {
          en: 'There is also a beach that you can only reach by boat: [Cayo Arena](page:excursions/punta-rusia), a sandbar in the middle of the sea off Punta Rusia. The excursion takes the whole day and picks you up at your hotel.',
          es: 'Y hay una playa a la que solo se llega en barco: [Cayo Arena](page:excursions/punta-rusia), un banco de arena en medio del mar frente a Punta Rusia. La excursión ocupa el día entero y te recoge en el hotel.',
        } },
      ],
    },
    {
      id: 'compare',
      heading: { en: 'All of them compared', es: 'Todas, comparadas' },
      body: [
        { table: {
          caption: { en: 'Beaches by distance from the center of Cabarete', es: 'Playas según la distancia desde el centro de Cabarete' },
          head: [{ en: 'Beach', es: 'Playa' }, { en: 'By car', es: 'En carro' }, { en: 'Good for', es: 'Buena para' }, { en: 'Keep in mind', es: 'Ten en cuenta' }],
          rows: [
            [{ en: 'Cabarete, the center', es: 'Cabarete, el centro' }, { en: 'On foot', es: 'A pie' }, { en: 'Swimming, eating on the sand', es: 'Bañarse, comer en la arena' }, { en: 'Wind in the afternoon', es: 'Viento por la tarde' }],
            ['Kite Beach', { en: 'A few minutes', es: 'Unos minutos' }, { en: 'Kitesurfing, watching', es: 'Kitesurf, mirar' }, { en: 'Kites land on the sand', es: 'Las cometas caen en la arena' }],
            ['Playa Encuentro', '6 km, 10 min', { en: 'Surfing', es: 'Surf' }, { en: 'Strong waves over a reef', es: 'Olas fuertes sobre arrecife' }],
            ['Playa Sosúa', '14 km, 20 min', { en: 'Swimming, snorkeling, children', es: 'Nadar, snorkel, niños' }, { en: 'Full on Sundays', es: 'Llena los domingos' }],
            ['Playa Caletón', '52 km, 50 min', { en: 'Calm water, children', es: 'Agua tranquila, niños' }, { en: 'It is small', es: 'Es pequeña' }],
            ['Playa Grande', '60 km, 1 h', { en: 'Long walks, the view, surfing', es: 'Caminar, la vista, surf' }, { en: 'Undertow in winter', es: 'Resaca en invierno' }],
          ],
        } },
        { p: {
          en: 'Whichever you choose, [swim with care](page:tips#sea): many Dominican beaches have no lifeguard. Don’t leave your things alone on the sand.',
          es: 'Elijas la que elijas, [báñate con cuidado](page:tips#sea): muchas playas dominicanas no tienen salvavidas. Y no dejes tus cosas solas en la arena.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'beach-for-swimming',
      question: { en: 'Can you swim at Cabarete beach?', es: '¿Se puede nadar en la playa de Cabarete?' },
      answer: {
        en: 'Yes. The best place is the center and the eastern side of the bay, in front of the restaurants, and the best time is the morning. In the afternoon the wind raises small waves, and the western side fills with kites and sails.',
        es: 'Sí. El mejor sitio es el centro y el lado este de la bahía, frente a los restaurantes, y la mejor hora es la mañana. Por la tarde el viento levanta olas pequeñas, y el lado oeste se llena de cometas y velas.',
      },
    },
    {
      id: 'calm-beach-near-cabarete',
      question: { en: 'Which beach near Cabarete has the calmest water?', es: '¿Qué playa cerca de Cabarete tiene el agua más tranquila?' },
      answer: {
        en: 'Playa Sosúa is the closest one, 14 km away, in a bay protected by a reef. To the east, Playa Caletón, near Río San Juan, and Playa Diamante, in Cabrera, are also sheltered and shallow.',
        es: 'La más cercana es Playa Sosúa, a 14 km, en una bahía protegida por un arrecife. Hacia el este también son protegidas y poco profundas Playa Caletón, cerca de Río San Juan, y Playa Diamante, en Cabrera.',
      },
    },
    {
      id: 'playa-grande-distance',
      question: { en: 'How far is Playa Grande from Cabarete?', es: '¿A qué distancia está Playa Grande de Cabarete?' },
      answer: {
        en: 'About 60 km along the coast road, close to an hour by car. In winter there is undertow, so don’t swim far from the shore.',
        es: 'A unos 60 km por la carretera de la costa, cerca de una hora en carro. En invierno hay resaca, así que no nades lejos de la orilla.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'eat', key: 'link.eat' }],
  sources: [SRC.cabareteDrBeach, SRC.godrCabareteBeach, SRC.drrBeaches, SRC.dominicanAbroad, SRC.wikivoyageCabarete, SRC.explorasSosua, SRC.caleton, SRC.godrGrande, SRC.osm],
};
