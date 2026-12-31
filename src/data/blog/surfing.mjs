/** surfing.mjs — Surfing in Cabarete: the waves of Playa Encuentro, when to go, how a lesson goes and how to get there. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'surfing',
  slug: { en: 'surfing-in-cabarete', es: 'surf-en-cabarete' },
  published: '2026-12-30',
  photo: 'assets/img/intro/5.webp',
  photoTop: true,
  topic: { en: 'Wind and waves', es: 'Viento y olas' },
  title: { en: 'Surfing in Cabarete: Playa Encuentro, lessons and season', es: 'Surf en Cabarete: Playa Encuentro, clases y temporada' },
  description: {
    en: 'Where to surf in Cabarete: the five breaks of Playa Encuentro and who each one suits, the best months and time of day, how a lesson goes and how to get there.',
    es: 'Dónde hacer surf en Cabarete: las cinco olas de Playa Encuentro y para quién es cada una, los mejores meses, la mejor hora, cómo es una clase y cómo llegar.',
  },
  h1: { en: 'Surfing in Cabarete', es: 'Surf en Cabarete' },
  answer: {
    en: 'The place to surf in Cabarete is Playa Encuentro, 6 km west of town, about 10 minutes by car. It has five reef breaks, from easy to expert, and schools that teach and rent boards. Go early in the morning, before the wind. The biggest waves come from about November to March; from May to August they are usually smaller, which is better for learning.',
    es: 'El sitio para hacer surf en Cabarete es Playa Encuentro, 6 km al oeste del pueblo, a unos 10 minutos en carro. Tiene cinco olas sobre arrecife, de fáciles a muy exigentes, y escuelas que dan clases y alquilan tablas. Ve temprano por la mañana, antes del viento. Las olas más grandes llegan más o menos de noviembre a marzo; de mayo a agosto suelen ser más pequeñas, mejores para aprender.',
  },
  sections: [
    {
      id: 'the-waves',
      heading: { en: 'The five waves of Encuentro', es: 'Las cinco olas de Encuentro' },
      body: [
        { p: {
          en: 'Encuentro is one long beach with several breaks next to each other, each with its own character. The bottom is reef, with some sandy stretches. The easier waves break in front of the board rentals, and the names change a little from one guide to another.',
          es: 'Encuentro es una sola playa larga con varias olas, una al lado de la otra, y cada una tiene su carácter. El fondo es de arrecife, con algunos tramos de arena. Las más fáciles rompen frente a los puestos de alquiler de tablas, y los nombres cambian un poco de una guía a otra.',
        } },
        { table: {
          caption: { en: 'The breaks of Playa Encuentro', es: 'Las olas de Playa Encuentro' },
          head: [{ en: 'Break', es: 'Ola' }, { en: 'How it breaks', es: 'Cómo rompe' }, { en: 'Keep in mind', es: 'Ten en cuenta' }],
          rows: [
            ['Bobo’s', { en: 'To the left and to the right, very regular', es: 'A izquierda y derecha, muy regular' }, { en: 'Where beginners usually start. It gets powerful when the waves are taller than you', es: 'Donde suelen empezar los principiantes. Cuando las olas pasan de tu altura, tiene mucha fuerza' }],
            ['Main Peak', { en: 'To the left and to the right, almost all year', es: 'A izquierda y derecha, casi todo el año' }, { en: 'The left is faster and steeper than the right', es: 'La izquierda es más rápida y empinada que la derecha' }],
            [{ en: 'The Left', es: 'La Izquierda' }, { en: 'A long left when the swell comes from the north', es: 'Una izquierda larga cuando el mar viene del norte' }, { en: 'For surfers with experience, above all in winter', es: 'Para surfistas con experiencia, sobre todo en invierno' }],
            ['Coco Pipe', { en: 'Hollow and strong, over shallow reef', es: 'Tubular y fuerte, sobre arrecife poco profundo' }, { en: 'Experts only', es: 'Solo para expertos' }],
            ['Destroyers', { en: 'A fast left that needs big waves from the north', es: 'Una izquierda rápida que necesita mar grande del norte' }, { en: 'Experts only: the reef is sharp and shallow', es: 'Solo para expertos: el arrecife corta y está a poca profundidad' }],
          ],
        } },
        { photo: 'assets/img/trail/7.webp', tall: true },
      ],
    },
    {
      id: 'when-to-go',
      heading: { en: 'When to go', es: 'Cuándo ir' },
      body: [
        { list: [
          { en: '**November to March: the biggest waves.** Swells come down from the north, and this is the best time for surfers with experience. The whole season runs from about October to April.', es: '**De noviembre a marzo: las olas más grandes.** El mar llega del norte, y es la mejor época para surfistas con experiencia. La temporada completa va más o menos de octubre a abril.' },
          { en: '**May to August: smaller waves.** There is still surf, with more wind, and it is a good time to learn.', es: '**De mayo a agosto: olas más pequeñas.** Sigue habiendo surf, con más viento, y es buen momento para aprender.' },
          { en: '**Every day: early.** The sea is smooth at dawn and the wind usually arrives by late morning. Some days it drops before sunset and there is a second chance.', es: '**Todos los días: temprano.** Al amanecer el mar está liso, y el viento suele llegar al final de la mañana. Algunos días baja antes del atardecer y hay una segunda oportunidad.' },
        ] },
        { p: {
          en: 'The water is warm all year. A rash vest, which also protects you from the sun, is enough for most people; for a winter dawn, some prefer a thin neoprene top. When the wind takes over, the day belongs to [the kites](post:kitesurf-guide).',
          es: 'El agua está cálida todo el año. A casi todo el mundo le basta una camiseta de licra, que además protege del sol; para un amanecer de invierno, hay quien prefiere un top fino de neopreno. Cuando entra el viento, el día es de [las cometas](post:kitesurf-guide).',
        } },
      ],
    },
    {
      id: 'lessons',
      heading: { en: 'What a first lesson is like', es: 'Cómo es una primera clase' },
      body: [
        { p: {
          en: 'There are several schools at Encuentro, with lessons and boards for rent. The two lessons we compared last two and a half and three and a half hours, and follow the same order:',
          es: 'En Encuentro hay varias escuelas, con clases y tablas de alquiler. Las dos clases que comparamos duran dos horas y media y tres horas y media, y siguen el mismo orden:',
        } },
        { steps: [
          { en: '**On the sand:** how the waves and the reef work, the safety rules, and how to paddle and stand up.', es: '**En la arena:** cómo funcionan las olas y el arrecife, las normas de seguridad y cómo remar y ponerte de pie.' },
          { en: '**In the water with the instructor:** the first waves, in the part of the beach that suits you that day.', es: '**En el agua con el instructor:** las primeras olas, en la parte de la playa que te convenga ese día.' },
          { en: '**On your own:** in some lessons you keep the board for a while to go on practicing.', es: '**Por tu cuenta:** en algunas clases te quedas un rato más con la tabla para seguir practicando.' },
        ] },
        { p: {
          en: 'Before you book, ask how many students there are per instructor, whether the board and the rash vest are included, if they pick you up in Cabarete and from what age they take children: one of those lessons says 4 and the other 5.',
          es: 'Antes de reservar, pregunta cuántos alumnos hay por instructor, si incluye la tabla y la camiseta, si te recogen en Cabarete y desde qué edad aceptan niños: una de esas clases dice 4 años y la otra 5.',
        } },
      ],
    },
    {
      id: 'safety',
      heading: { en: 'Reef, urchins and currents', es: 'Arrecife, erizos y corrientes' },
      body: [
        { list: [
          { en: '**Don’t put your feet down on the reef.** There are sea urchins, and in some places the rock is very shallow, above all at low tide.', es: '**No apoyes los pies en el arrecife.** Hay erizos, y en algunos sitios la roca queda a muy poca profundidad, sobre todo con la marea baja.' },
          { en: '**Ask before you paddle out.** The way in and out changes with the break, and there are currents. The people at the schools see the beach every day.', es: '**Pregunta antes de entrar.** La entrada y la salida cambian según la ola, y hay corrientes. La gente de las escuelas ve la playa todos los días.' },
          { en: '**Choose the wave of your level,** not the one that looks best from the sand. Coco Pipe is almost always bigger than it seems.', es: '**Elige la ola de tu nivel,** no la que se ve mejor desde la arena. Coco Pipe es casi siempre más grande de lo que parece.' },
          { en: '**Check your insurance.** Not every policy covers surfing: see [our tips](page:tips#insurance).', es: '**Revisa tu seguro.** No todos cubren el surf: mira [los consejos](page:tips#insurance).' },
        ] },
      ],
    },
    {
      id: 'getting-there',
      heading: { en: 'How to get to Playa Encuentro', es: 'Cómo llegar a Playa Encuentro' },
      body: [
        { p: {
          en: 'It is 6 km from the center of Cabarete toward Sosúa, about 10 minutes by car. The beach is off the main road, down a dirt track, so the easiest way is a motoconcho or a taxi, and it is best to agree on the ride back before you get out. [How to use public transport](post:transport) explains what to say and where to stand.',
          es: 'Está a 6 km del centro de Cabarete en dirección a Sosúa, unos 10 minutos en carro. La playa queda fuera de la carretera, por un camino de tierra, así que lo más fácil es un motoconcho o un taxi, y conviene acordar la vuelta antes de bajarte. En [cómo usar el transporte público](post:transport) está qué decir y dónde pararte.',
        } },
        { p: {
          en: 'You don’t need to surf to come. Have breakfast looking at the waves, and leave swimming for [a calmer beach](post:beaches).',
          es: 'No hace falta surfear para venir. Desayuna mirando las olas y deja el baño para [una playa más tranquila](post:beaches).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'surf-beginners',
      question: { en: 'Is Cabarete good for learning to surf?', es: '¿Es Cabarete un buen sitio para aprender surf?' },
      answer: {
        en: 'Yes, with a lesson. Playa Encuentro has easier waves in front of the board rentals, warm water all year and several schools. From May to August the waves are usually smaller. As the bottom is reef, don’t go in alone the first time.',
        es: 'Sí, con una clase. Playa Encuentro tiene olas más fáciles frente a los puestos de alquiler, agua cálida todo el año y varias escuelas. De mayo a agosto las olas suelen ser más pequeñas. Como el fondo es de arrecife, la primera vez no entres por tu cuenta.',
      },
    },
    {
      id: 'surf-best-months',
      question: { en: 'What is the best month to surf in Cabarete?', es: '¿Cuál es el mejor mes para hacer surf en Cabarete?' },
      answer: {
        en: 'For big waves, from November to March, with the north swells of winter. For learning, from May to August, when they are usually smaller. There are waves almost all year, and the best time of day is always early in the morning.',
        es: 'Para olas grandes, de noviembre a marzo, con el mar del norte del invierno. Para aprender, de mayo a agosto, cuando suelen ser más pequeñas. Hay olas casi todo el año, y la mejor hora es siempre temprano por la mañana.',
      },
    },
    {
      id: 'surf-wetsuit',
      question: { en: 'Do you need a wetsuit to surf in Cabarete?', es: '¿Hace falta traje de neopreno para hacer surf en Cabarete?' },
      answer: {
        en: 'No. The water is warm all year, and a rash vest against the sun and the rubbing of the board is enough. Some surfers wear a thin neoprene top at dawn in winter.',
        es: 'No. El agua está cálida todo el año, y basta una camiseta de licra contra el sol y el roce de la tabla. Algunos surfistas usan un top fino de neopreno al amanecer en invierno.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'tips', key: 'link.tips' }],
  sources: [SRC.surfAtlasEncuentro, SRC.surfAtlasCabarete, SRC.wikipediaEncuentro, SRC.encuentroLodge, SRC.surfForecast, SRC.ikoCabarete, SRC.civitatisSurf, SRC.airbnbSurf, SRC.wikivoyageCabarete, SRC.osm],
};
