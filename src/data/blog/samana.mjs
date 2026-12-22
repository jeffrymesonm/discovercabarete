/** samana.mjs — How to get from Cabarete to Samaná and Las Terrenas: guagua, car, transfer. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'samana',
  slug: { en: 'how-to-get-to-samana-from-cabarete', es: 'como-llegar-a-samana-desde-cabarete' },
  published: '2026-12-22',
  photo: 'assets/img/blog/samana.webp',
  topic: { en: 'Getting there', es: 'Cómo llegar' },
  title: { en: 'Cabarete to Samaná: guagua, car and times', es: 'De Cabarete a Samaná: guagua, carro y horarios' },
  description: {
    en: 'Two guaguas a day go from Cabarete toward Samaná and Las Terrenas. Where they stop, at what time, where to change, and the drive if you have a car.',
    es: 'Dos guaguas al día van de Cabarete hacia Samaná y Las Terrenas. Dónde paran, a qué hora, dónde se cambia y cómo es la carretera si vas en carro.',
  },
  h1: { en: 'How to get to Samaná from Cabarete', es: 'Cómo llegar a Samaná desde Cabarete' },
  answer: {
    en: 'There is a guagua from Cabarete toward Samaná twice a day, usually around 6:30 AM and 2 PM. It stops across the street from Janet’s Supermarket. With the morning one you change in Sánchez for Las Terrenas; the afternoon one goes there directly. By car it is about 166 km (103 miles) along the coast to Samaná town, some 3 hours 40 minutes.',
    es: 'Hay guagua de Cabarete hacia Samaná dos veces al día, normalmente hacia las 6:30 a. m. y las 2 p. m. Para frente al supermercado Janet’s. Con la de la mañana se cambia en Sánchez para ir a Las Terrenas; la de la tarde va directa. En carro son unos 166 km por la costa hasta el pueblo de Samaná, unas 3 horas y 40 minutos.',
  },
  sections: [
    {
      id: 'the-guagua',
      heading: { en: 'The guagua from Cabarete', es: 'La guagua desde Cabarete' },
      body: [
        { p: {
          en: 'It is a small bus for 30 to 40 people that comes from Puerto Plata. The stop has no sign: look for a bench under a small roof, across the main street from Janet’s Supermarket, next to an empanada stand.',
          es: 'Es un autobús pequeño, para 30 o 40 personas, que viene de Puerto Plata. La parada no tiene letrero: busca un banco bajo un techito, al otro lado de la calle principal frente al supermercado Janet’s, junto a un puesto de empanadas.',
        } },
        { table: {
          caption: { en: 'Usual times, to be confirmed the day before', es: 'Horas habituales, que conviene confirmar el día antes' },
          head: [{ en: 'Departure', es: 'Salida' }, { en: 'To Samaná town', es: 'Al pueblo de Samaná' }, { en: 'To Las Terrenas', es: 'A Las Terrenas' }],
          rows: [
            [{ en: 'About 6:30 AM', es: 'Hacia las 6:30 a. m.' }, { en: 'By way of Sánchez', es: 'Por Sánchez' }, { en: 'Change in Sánchez', es: 'Cambio en Sánchez' }],
            [{ en: 'About 2 PM', es: 'Hacia las 2 p. m.' }, { en: 'Ask the driver where to change', es: 'Pregunta al chofer dónde cambiar' }, { en: 'Direct', es: 'Directa' }],
          ],
        } },
        { list: [
          { en: '**Be there 15 minutes early.** It may come before its time, and it may also come late.', es: '**Llega 15 minutos antes.** Puede pasar antes de su hora, y también puede retrasarse.' },
          { en: '**It can be full.** If you have a boat or a hotel waiting, take the morning one, so there is still another chance that day.', es: '**Puede venir llena.** Si te espera un barco o un hotel, toma la de la mañana: así te queda otra oportunidad ese día.' },
          { en: '**Bring cash, water and something to eat.** Count on one short stop.', es: '**Lleva efectivo, agua y algo de comer.** Cuenta con una sola parada corta.' },
        ] },
      ],
    },
    {
      id: 'from-sanchez',
      heading: { en: 'Changing in Sánchez', es: 'El cambio en Sánchez' },
      body: [
        { p: {
          en: 'Sánchez is the town at the start of the peninsula, where the roads part. Guaguas to Las Terrenas leave from there about every 20 minutes between 7 AM and 6 PM and cross the hills in half an hour. Coming back from Las Terrenas, there is one to Puerto Plata at about 6:30 in the morning.',
          es: 'Sánchez es el pueblo donde empieza la península y se separan las carreteras. De allí salen guaguas a Las Terrenas más o menos cada 20 minutos, entre las 7 a. m. y las 6 p. m., y cruzan las lomas en media hora. Para volver desde Las Terrenas, hay una a Puerto Plata hacia las 6:30 de la mañana.',
        } },
      ],
    },
    {
      id: 'by-car',
      heading: { en: 'If you drive', es: 'Si vas en carro' },
      body: [
        { p: {
          en: 'You follow the coast road all the way: Río San Juan (50 km), Nagua (94 km), Sánchez (about 132 km) and Samaná (about 166 km). Without stops, that is some 3 hours 40 minutes. Las Terrenas is a little quicker, about 3 hours 20 minutes.',
          es: 'Es seguir siempre la carretera de la costa: Río San Juan (50 km), Nagua (94 km), Sánchez (unos 132 km) y Samaná (unos 166 km). Sin paradas son unas 3 horas y 40 minutos. A Las Terrenas se llega un poco antes, en unas 3 horas y 20 minutos.',
        } },
        { p: {
          en: 'Leave early and arrive in daylight. [Playa Grande and Laguna Dudú](page:activities#laguna-dudu-playa-grande) are both on the way, before Nagua, and either one makes a good stop for a swim.',
          es: 'Sal temprano y llega de día. [Playa Grande y la laguna Dudú](page:activities#laguna-dudu-playa-grande) quedan de camino, antes de Nagua, y cualquiera de las dos es buena parada para darse un baño.',
        } },
      ],
    },
    {
      id: 'when',
      heading: { en: 'When to go and for how long', es: 'Cuándo ir y por cuántos días' },
      body: [
        { p: {
          en: 'From January to March, for the [humpback whales](page:activities#whale-watching) in Samaná Bay. The rest of the year, for the beaches: Las Terrenas, Playa Rincón, the island of Cayo Levantado. There is also the El Limón waterfall, in the hills between Samaná and Las Terrenas.',
          es: 'De enero a marzo, por las [ballenas jorobadas](page:activities#whale-watching) de la bahía de Samaná. El resto del año, por las playas: Las Terrenas, Playa Rincón, el islote de Cayo Levantado. Y está la cascada de El Limón, en las lomas entre Samaná y Las Terrenas.',
        } },
        { p: {
          en: 'Stay two nights if you can. Going and coming back on the same day means seven hours or more on the road.',
          es: 'Quédate dos noches si puedes. Ir y volver el mismo día son siete horas o más de carretera.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'guagua-samana-stop',
      question: { en: 'Where does the guagua to Samaná stop in Cabarete?', es: '¿Dónde para la guagua a Samaná en Cabarete?' },
      answer: {
        en: 'On the main street, across from Janet’s Supermarket, at a bench with a small roof. It usually passes around 6:30 AM and 2 PM. Arrive 15 minutes early.',
        es: 'En la calle principal, frente al supermercado Janet’s, en un banco con un techito. Suele pasar hacia las 6:30 a. m. y las 2 p. m. Llega 15 minutos antes.',
      },
    },
    {
      id: 'cabarete-terrenas-time',
      question: { en: 'How far is Las Terrenas from Cabarete?', es: '¿A qué distancia está Las Terrenas de Cabarete?' },
      answer: {
        en: 'About 3 hours 20 minutes by car without stops, 187 km (116 miles) by the quickest route. The afternoon guagua goes there directly, and it takes longer than a car.',
        es: 'A unas 3 horas y 20 minutos en carro sin paradas, 187 km por la ruta más rápida. La guagua de la tarde va directa, y tarda más que un carro.',
      },
    },
  ],
  pages: ['getting-around', 'excursions'],
  next: [{ page: 'getting-around', key: 'link.gettingAround' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.user, SRC.cabareteCom, SRC.wikivoyageTerrenas, SRC.keloke, SRC.osm, SRC.godrSamana],
};
