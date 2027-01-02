/** damajagua.mjs — The 27 waterfalls of Damajagua from Cabarete: routes, ages, what to wear and when not to go.
 * Since January 2027 the drought leaves only the route of 7 waterfalls running (the user, 2027-01-01). When
 * the others are back, this has to change here and in the texts of activities, excursions and own-pages.
 */
import { SRC } from './sources.mjs';

export const post = {
  id: 'damajagua',
  slug: { en: '27-waterfalls-damajagua-from-cabarete', es: '27-charcos-damajagua-desde-cabarete' },
  published: '2026-12-27',
  photo: 'assets/img/excursions/damajagua.webp',
  topic: { en: 'Day trips', es: 'Excursiones' },
  title: { en: '27 waterfalls of Damajagua from Cabarete: how to visit', es: '27 Charcos de Damajagua desde Cabarete: cómo ir' },
  description: {
    en: 'How to visit the 27 waterfalls of Damajagua from Cabarete: the distance, why only 7 can be done now, the minimum age, what to wear and when rain closes them.',
    es: 'Cómo visitar los 27 Charcos de Damajagua desde Cabarete: la distancia, por qué ahora solo se hacen 7, la edad mínima, qué ponerse y cuándo los cierra la lluvia.',
  },
  h1: { en: 'The 27 waterfalls of Damajagua, from Cabarete', es: 'Los 27 Charcos de Damajagua, desde Cabarete' },
  answer: {
    en: 'Damajagua is 70 km from Cabarete, about 1 hour 20 minutes by car. You climb a canyon with a guide and come back down the river, sliding and jumping from pool to pool. At the moment you can only do 7 of the 27 waterfalls, because of the drought. The minimum age is 12 and the last tour leaves at 3 PM. Wear closed shoes, and don’t go after heavy rain, because the park can close.',
    es: 'Damajagua está a 70 km de Cabarete, 1 hora y 20 minutos en carro. Subes un cañón con un guía y bajas por el río, resbalando y saltando de charco en charco. En este momento solo se pueden hacer 7 de los 27 saltos, por la sequía. La edad mínima es de 12 años y el último tour sale a las 3 PM. Ve con zapatos cerrados y no después de lluvias fuertes, porque el parque puede cerrar.',
  },
  sections: [
    {
      id: 'what-it-is',
      heading: { en: 'What it is', es: 'Qué es' },
      body: [
        { p: {
          en: 'A river that comes down from the hills near Imbert and has cut a staircase of 27 falls and pools in the limestone. “Charco” means pool. It has been a protected natural monument since 2004, and the Environment Ministry runs it together with the association of local guides, founded in 1998. The entrance fees help the community that lives around it.',
          es: 'Un río que baja de las lomas cerca de Imbert y ha tallado en la piedra caliza una escalera de 27 saltos y pozas. Es monumento natural protegido desde 2004, y lo administran el Ministerio de Medio Ambiente y la asociación de guías del lugar, fundada en 1998. Lo que se paga en la entrada ayuda a la comunidad que vive alrededor.',
        } },
        { p: {
          en: 'It is popular: about 210,000 people came in 2024. The earlier you arrive, the more of the canyon you have to yourself.',
          es: 'Va mucha gente: unas 210,000 personas en 2024. Cuanto antes llegues, más cañón tendrás para ti.',
        } },
      ],
    },
    {
      id: 'routes',
      heading: { en: 'For now, only 7 waterfalls', es: 'Por ahora, solo 7 saltos' },
      body: [
        { p: {
          en: '**The drought has left a single route running in January 2027, the one of 7 waterfalls.** Those of 12 and 27 are stopped. The table shows the three, so you know what each one is when they are back.',
          es: '**La sequía ha dejado una sola ruta funcionando en enero de 2027, la de 7 saltos.** Las de 12 y 27 están paradas. En la tabla están las tres, para que sepas cómo es cada una cuando vuelvan.',
        } },
        { p: {
          en: 'All the routes work the same way: first you walk up through the forest, then you turn around and come down through the water. What changes is how high you go.',
          es: 'Todas las rutas funcionan igual: primero subes a pie por el bosque y luego das la vuelta y bajas por el agua. Lo que cambia es hasta dónde subes.',
        } },
        { table: {
          caption: { en: 'The three routes, when they are all running', es: 'Las tres rutas, cuando funcionan todas' },
          head: [{ en: 'Route', es: 'Ruta' }, { en: 'Time', es: 'Tiempo' }, { en: 'For whom', es: 'Para quién' }],
          rows: [
            [{ en: '7 waterfalls', es: '7 saltos' }, { en: '2 to 3 hours', es: 'De 2 a 3 horas' }, { en: 'A first visit', es: 'Una primera visita' }],
            [{ en: '12 waterfalls', es: '12 saltos' }, { en: 'About 3 hours', es: 'Unas 3 horas' }, { en: 'People in good shape', es: 'Gente en buena forma' }],
            [{ en: '27 waterfalls', es: '27 saltos' }, { en: 'About 4 hours', es: 'Unas 4 horas' }, { en: 'Active adults, for the whole canyon', es: 'Adultos activos, el cañón completo' }],
          ],
        } },
        { p: {
          en: 'The highest jumps are 7 or 8 meters, and none is compulsory: you can slide or use a ladder. Everyone wears a helmet and a life jacket. Even so, you will be in deep water, so you have to feel comfortable there.',
          es: 'Los saltos más altos son de 7 u 8 metros y ninguno es obligatorio: puedes resbalar o usar una escalera. Todo el mundo lleva casco y chaleco salvavidas. Aun así, vas a estar en agua profunda y tienes que sentirte a gusto en ella.',
        } },
      ],
    },
    {
      id: 'who-can-go',
      heading: { en: 'Ages and health', es: 'Edad y salud' },
      body: [
        { p: {
          en: 'The minimum age is 12. If your children are younger, there are other plans in [Cabarete with children](post:with-kids).',
          es: 'La edad mínima es de 12 años. Si tus hijos son más pequeños, hay otros planes en [Cabarete con niños](post:with-kids).',
        } },
        { p: {
          en: 'Tour companies do not take pregnant women or people with heart, back or breathing problems, and some set a weight limit.',
          es: 'Las empresas no llevan a mujeres embarazadas ni a personas con problemas de corazón, de espalda o de respiración, y algunas ponen un límite de peso.',
        } },
      ],
    },
    {
      id: 'getting-there',
      heading: { en: 'How to get there from Cabarete', es: 'Cómo llegar desde Cabarete' },
      body: [
        { list: [
          { en: '**With a tour.** The simplest way. [The guide’s excursion](page:excursions/damajagua) includes the pickup at your hotel, the way back and a buffet lunch, and you can add a zipline. When you book, ask what time it leaves.', es: '**Con una excursión.** Lo más sencillo. [La de esta guía](page:excursions/damajagua) incluye la recogida en tu hotel, el regreso y un almuerzo buffet, y puedes añadir el zipline. Al reservar, pregunta a qué hora sale.' },
          { en: '**By car.** Take the road through Sosúa and Puerto Plata and then the one to Santiago; the park is signposted before Imbert, at Llanos de Pérez. There is parking. At the visitor center you pay and they give you a guide. The last tour leaves at 3 PM, so be there well before.', es: '**En carro.** Toma la carretera por Sosúa y Puerto Plata y luego la de Santiago; el parque está señalizado antes de Imbert, en Llanos de Pérez. Hay parqueo. En el centro de visitantes pagas y te asignan un guía. El último tour sale a las 3 PM, así que llega con tiempo.' },
          { en: '**By taxi.** Agree beforehand on the fare and on whether the driver waits for you. [How taxis work here](page:getting-around).', es: '**En taxi.** Acuerda antes el precio y si el chofer te espera. [Cómo funcionan los taxis aquí](page:getting-around).' },
        ] },
        { p: {
          en: 'If you go on your own, know that the park publishes no price list and that the figures on the internet do not match. The entrance includes the guide, the helmet and the life jacket. Bring cash, and something for the guide’s tip.',
          es: 'Si vas por tu cuenta, ten en cuenta que el parque no publica una lista de precios y que las cifras que circulan por internet no coinciden. La entrada incluye el guía, el casco y el chaleco. Lleva efectivo, y algo para la propina del guía.',
        } },
      ],
    },
    {
      id: 'what-to-bring',
      heading: { en: 'What to wear and bring', es: 'Qué ponerse y qué llevar' },
      body: [
        { list: [
          { en: 'Closed water shoes. Sandals and flip-flops are not allowed; you can rent shoes at the entrance.', es: 'Zapatos de agua cerrados. No dejan entrar con sandalias ni chancletas; en la entrada se alquilan zapatos.' },
          { en: 'Swimwear, and over it a shirt and shorts that can scrape against the rock.', es: 'Traje de baño y, encima, camiseta y pantalón corto que se puedan raspar con la roca.' },
          { en: 'Dry clothes and a towel for the way back. They stay in the car or in a locker, because you go up with empty hands.', es: 'Ropa seca y una toalla para la vuelta. Se quedan en el carro o en un casillero, porque se sube con las manos vacías.' },
          { en: 'A waterproof case if you want to take your phone.', es: 'Una funda impermeable si quieres llevar el teléfono.' },
        ] },
      ],
    },
    {
      id: 'rain',
      heading: { en: 'When not to go', es: 'Cuándo no ir' },
      body: [
        { p: {
          en: 'The river decides. In 2024 the floods closed the park for 21 days, and when the water is high the guides shorten the routes. On this coast [November and December are the rainiest months and June to September the driest](page:tips#season). If it has rained a lot in the last day or two, ask before you leave. We have a list of [plans for a rainy day](post:rainy-days).',
          es: 'Manda el río. En 2024 las crecidas cerraron el parque 21 días, y cuando hay mucha agua los guías acortan las rutas. En esta costa [noviembre y diciembre son los meses más lluviosos, y de junio a septiembre los más secos](page:tips#season). Si ha llovido mucho en el último día o dos, pregunta antes de salir. Tenemos una lista de [planes para un día de lluvia](post:rainy-days).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'damajagua-distance',
      question: { en: 'How far are the 27 waterfalls from Cabarete?', es: '¿A qué distancia de Cabarete están los 27 Charcos?' },
      answer: {
        en: 'About 70 km by road, 1 hour 20 minutes by car without stops. With the 2 or 3 hours in the river, count on most of the day.',
        es: 'A unos 70 km por carretera, 1 hora y 20 minutos en carro sin paradas. Con las 2 o 3 horas en el río, cuenta con casi todo el día.',
      },
    },
    {
      id: 'damajagua-age',
      question: { en: 'What is the minimum age for the 27 waterfalls of Damajagua?', es: '¿Cuál es la edad mínima para los 27 Charcos de Damajagua?' },
      answer: {
        en: 'The minimum age is 12. The last tour of the day leaves at 3 PM.',
        es: 'La edad mínima es de 12 años. El último tour del día sale a las 3 PM.',
      },
    },
    {
      id: 'damajagua-swim',
      question: { en: 'Do you need to know how to swim for Damajagua?', es: '¿Hay que saber nadar para ir a Damajagua?' },
      answer: {
        en: 'You don’t have to be a strong swimmer, because everyone wears a life jacket and goes with a guide. But some pools are deep, and some companies ask for people who swim with confidence.',
        es: 'No hace falta nadar muy bien, porque todos llevan chaleco y van con guía. Pero hay pozas profundas, y algunas empresas piden que nades con soltura.',
      },
    },
    {
      id: 'damajagua-jumps',
      question: { en: 'Do you have to jump at the 27 waterfalls?', es: '¿Es obligatorio saltar en los 27 Charcos?' },
      answer: {
        en: 'No. At every fall you can slide down or use a ladder instead, and the guide shows you where.',
        es: 'No. En cada salto puedes bajar resbalando o por una escalera, y el guía te enseña por dónde.',
      },
    },
  ],
  pages: ['activities', 'excursions'],
  next: [{ page: 'excursions', key: 'link.excursions' }, { page: 'activities', key: 'link.activities' }],
  sources: [SRC.exploras27, SRC.godr27, SRC.saltos, SRC.osm, { by: 'user', checked: '2027-01-01' }],
};
