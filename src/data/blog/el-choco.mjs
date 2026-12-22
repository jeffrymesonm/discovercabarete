/** el-choco.mjs — El Choco: the caves, the lagoon and the birds behind Cabarete, and how to visit. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'el-choco',
  slug: { en: 'el-choco-caves-and-lagoon', es: 'el-choco-cuevas-y-laguna' },
  published: '2026-12-22',
  photo: 'assets/img/blog/el-choco.webp',
  topic: { en: 'Nature', es: 'Naturaleza' },
  title: { en: 'El Choco: the caves and lagoon behind Cabarete', es: 'El Choco: las cuevas y la laguna de Cabarete' },
  description: {
    en: 'What there is to see in El Choco, the protected area behind Cabarete: caves with pools to swim in, a lagoon and birds. How to get there and what to bring.',
    es: 'Qué se ve en El Choco, el área protegida detrás de Cabarete: cuevas con pozas para bañarse, una laguna y aves. Cómo llegar, qué llevar y por qué ir con guía.',
  },
  h1: { en: 'El Choco, the wild side of Cabarete', es: 'El Choco, el lado verde de Cabarete' },
  answer: {
    en: 'El Choco is a protected area of about 77 km² that begins at the edge of Cabarete, with limestone caves, pools of fresh water, forest and a lagoon. The entrance to the caves is at the end of Callejón de la Loma, a short ride from the main street. Go with a guide: the paths are not marked. Bring swimwear, shoes with a good grip and cash.',
    es: 'El Choco es un área protegida de unos 77 km² que empieza a la salida de Cabarete, con cuevas de piedra caliza, pozas de agua dulce, bosque y una laguna. La entrada a las cuevas está al final del Callejón de la Loma, a poca distancia de la calle principal. Ve con guía, porque los senderos no están marcados. Lleva traje de baño, zapatos que agarren bien y efectivo.',
  },
  sections: [
    {
      id: 'what-it-is',
      heading: { en: 'A park with two names', es: 'Un parque con dos nombres' },
      body: [
        { p: {
          en: 'Everybody calls it El Choco National Park. On paper it is the Lagunas Cabarete y Goleta Natural Monument, protected by laws of 2000 and 2004. It runs from the lagoon, just behind the town, to the first hills of the Cordillera Septentrional.',
          es: 'Todo el mundo lo llama Parque Nacional El Choco. En los papeles es el Monumento Natural Lagunas Cabarete y Goleta, protegido por leyes de 2000 y 2004. Va desde la laguna, justo detrás del pueblo, hasta las primeras lomas de la Cordillera Septentrional.',
        } },
        { p: {
          en: 'The round green hills are mogotes: limestone that the rain has worn away from inside. The same water made the caves, more than 200 of them, and today it feeds one of the important reserves of fresh water on the island.',
          es: 'Las lomas redondas y verdes son mogotes: piedra caliza que la lluvia ha ido gastando por dentro. Esa misma agua hizo las cuevas, más de 200, y hoy alimenta una de las reservas de agua dulce importantes de la isla.',
        } },
      ],
    },
    {
      id: 'the-caves',
      heading: { en: 'The caves', es: 'Las cuevas' },
      body: [
        { p: {
          en: 'Visits began around 1986 with a diver and explorer known as Jungle John. Since 2010 the local guides have had their own association, and they are the ones who take you in.',
          es: 'Las visitas empezaron hacia 1986 con un buzo y explorador conocido como Jungle John. Desde 2010 los guías del lugar tienen su propia asociación, y son ellos quienes te llevan.',
        } },
        { p: {
          en: 'The usual tour takes about an hour and a half, through forest and down into a few caves with stalactites, bats and small fish. In some of them you can swim in a pool of clear fresh water. The electric light sometimes fails, so guides carry flashlights.',
          es: 'El recorrido habitual dura cerca de hora y media: un tramo de bosque y luego la bajada a unas cuantas cuevas con estalactitas, murciélagos y peces pequeños. En algunas te puedes bañar en una poza de agua dulce y clara. La luz eléctrica a veces falla, y por eso los guías llevan linternas.',
        } },
        { p: {
          en: 'There are steps, wet floors and little light. It is not a good visit for anyone who has trouble walking.',
          es: 'Hay escalones, suelos mojados y poca luz. No es una buena visita para quien camina con dificultad.',
        } },
      ],
    },
    {
      id: 'lagoon-and-birds',
      heading: { en: 'The lagoon, the birds and the trails', es: 'La laguna, las aves y los senderos' },
      body: [
        { list: [
          { en: '**The lagoon.** The guides’ association offers boat tours, and the edges of the water are mangrove.', es: '**La laguna.** La asociación de guías ofrece paseos en bote, y las orillas son de manglar.' },
          { en: '**Birds.** Go early. Among those you may see are the broad-billed tody, the Hispaniolan lizard-cuckoo and the palmchat, the national bird, known here as the cigua palmera.', es: '**Aves.** Ve temprano. Entre las que se pueden ver están el barrancolí, el pájaro bobo y la cigua palmera, el ave nacional.' },
          { en: '**On horseback or by mountain bike.** There are tours of both kinds. Ask in town the day before.', es: '**A caballo o en bicicleta de montaña.** Hay recorridos de los dos tipos. Pregunta en el pueblo el día antes.' },
        ] },
      ],
    },
    {
      id: 'how-to-visit',
      heading: { en: 'How to visit', es: 'Cómo visitarlo' },
      body: [
        { steps: [
          { en: '**Get to the entrance.** From the traffic light on the main street, follow Callejón de la Loma to the end. It is a short ride by [motoconcho or taxi](page:getting-around).', es: '**Llega a la entrada.** Desde el semáforo de la calle principal, sigue el Callejón de la Loma hasta el final. En [motoconcho o en taxi](page:getting-around) es un trayecto corto.' },
          { en: '**Go to the caves office** and ask for a guide of the association. Agree on what the tour includes and what it costs before you start.', es: '**Ve a la oficina de las cuevas** y pide un guía de la asociación. Acuerda qué incluye el recorrido y cuánto cuesta antes de empezar.' },
          { en: '**Put on the helmet,** and a life vest if you are going to swim. They are part of the visit.', es: '**Ponte el casco,** y un chaleco salvavidas si te vas a bañar. Son parte de la visita.' },
          { en: '**Leave everything as you found it.** Don’t touch the formations, and don’t go into the caves alone.', es: '**Déjalo todo como estaba.** No toques las formaciones ni entres en las cuevas por tu cuenta.' },
        ] },
        { p: {
          en: 'What to bring: swimwear, a towel, closed shoes that can get wet, insect repellent, water and cash in small bills. It is a good plan for a day without wind.',
          es: 'Qué llevar: traje de baño, toalla, zapatos cerrados que se puedan mojar, repelente, agua y efectivo en billetes pequeños. Es un buen plan para un día sin viento.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'choco-guide',
      question: { en: 'Do you need a guide in El Choco?', es: '¿Hace falta guía en El Choco?' },
      answer: {
        en: 'For the caves, yes: you go in with a local guide. For the trails it is strongly recommended, because the paths are not marked and it is easy to get lost.',
        es: 'Para las cuevas, sí: se entra con un guía local. Para los senderos es muy recomendable, porque no están marcados y es fácil perderse.',
      },
    },
    {
      id: 'choco-how-long',
      question: { en: 'How long does a visit to the Cabarete caves take?', es: '¿Cuánto dura la visita a las cuevas de Cabarete?' },
      answer: {
        en: 'About an hour and a half for the usual tour. Allow half a day if you add the lagoon or a horseback ride.',
        es: 'Cerca de hora y media el recorrido habitual. Calcula medio día si añades la laguna o un paseo a caballo.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.wikipediaChoco, SRC.birding, SRC.extreme],
};
