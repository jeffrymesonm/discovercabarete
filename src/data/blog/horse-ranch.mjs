/**
 * horse-ranch.mjs — Horseback riding with Rancho El Contento (the user asked for it on 2026-12-30, with
 * the ranch's own information): its rides with their prices, the levels, the transport and how to book.
 * Everything comes from the ranch's site, which is in German. When a price changes there, it changes in
 * the table below, in the first question and on the card of activities.mjs; the tests compare them.
 */
import { SRC } from './sources.mjs';

const RANCH = 'https://www.ranchoelcontento.com/kontakt/';

export const post = {
  id: 'horse-ranch',
  slug: { en: 'horseback-riding-cabarete', es: 'paseos-a-caballo-cabarete' },
  published: '2026-12-30',
  photo: 'assets/img/blog/horse-ranch.webp',
  topic: { en: 'On horseback', es: 'A caballo' },
  title: { en: 'Horseback riding in Cabarete: Rancho El Contento', es: 'Paseos a caballo en Cabarete: Rancho El Contento' },
  description: {
    en: 'Horseback riding near Cabarete with Rancho El Contento: seven rides by beach, river and mountains, with their prices, length, level, transport and how to book.',
    es: 'Paseos a caballo cerca de Cabarete con Rancho El Contento: siete rutas por playa, río y montaña, con precio, duración, nivel, transporte y cómo reservar.',
  },
  h1: { en: 'On horseback with Rancho El Contento', es: 'A caballo con Rancho El Contento' },
  answer: {
    en: 'Rancho El Contento, in Veragua, about 15 minutes from Cabarete, takes small groups on horseback to the beach, the villages, the river and the mountains. The rides last from one hour to a full day and cost from US$50 to US$169 per person, without transport. There are rides for beginners and for families with children. Book at least one day ahead and bring cash.',
    es: 'Rancho El Contento, en Veragua, a unos 15 minutos de Cabarete, lleva a grupos pequeños a caballo por la playa, los pueblos, el río y las montañas. Los paseos duran desde una hora hasta el día entero y cuestan de US$50 a US$169 por persona, sin transporte. Hay rutas para principiantes y para familias con niños. Reserva al menos un día antes y lleva efectivo.',
  },
  sections: [
    {
      id: 'the-ranch',
      heading: { en: 'A small ranch, away from the tourist crowds', es: 'Un rancho pequeño, lejos del turismo' },
      body: [
        { p: {
          en: 'Ute, who runs the ranch, has been riding for more than 45 years and has lived in the Dominican Republic for more than 18. There are 29 horses, some of them rescued, and they live together, loose on a large pasture. They only go out when they are in good health, and each rider gets a horse that suits their experience.',
          es: 'Ute, que lleva el rancho, monta a caballo desde hace más de 45 años y vive en República Dominicana desde hace más de 18. Hay 29 caballos, algunos rescatados, que viven juntos y sueltos en un pasto grande. Solo salen cuando están sanos, y a cada persona le toca un caballo según su experiencia.',
        } },
      ],
    },
    {
      id: 'rides-and-prices',
      heading: { en: 'The rides and what they cost', es: 'Las rutas y lo que cuestan' },
      body: [
        { table: {
          caption: { en: 'Prices per person in a group, without transport, seen in December 2026', es: 'Precios por persona en grupo, sin transporte, vistos en diciembre de 2026' },
          head: [{ en: 'Ride', es: 'Ruta' }, { en: 'Time', es: 'Duración' }, { en: 'Price', es: 'Precio' }, { en: 'Who it is for', es: 'Para quién' }],
          rows: [
            [{ en: 'Short beach ride', es: 'Paseo corto por la playa' }, { en: '1 to 1.5 hours', es: 'De 1 a 1.5 horas' }, 'US$50', { en: 'All levels', es: 'Todos los niveles' }],
            [{ en: 'Short mountain and river ride', es: 'Paseo corto de montaña y río' }, { en: '2 hours', es: '2 horas' }, 'US$50', { en: 'All levels, ideal with children: no galloping', es: 'Todos los niveles, ideal con niños: sin galope' }],
            [{ en: 'Mountains and river, half a day', es: 'Montaña y río, medio día' }, { en: '3 to 3.5 hours', es: 'De 3 a 3.5 horas' }, 'US$65', { en: 'All levels', es: 'Todos los niveles' }],
            [{ en: 'Villages and beach, half a day', es: 'Pueblos y playa, medio día' }, { en: '2.5 to 3 hours', es: 'De 2.5 a 3 horas' }, 'US$69', { en: 'All levels', es: 'Todos los niveles' }],
            [{ en: 'Mountains and river, full day', es: 'Montaña y río, día completo' }, { en: '5 to 6 hours', es: 'De 5 a 6 horas' }, 'US$110', { en: 'Level 2 or 3', es: 'Nivel 2 o 3' }],
            [{ en: 'Villages, beach and lunch at La Boca', es: 'Pueblos, playa y almuerzo en La Boca' }, { en: '4 hours, about half of it riding', es: '4 horas, cerca de la mitad a caballo' }, 'US$115', { en: 'All levels', es: 'Todos los niveles' }],
            [{ en: 'Beach, mountains, river and waterfall', es: 'Playa, montaña, río y cascada' }, { en: '6 to 7 hours', es: 'De 6 a 7 horas' }, 'US$169', { en: 'Level 3 only', es: 'Solo nivel 3' }],
          ],
        } },
        { list: [
          { en: '**To the mountains and the river:** green hills, country villages and time for a swim in the river. Soft drinks are included, and sandwiches on the full-day rides.', es: '**A la montaña y el río:** lomas verdes, pueblos de campo y un rato para bañarse en el río. Incluyen refrescos y, en las rutas de día completo, sándwiches.' },
          { en: '**To the beach:** through the villages to a wild, lonely sandy beach. The one with lunch follows the sand to the river mouth at La Boca, where you eat fish or chicken, with a soft drink included.', es: '**A la playa:** por los pueblos hasta una playa de arena, solitaria y salvaje. La que tiene almuerzo sigue por la arena hasta la desembocadura de La Boca, donde se come pescado o pollo, con un refresco incluido.' },
          { en: '**On request:** private rides, other routes to viewpoints and waterfalls, and riding holidays with a place to stay.', es: '**A pedido:** paseos privados, otras rutas a miradores y cascadas, y vacaciones a caballo con alojamiento.' },
        ] },
      ],
    },
    {
      id: 'levels',
      heading: { en: 'Which level are you?', es: '¿Qué nivel tienes?' },
      body: [
        { list: [
          { en: '**Level 1:** you have never been on a horse, or hardly ever.', es: '**Nivel 1:** nunca has montado, o casi nunca.' },
          { en: '**Level 2:** you have some experience and can trot.', es: '**Nivel 2:** tienes algo de experiencia y sabes trotar.' },
          { en: '**Level 3:** you ride with confidence at every pace and control the horse yourself.', es: '**Nivel 3:** montas con seguridad a cualquier paso y controlas el caballo por tu cuenta.' },
        ] },
        { p: {
          en: 'The weight limit is 105 kg (230 lb) per rider. The ranch’s site gives no minimum age and says nothing about helmets or clothes, so ask when you write, above all if you come with children.',
          es: 'El peso máximo es de 105 kg (230 libras) por persona. La web del rancho no indica edad mínima ni habla de cascos o ropa, así que pregúntalo al escribir, sobre todo si vienes con niños.',
        } },
      ],
    },
    {
      id: 'transport',
      heading: { en: 'How to get there', es: 'Cómo llegar' },
      body: [
        { p: {
          en: 'The ranch is in Veragua, about 15 minutes from Cabarete. It can pick you up if you are at least two: US$10 per person from Cabarete, US$15 from Playa Encuentro or Perla Marina and US$20 per person from Sosúa. You can also come by [public transport](post:transport), and they explain how. The beach rides start from another place, which the ranch calls Green Office, so ask for the meeting point of your ride.',
          es: 'El rancho está en Veragua, a unos 15 minutos de Cabarete. Pueden recogerte si son al menos dos: US$10 por persona desde Cabarete, US$15 desde Playa Encuentro o Perla Marina y US$20 por persona desde Sosúa. También puedes ir en [transporte público](post:transport), y ellos te explican cómo. Los paseos por la playa salen de otro sitio, que el rancho llama Green Office, así que pregunta el punto de encuentro de tu ruta.',
        } },
      ],
    },
    {
      id: 'booking',
      heading: { en: 'How to book', es: 'Cómo reservar' },
      body: [
        { list: [
          { en: `**Write to the ranch by WhatsApp or email.** Both are on [its contact page](${RANCH}). The site is in German, but they answer in English, Spanish and German.`, es: `**Escribe al rancho por WhatsApp o por correo.** Los dos están en [su página de contacto](${RANCH}). La web está en alemán, pero responden en español, inglés y alemán.` },
          { en: '**Do it at least one day before.** The horses are loose on the pasture and have to be brought in. For a large group or a fixed date, write earlier.', es: '**Hazlo al menos un día antes.** Los caballos están sueltos en el pasto y hay que ir a buscarlos. Si son muchos o tienes una fecha fija, escribe con más tiempo.' },
          { en: '**Bring cash:** US dollars, Dominican pesos or euros. They don’t take cards.', es: '**Lleva efectivo:** dólares, pesos dominicanos o euros. No aceptan tarjetas.' },
          { en: '**If you cancel** at least 24 hours before, you pay nothing. After that you pay half, and the full price in the last two hours.', es: '**Si cancelas** al menos 24 horas antes, no pagas nada. Después pagas la mitad, y el precio completo si faltan menos de dos horas.' },
        ] },
        { p: {
          en: 'Would you rather be picked up at your hotel for an hour and a half on the beach? That is [the horseback ride among the guide’s excursions](page:excursions#horseback), with its own prices.',
          es: '¿Prefieres que te recojan en el hotel para hora y media por la playa? Esa es [la cabalgata de las excursiones de la guía](page:excursions#horseback), con sus propios precios.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'ranch-price',
      question: { en: 'How much does horseback riding cost at Rancho El Contento?', es: '¿Cuánto cuesta un paseo a caballo en Rancho El Contento?' },
      answer: {
        en: 'From US$50 per person for a ride of one to two hours to US$169 for a full day by beach, mountains, river and waterfall. Half a day costs US$65 or US$69. Transport is extra: US$10 per person from Cabarete and US$20 from Sosúa, from two people.',
        es: 'Desde US$50 por persona por un paseo de una a dos horas hasta US$169 por un día completo de playa, montaña, río y cascada. Medio día cuesta US$65 o US$69. El transporte va aparte: US$10 por persona desde Cabarete y US$20 desde Sosúa, a partir de dos personas.',
      },
    },
    {
      id: 'ranch-beginners',
      question: { en: 'Can beginners and children ride?', es: '¿Pueden montar principiantes y niños?' },
      answer: {
        en: 'Yes. Five of the seven rides are for all levels, and the ranch recommends the short mountain and river ride for families with children, because there is no galloping. Its site gives no minimum age, so say how old the children are when you book.',
        es: 'Sí. Cinco de las siete rutas son para todos los niveles, y el rancho recomienda el paseo corto de montaña y río a las familias con niños, porque no hay galope. Su web no indica edad mínima, así que di la edad de los niños al reservar.',
      },
    },
  ],
  pages: ['activities', 'excursions'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.ranchPrices, SRC.ranchHalfDay, SRC.ranchFullDay, SRC.ranchAbout, SRC.ranchContact],
};
