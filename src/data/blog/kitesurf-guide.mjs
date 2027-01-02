/** kitesurf-guide.mjs — Kitesurfing in Cabarete, to plan it: which beach, the wind by season and how a course goes. Its history is in kitesurfing.mjs. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'kitesurf-guide',
  slug: { en: 'kitesurfing-in-cabarete', es: 'kitesurf-en-cabarete' },
  published: '2026-12-30',
  photo: 'assets/img/pages/activities.webp',
  topic: { en: 'Wind and waves', es: 'Viento y olas' },
  title: { en: 'Kitesurfing in Cabarete: beaches, wind and lessons', es: 'Kitesurf en Cabarete: playas, viento y clases' },
  description: {
    en: 'Kitesurfing in Cabarete: which beach suits your level, the wind by season and time of day, the kite sizes to bring and how long a beginner course takes.',
    es: 'Kitesurf en Cabarete: qué playa va con tu nivel, el viento según la temporada y la hora, qué tamaños de cometa traer y cuánto dura un curso para principiantes.',
  },
  h1: { en: 'Kitesurfing in Cabarete', es: 'Kitesurf en Cabarete' },
  answer: {
    en: 'In Cabarete people kitesurf at Kite Beach, just west of town, where there are many schools, and at Bozo Beach, the western end of the bay, which has more room. The wind is strongest and steadiest from June to August, and it is usually good from December to April too. It picks up around midday. If you are starting from zero, set aside about five days: a beginner course takes 8 to 10 hours.',
    es: 'En Cabarete se hace kitesurf en Kite Beach, justo al oeste del pueblo, donde hay muchas escuelas, y en Bozo Beach, el extremo oeste de la bahía, que tiene más espacio. El viento es más fuerte y constante de junio a agosto, y de diciembre a abril también suele ser bueno. Sube hacia el mediodía. Si empiezas de cero, reserva unos cinco días: un curso para principiantes tiene de 8 a 10 horas.',
  },
  sections: [
    {
      id: 'which-beach',
      heading: { en: 'Which beach for your level', es: 'Qué playa va con tu nivel' },
      body: [
        { table: {
          caption: { en: 'Where to kitesurf in and around Cabarete', es: 'Dónde hacer kitesurf en Cabarete y cerca' },
          head: [{ en: 'Beach', es: 'Playa' }, { en: 'The water', es: 'El agua' }, { en: 'Level', es: 'Nivel' }, { en: 'Keep in mind', es: 'Ten en cuenta' }],
          rows: [
            ['Kite Beach', { en: 'Small chop inside the reef, waves on it', es: 'Olitas dentro del arrecife, olas encima de él' }, { en: 'All, from the first lesson', es: 'Todos, desde la primera clase' }, { en: 'It gets crowded, and in summer there is little sand left', es: 'Se llena, y en verano queda poca arena' }],
            ['Bozo Beach', { en: 'Choppier, with the reef about 800 m out', es: 'Más movida, con el arrecife a unos 800 m' }, { en: 'All', es: 'Todos' }, { en: 'Waves break hard on the shore some days, above all from February to April', es: 'Algunos días las olas rompen fuerte en la orilla, sobre todo de febrero a abril' }],
            ['La Boca', { en: 'Flat: it is the mouth of the river', es: 'Plana: es la desembocadura del río' }, { en: 'With experience', es: 'Con experiencia' }, { en: 'Only a few kites fit, and there are trees on the bank', es: 'Caben pocas cometas y hay árboles en la orilla' }],
            ['Playa Encuentro', { en: 'Waves over a reef', es: 'Olas sobre arrecife' }, { en: 'Intermediate and up', es: 'Intermedio o más' }, { en: 'Sea urchins and shallow reef. The mornings are for [surfing](post:surfing)', es: 'Erizos y arrecife poco profundo. Las mañanas son del [surf](post:surfing)' }],
          ],
        } },
        { p: {
          en: 'The bay is shared. The center is for windsurfing and for people who swim, so launch and land at the western end. At Easter, water sports in the bay usually stop for three or four days: if you come then, ask your school first.',
          es: 'La bahía se comparte. El centro es para el windsurf y para quien se baña, así que levanta y baja la cometa en el extremo oeste. En Semana Santa los deportes acuáticos suelen parar tres o cuatro días en la bahía: si vienes en esas fechas, pregunta antes a tu escuela.',
        } },
      ],
    },
    {
      id: 'wind',
      heading: { en: 'The wind, by season and by hour', es: 'El viento, por temporada y por hora' },
      body: [
        { table: {
          caption: { en: 'Wind and kites by season', es: 'Viento y cometas por temporada' },
          head: [{ en: 'Season', es: 'Temporada' }, { en: 'Usual wind', es: 'Viento habitual' }, { en: 'Kites to bring', es: 'Cometas para traer' }],
          rows: [
            [{ en: 'Summer, best from June to August', es: 'Verano, mejor de junio a agosto' }, { en: '16 to 30 knots, the steadiest', es: 'De 16 a 30 nudos, el más constante' }, { en: '7 to 11 m²', es: 'De 7 a 11 m²' }],
            [{ en: 'Winter, December to April', es: 'Invierno, de diciembre a abril' }, { en: '14 to 24 knots, less regular', es: 'De 14 a 24 nudos, menos regular' }, { en: '9 to 16 m², most days 11 or 12', es: 'De 9 a 16 m², casi siempre 11 o 12' }],
            [{ en: 'October and November', es: 'Octubre y noviembre' }, { en: 'The months with the least reliable wind', es: 'Los meses con el viento menos seguro' }, { en: 'Don’t plan the trip around kitesurfing', es: 'No organices el viaje solo por el kitesurf' }],
          ],
        } },
        { p: {
          en: 'Mornings are calm. The wind usually rises around midday, in winter often at one or two in the afternoon, and on a normal day it lasts until sunset. It comes from the right as you look at the sea, partly toward the beach. If you want fewer people on the water, go out at lunchtime or late in the afternoon.',
          es: 'Las mañanas son tranquilas. El viento suele subir hacia el mediodía, en invierno muchas veces a la una o las dos de la tarde, y en un día normal dura hasta el atardecer. Llega desde la derecha, mirando al mar, y un poco hacia la playa. Si quieres menos gente en el agua, sal a la hora de comer o al final de la tarde.',
        } },
        { photo: 'assets/img/trail/8.webp', tall: true },
      ],
    },
    {
      id: 'learning',
      heading: { en: 'Learning from zero', es: 'Aprender desde cero' },
      body: [
        { p: {
          en: 'The beginner courses that the International Kiteboarding Organization (IKO) lists for Cabarete take 8 to 10 hours, spread over five days. The usual order of a course is this:',
          es: 'Los cursos para principiantes que la organización internacional de kitesurf (IKO) anuncia en Cabarete tienen de 8 a 10 horas, repartidas en cinco días. El orden habitual de un curso es este:',
        } },
        { steps: [
          { en: '**The kite:** safety, setting up the gear, taking off and flying.', es: '**La cometa:** seguridad, montar el equipo, levantarla y volarla.' },
          { en: '**The water, without a board:** the kite pulls you along, and you learn to lift it again when it falls.', es: '**El agua, sin tabla:** la cometa te arrastra, y aprendes a levantarla de nuevo cuando se cae.' },
          { en: '**The board:** standing up in the water and the first short rides downwind.', es: '**La tabla:** ponerte de pie desde el agua y los primeros tramos cortos a favor del viento.' },
        ] },
        { p: {
          en: 'Those steps end with short rides. Riding on your own takes more hours. And Cabarete is not the easiest place to learn. There is no shallow lagoon to stand in, the water has some chop and in winter there are many people. What it does have is wind, warm water and many schools.',
          es: 'Esos pasos terminan en tramos cortos. Para navegar por tu cuenta hacen falta más horas. Y Cabarete no es el sitio más fácil para aprender. No hay una laguna poco profunda donde puedas pararte, el agua se mueve un poco y en invierno hay mucha gente. Lo que sí tiene es viento, agua cálida y muchas escuelas.',
        } },
      ],
    },
    {
      id: 'before-you-book',
      heading: { en: 'What to ask the school', es: 'Qué preguntar a la escuela' },
      body: [
        { list: [
          { en: '**Is the instructor certified?** Several schools here teach with IKO instructors.', es: '**¿El instructor está certificado?** Varias escuelas de aquí dan clases con instructores de la IKO.' },
          { en: '**How many students are there per instructor,** and do you share the kite?', es: '**¿Cuántos alumnos hay por instructor?** ¿Se comparte la cometa?' },
          { en: '**What happens to the hours if there is no wind?** Leave a spare day or two at the end of the trip.', es: '**¿Qué pasa con las horas si no hay viento?** Deja uno o dos días libres al final del viaje.' },
          { en: '**Who comes to get me if I drift away?** One guide says there are no rescue boats in Cabarete, and that schools send another instructor.', es: '**¿Quién va a buscarme si me alejo?** Una guía dice que en Cabarete no hay botes de rescate y que las escuelas mandan a otro instructor.' },
          { en: '**What do I need to take part?** You have to know how to swim. The minimum age and weight depend on the school.', es: '**¿Qué hace falta para participar?** Hay que saber nadar. La edad y el peso mínimos dependen de la escuela.' },
        ] },
        { p: {
          en: 'You won’t need a full wetsuit: a rash vest in summer, and a thin or short one in winter if you feel the cold. Check too that [your insurance](page:tips#insurance) covers kitesurfing.',
          es: 'No necesitas un traje de neopreno completo: una camiseta de licra en verano y, si eres friolento, uno fino o corto en invierno. Revisa también que [tu seguro](page:tips#insurance) cubra el kitesurf.',
        } },
      ],
    },
    {
      id: 'no-kite',
      heading: { en: 'If you don’t kite, or there is no wind', es: 'Si no haces kite, o no hay viento' },
      body: [
        { p: {
          en: 'Watching is free: sit at Kite Beach in the middle of the afternoon. On a morning without wind there is [surfing at Playa Encuentro](post:surfing), a paddleboard in the bay or [the caves of El Choco](post:el-choco). If it stays calm all day, slide down the [pools of Damajagua](page:excursions/damajagua) or, if you are a group, take [a private catamaran](page:excursions/catamaran) from Sosúa. And if you wonder how all this began, here is [how kitesurfing came to Cabarete](post:kitesurfing).',
          es: 'Mirar es gratis: siéntate en Kite Beach a media tarde. En una mañana sin viento hay [surf en Playa Encuentro](post:surfing), paddleboard en la bahía o [las cuevas de El Choco](post:el-choco). Si no sopla en todo el día, baja por los [charcos de Damajagua](page:excursions/damajagua) o, si son un grupo, sal en [un catamarán privado](page:excursions/catamaran) desde Sosúa. Y si te preguntas cómo empezó todo esto, aquí está [cómo llegó el kitesurf a Cabarete](post:kitesurfing).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'kitesurf-how-long',
      question: { en: 'How long does it take to learn to kitesurf in Cabarete?', es: '¿Cuánto se tarda en aprender kitesurf en Cabarete?' },
      answer: {
        en: 'Set aside about five days. The beginner courses listed for Cabarete take 8 to 10 hours, and the goal at the end is short rides. Riding on your own takes more practice, and the wind decides when there is class.',
        es: 'Reserva unos cinco días. Los cursos para principiantes que se anuncian en Cabarete tienen de 8 a 10 horas, y la meta al terminar son tramos cortos. Navegar por tu cuenta pide más práctica, y el viento decide cuándo hay clase.',
      },
    },
    {
      id: 'kitesurf-best-months',
      question: { en: 'What is the best month to kitesurf in Cabarete?', es: '¿Cuál es el mejor mes para hacer kitesurf en Cabarete?' },
      answer: {
        en: 'June, July and August have the strongest and steadiest wind. From December to April it is usually good too, though lighter and less regular. October and November are the least reliable months.',
        es: 'Junio, julio y agosto tienen el viento más fuerte y constante. De diciembre a abril también suele ser bueno, aunque más flojo y menos regular. Octubre y noviembre son los meses menos seguros.',
      },
    },
    {
      id: 'kite-beach-or-bozo',
      question: { en: 'Kite Beach or Bozo Beach: which is better?', es: '¿Kite Beach o Bozo Beach: cuál es mejor?' },
      answer: {
        en: 'Kite Beach has more schools, smaller waves on the shore and the reef closer, but less room. Bozo Beach has more sand to launch and land and a wider bay, with choppier water and stronger waves on the shore in winter.',
        es: 'Kite Beach tiene más escuelas, olas más pequeñas en la orilla y el arrecife más cerca, pero menos espacio. Bozo Beach tiene más arena para levantar y bajar la cometa y una bahía más ancha, con el agua más movida y olas más fuertes en la orilla en invierno.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'tips', key: 'link.tips' }],
  sources: [SRC.ikoCabarete, SRC.ikoCourse, SRC.hours57, SRC.mackite, SRC.unplugBozo, SRC.wikivoyageCabarete, SRC.godrCabarete, SRC.kiteLevels],
};
