/** rainy-days.mjs — What to do in Cabarete when it rains: in town, under a roof in Puerto Plata, and what to leave for another day. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'rainy-days',
  slug: { en: 'cabarete-rainy-day', es: 'cabarete-cuando-llueve' },
  published: '2026-12-27',
  photo: 'assets/img/pages/blog.webp',
  topic: { en: 'Weather', es: 'Clima' },
  title: { en: 'A rainy day in Cabarete: what to do and what to skip', es: 'Cabarete cuando llueve: qué hacer y qué dejar' },
  description: {
    en: 'What to do in Cabarete on a rainy day: plans in town, the museums of Puerto Plata with their opening hours, and the trips to leave until the river goes down.',
    es: 'Qué hacer en Cabarete un día de lluvia: planes en el pueblo, los museos de Puerto Plata con su horario y las excursiones que conviene dejar para otro día.',
  },
  h1: { en: 'What to do in Cabarete when it rains', es: 'Qué hacer en Cabarete cuando llueve' },
  answer: {
    en: 'On a rainy day in Cabarete, take a dance or yoga class, have a long lunch or go to Puerto Plata, 50 minutes away by car, where the Amber Museum and the rum museum are under a roof. Leave Damajagua, the boat trips and La Boca for another day. November and December are the rainiest months on this coast, and June to September the driest.',
    es: 'Un día de lluvia en Cabarete, toma una clase de baile o de yoga, almuerza sin prisa o ve a Puerto Plata, a 50 minutos en carro, donde el Museo del Ámbar y el del ron son bajo techo. Deja para otro día Damajagua, los paseos en barco y La Boca. En esta costa, noviembre y diciembre son los meses más lluviosos y de junio a septiembre los más secos.',
  },
  sections: [
    {
      id: 'in-town',
      heading: { en: 'Without leaving town', es: 'Sin salir del pueblo' },
      body: [
        { list: [
          { en: '**A dance class.** [Private classes](page:activities/dance-classes) of bachata, salsa or merengue. What you learn you can use the same night, if it is one of the [dance nights](page:dance), from Tuesday to Friday.', es: '**Una clase de baile.** [Clases privadas](page:activities/dance-classes) de bachata, salsa o merengue. Lo que aprendas te sirve esa misma noche, si es [noche de baile](page:dance), de martes a viernes.' },
          { en: '**Yoga, pilates or the gym.** Several places in Cabarete give group classes, and the [gyms](page:services) sell day passes.', es: '**Yoga, pilates o gimnasio.** En Cabarete hay varios sitios con clases en grupo, y los [gimnasios](page:services) venden pases por día.' },
          { en: '**A long breakfast or lunch.** Coffee and waffles on the main street, or pizza by the sea. Here is [where to eat](page:eat).', es: '**Desayunar o almorzar sin prisa.** Café y waffles en la calle principal, o pizza junto al mar. Aquí tienes [dónde comer](page:eat).' },
          { en: '**The story of the town.** Read how Cabarete went from a port for mahogany to the [capital of the wind](post:history).', es: '**La historia del pueblo.** Lee cómo pasó Cabarete de puerto de caoba a [capital del viento](post:history).' },
        ] },
      ],
    },
    {
      id: 'puerto-plata',
      heading: { en: 'Puerto Plata under a roof', es: 'Puerto Plata bajo techo' },
      body: [
        { p: {
          en: 'The city is 39 km away. Its museums are close to each other in the old town, so one umbrella is enough.',
          es: 'La ciudad está a 39 km. Sus museos quedan cerca unos de otros, en el centro antiguo, así que con un paraguas basta.',
        } },
        { table: {
          caption: { en: 'Museums in Puerto Plata, with the hours they publish', es: 'Museos de Puerto Plata, con el horario que publican' },
          head: [{ en: 'Museum', es: 'Museo' }, { en: 'What you see', es: 'Qué se ve' }, { en: 'Opens', es: 'Abre' }],
          rows: [
            [{ en: 'Amber Museum, Calle Duarte 61', es: 'Museo del Ámbar, calle Duarte 61' }, { en: 'Dominican amber with insects trapped inside', es: 'Ámbar dominicano con insectos atrapados dentro' }, { en: 'Monday to Friday, 9 AM to 5 PM; Saturday, 9 AM to 3 PM', es: 'Lunes a viernes, de 9 AM a 5 PM; sábado, de 9 AM a 3 PM' }],
            [{ en: 'Rum Legacy Museum, Calle Beller 11A', es: 'Rum Legacy Museum, calle Beller 11A' }, { en: 'A visit with an audio guide that ends with a tasting. Opened in 2026', es: 'Visita con audioguía que termina con una degustación. Abrió en 2026' }, { en: '8 AM to 5 PM', es: 'De 8 AM a 5 PM' }],
            [{ en: 'San Felipe fort', es: 'Fortaleza San Felipe' }, { en: 'The rooms of a fort from 1577; the yard is in the open', es: 'Las salas de un fuerte de 1577; el patio está al aire libre' }, { en: 'Usually Tuesday to Sunday, 9 AM to 5 PM', es: 'Normalmente de martes a domingo, de 9 AM a 5 PM' }],
          ],
        } },
        { p: {
          en: 'To go without a car, take the [guagua to Puerto Plata](page:getting-around): it goes straight through. Some old guides still recommend the cable car. Don’t go for it: it has been closed since June 2024.',
          es: 'Si no tienes carro, toma la [guagua a Puerto Plata](page:getting-around), que va directa. Algunas guías viejas todavía recomiendan el teleférico. No vayas por él: está cerrado desde junio de 2024.',
        } },
        { p: {
          en: 'Would you rather see the city with a guide? The [City Tour](page:excursions/city-tour) picks you up at your hotel, but it ends on the sand of Playa Dorada, so keep it for a dry day.',
          es: '¿Prefieres ver la ciudad con guía? El [City Tour](page:excursions/city-tour) te recoge en el hotel, pero termina en la arena de Playa Dorada, así que déjalo para un día sin lluvia.',
        } },
      ],
    },
    {
      id: 'another-day',
      heading: { en: 'What to leave for another day', es: 'Qué dejar para otro día' },
      body: [
        { list: [
          { en: '**The [waterfalls of Damajagua](post:damajagua).** The river rises fast, and the park shortens the routes or closes.', es: '**Los [charcos de Damajagua](post:damajagua).** El río crece rápido, y el parque acorta las rutas o cierra.' },
          { en: '**La Boca.** The track has puddles even when it is dry.', es: '**La Boca.** El camino tiene charcos hasta cuando no llueve.' },
          { en: '**Boats and snorkeling.** Heavy rain clouds the water of the bays for a day or two.', es: '**Los barcos y el snorkel.** La lluvia fuerte enturbia el agua de las bahías por un día o dos.' },
          { en: '**The trails of El Choco.** They get slippery. For [the caves](post:el-choco), ask the guides first.', es: '**Los senderos de El Choco.** Se ponen resbalosos. Para [las cuevas](post:el-choco), pregunta antes a los guías.' },
        ] },
        { p: {
          en: 'If you have booked an excursion, call before you leave the hotel. Ask whether it still goes and whether you can change the day.',
          es: 'Si tienes una excursión reservada, llama antes de salir del hotel. Pregunta si sale y si puedes cambiar el día.',
        } },
      ],
    },
    {
      id: 'when-it-rains',
      heading: { en: 'When it rains here', es: 'Cuándo llueve aquí' },
      body: [
        { p: {
          en: 'The north coast has its own calendar. The [driest months are June to September](page:tips#season), and it rains most in November and December, just when the busy time begins. If you come then, leave one free day in your plan, so that you can move a trip.',
          es: 'La costa norte tiene su propio calendario. Los [meses más secos son de junio a septiembre](page:tips#season), y llueve más en noviembre y diciembre, justo cuando empieza la temporada alta. Si vienes entonces, deja un día libre en tu plan para poder mover una excursión.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'rainiest-month',
      question: { en: 'What is the rainiest month in Cabarete?', es: '¿Cuál es el mes más lluvioso en Cabarete?' },
      answer: {
        en: 'November and December are the rainiest months on this coast. June to September are the driest.',
        es: 'Noviembre y diciembre son los meses más lluviosos de esta costa. Los más secos son de junio a septiembre.',
      },
    },
    {
      id: 'museums-on-monday',
      question: { en: 'Which museums in Puerto Plata open on Mondays?', es: '¿Qué museos de Puerto Plata abren los lunes?' },
      answer: {
        en: 'The Amber Museum opens on Mondays from 9 AM to 5 PM. The San Felipe fort usually closes that day.',
        es: 'El Museo del Ámbar abre los lunes de 9 AM a 5 PM. La Fortaleza San Felipe normalmente cierra ese día.',
      },
    },
  ],
  pages: ['activities', 'tips'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'eat', key: 'link.eat' }],
  sources: [SRC.amberMuseum, SRC.explorasPuertoPlata, SRC.explorasCableCar, SRC.diarioLibre, SRC.exploras27, SRC.explorasSosua, SRC.dominicanAbroad, SRC.osm],
};
