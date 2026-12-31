/** kitesurfing.mjs — How windsurfing and kitesurfing came to Cabarete, and where each thing is done. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'kitesurfing',
  slug: { en: 'how-kitesurfing-came-to-cabarete', es: 'como-llego-el-kitesurf-a-cabarete' },
  published: '2026-12-22',
  photo: 'assets/img/blog/kitesurfing.webp',
  topic: { en: 'Wind and waves', es: 'Viento y olas' },
  title: { en: 'How kitesurfing came to Cabarete', es: 'Cómo llegó el kitesurf a Cabarete' },
  description: {
    en: 'From the first windsurfing school in 1984 to a kiteboarding World Cup in 2004: why Cabarete has so much wind, and which beach suits what you want to do.',
    es: 'De la primera escuela de windsurf en 1984 a una Copa del Mundo de kite en 2004: por qué hay tanto viento en Cabarete y qué playa va con lo que buscas.',
  },
  h1: { en: 'How kitesurfing came to Cabarete', es: 'Cómo llegó el kitesurf a Cabarete' },
  answer: {
    en: 'It started with windsurfing. In December 1984 the Canadian Jean Laporte discovered the bay and opened Cabarete’s first windsurfing school. The first kitesurfing school followed in 1999, and in 2004 a World Cup brought 150 riders and thousands of spectators. The reason has not changed: between 250 and 300 days a year have enough wind for a kite.',
    es: 'Empezó con el windsurf. En diciembre de 1984, el canadiense Jean Laporte descubrió la bahía y abrió la primera escuela de windsurf de Cabarete. La primera escuela de kitesurf llegó en 1999, y en 2004 una Copa del Mundo reunió a 150 competidores y miles de espectadores. La razón sigue siendo la misma: entre 250 y 300 días al año hay viento para una cometa.',
  },
  sections: [
    {
      id: 'windsurfing',
      heading: { en: '1984: a sail in the bay', es: '1984: una vela en la bahía' },
      body: [
        { p: {
          en: 'Cabarete was [a small village](post:history) when Jean Laporte sailed its bay. He found flat water near the sand, waves on the reef farther out and wind almost every afternoon. He spread the word, a journalist named Tim Hall wrote about it, and windsurfers began to arrive.',
          es: 'Cabarete era [un pueblito](post:history) cuando Jean Laporte navegó en su bahía. Encontró agua plana cerca de la arena, olas en el arrecife de afuera y viento casi todas las tardes. Corrió la voz, un periodista llamado Tim Hall escribió sobre el lugar y empezaron a llegar windsurfistas.',
        } },
        { p: {
          en: 'In 1988 another Canadian, Claude Marois, brought the first championship. Through the late 80s and the 90s, Cabarete was one of the names every windsurfer knew.',
          es: 'En 1988 otro canadiense, Claude Marois, trajo el primer campeonato. A finales de los 80 y en los 90, Cabarete era uno de los nombres que todo windsurfista conocía.',
        } },
      ],
    },
    {
      id: 'kites',
      heading: { en: '1999: the kites arrive', es: '1999: llegan las cometas' },
      body: [
        { p: {
          en: 'The first kites were seen here in the 90s, and the first kitesurfing school opened in 1999. Today the kites gather at Bozo Beach and at the beach that took their name, Kite Beach, and the middle of the bay is left to the windsurfers.',
          es: 'Las primeras cometas se vieron aquí en los 90, y la primera escuela de kitesurf abrió en 1999. Hoy las cometas se juntan en Bozo Beach y en la playa que tomó su nombre, Kite Beach, y el centro de la bahía queda para el windsurf.',
        } },
        { p: {
          en: 'Five years later the sport was still so new that Time magazine had to explain what it was, in a story about the Cabarete World Cup of 2004. Today you can also see wing foils, paddleboards and children who learned to ride before they finished school.',
          es: 'Cinco años después, el deporte era todavía tan nuevo que la revista Time tuvo que explicar en qué consistía, en un artículo sobre la Copa del Mundo de Cabarete de 2004. Hoy también se ven wing foils, tablas de paddle y niños que aprendieron a navegar antes de terminar la escuela.',
        } },
      ],
    },
    {
      id: 'why-the-wind',
      heading: { en: 'Why there is so much wind', es: 'Por qué hay tanto viento' },
      body: [
        { p: {
          en: 'Trade winds blow from the east all year. In summer the land heats up during the day and pulls in more air from the sea, which is why the afternoons from June to August are the steadiest. In winter the fronts that come down from the north add wind of their own.',
          es: 'Los vientos alisios soplan del este todo el año. En verano la tierra se calienta durante el día y atrae más aire del mar, y por eso las tardes de junio a agosto son las más constantes. En invierno se suma el viento de los frentes que bajan del norte.',
        } },
        { p: {
          en: 'The day has its order: surf early in the morning, when the sea is smooth, and kites after lunch, when the wind picks up. The months are in [our tips](page:tips#wind).',
          es: 'El día tiene su orden: surf temprano por la mañana, con el mar liso, y cometas después de comer, cuando sube el viento. Los meses están en [los consejos](page:tips#wind).',
        } },
      ],
    },
    {
      id: 'which-beach',
      heading: { en: 'Which beach for what', es: 'Qué playa para qué' },
      body: [
        { table: {
          caption: { en: 'The beaches of Cabarete, from east to west', es: 'Las playas de Cabarete, de este a oeste' },
          head: [{ en: 'Beach', es: 'Playa' }, { en: 'What it is like', es: 'Cómo es' }, { en: 'Best for', es: 'Mejor para' }],
          rows: [
            ['La Boca', { en: 'The mouth of the Yásica river, with flat water among mangroves', es: 'La desembocadura del río Yásica, con agua plana entre manglares' }, { en: 'Experienced kiters, paddleboarding in the morning', es: 'Kitesurfistas con experiencia, paddle por la mañana' }],
            [{ en: 'Cabarete Bay', es: 'Bahía de Cabarete' }, { en: 'The town beach, wide, with restaurants on the sand', es: 'La playa del pueblo, amplia, con restaurantes en la arena' }, { en: 'Windsurfing, swimming', es: 'Windsurf, bañarse' }],
            ['Bozo Beach', { en: 'The western end of the bay', es: 'El extremo oeste de la bahía' }, { en: 'Kitesurfing', es: 'Kitesurf' }],
            ['Kite Beach', { en: 'Small chop inside the reef, waves outside', es: 'Olitas dentro del arrecife, olas fuera' }, { en: 'Learning to kite', es: 'Aprender kitesurf' }],
            ['Playa Encuentro', { en: 'Waves over a reef', es: 'Olas sobre un arrecife' }, { en: 'Surfing, in the morning', es: 'Surf, por la mañana' }],
          ],
        } },
      ],
    },
    {
      id: 'first-lesson',
      heading: { en: 'If you want to try', es: 'Si quieres probar' },
      body: [
        { p: {
          en: 'The beaches, the wind by season and how a course goes are in [our guide to kitesurfing in Cabarete](post:kitesurf-guide). In short:',
          es: 'Las playas, el viento por temporada y cómo es un curso están en [la guía de kitesurf en Cabarete](post:kitesurf-guide). En resumen:',
        } },
        { list: [
          { en: '**Take lessons from a certified instructor.** A kite pulls hard, and most accidents can be avoided by knowing what you are doing.', es: '**Toma clases con un instructor certificado.** La cometa tira fuerte, y la mayoría de los accidentes se evitan sabiendo lo que haces.' },
          { en: '**Leave several days.** You learn to fly the kite on the sand before you get on the board, and not every day has the same wind.', es: '**Reserva varios días.** Primero se aprende a volar la cometa en la arena y luego se pasa a la tabla, y no todos los días hay el mismo viento.' },
          { en: '**Book ahead from December to April,** the busiest months for the schools.', es: '**Reserva con tiempo de diciembre a abril,** cuando las escuelas tienen más gente.' },
          { en: '**Just want to watch?** Sit on [Kite Beach](page:activities#kitesurf) in the afternoon. It costs nothing.', es: '**¿Solo quieres mirar?** Siéntate en [Kite Beach](page:activities#kitesurf) por la tarde. No cuesta nada.' },
        ] },
      ],
    },
  ],
  faqs: [
    {
      id: 'since-when-kitesurfing',
      question: { en: 'Since when has there been kitesurfing in Cabarete?', es: '¿Desde cuándo hay kitesurf en Cabarete?' },
      answer: {
        en: 'The first kitesurfing school opened in 1999. Windsurfing came earlier: its first school dates from the mid-1980s.',
        es: 'La primera escuela de kitesurf abrió en 1999. El windsurf llegó antes: su primera escuela es de mediados de los años 80.',
      },
    },
    {
      id: 'windy-days',
      question: { en: 'How many windy days does Cabarete have?', es: '¿Cuántos días de viento tiene Cabarete?' },
      answer: {
        en: 'Between 250 and 300 days a year with enough wind for kitesurfing, according to the Dominican tourism board. The wind usually picks up around midday.',
        es: 'Entre 250 y 300 días al año con viento suficiente para el kitesurf, según la oficina de turismo dominicana. El viento suele subir hacia el mediodía.',
      },
    },
  ],
  pages: ['activities', 'events'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'tips', key: 'link.tips' }],
  sources: [SRC.dr1, SRC.cabareteDr, SRC.time, SRC.godrWind, SRC.surfMagazin, SRC.wikivoyageCabarete, SRC.ikoCabarete],
};
