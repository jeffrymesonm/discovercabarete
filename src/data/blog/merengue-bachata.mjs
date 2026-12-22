/** merengue-bachata.mjs — Merengue and bachata: where they come from, how they differ, where to dance. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'merengue-bachata',
  slug: { en: 'merengue-and-bachata', es: 'merengue-y-bachata' },
  published: '2026-12-22',
  photo: 'assets/img/blog/merengue-bachata.webp',
  topic: { en: 'Music and dance', es: 'Música y baile' },
  title: { en: 'Merengue and bachata: what to know before you dance', es: 'Merengue y bachata: qué saber antes de bailar' },
  description: {
    en: 'The two dances you will hear everywhere in Cabarete: where merengue and bachata come from, how to tell them apart and how to join in without knowing the steps.',
    es: 'Los dos bailes que vas a oír en todo Cabarete: de dónde vienen el merengue y la bachata, cómo se distinguen y cómo animarte aunque no sepas los pasos.',
  },
  h1: { en: 'Merengue and bachata, for beginners', es: 'Merengue y bachata para principiantes' },
  answer: {
    en: 'Merengue and bachata are the two great Dominican dances, and both are on UNESCO’s list of intangible heritage: merengue since 2016 and bachata since 2019. Merengue is fast and cheerful, with accordion, drum and saxophone. Bachata is slower and led by the guitar, with lyrics about love and longing. Both are danced in pairs, and in Cabarete there are nights for them from Tuesday to Friday.',
    es: 'El merengue y la bachata son los dos grandes bailes dominicanos, y ambos están en la lista del patrimonio inmaterial de la UNESCO: el merengue desde 2016 y la bachata desde 2019. El merengue es rápido y alegre, con acordeón, tambora y saxofón. La bachata es más lenta y la lleva la guitarra, con letras de amor y nostalgia. Los dos se bailan en pareja, y en Cabarete hay noches para bailar de martes a viernes.',
  },
  sections: [
    {
      id: 'tell-them-apart',
      heading: { en: 'How to tell them apart', es: 'Cómo distinguirlos' },
      body: [
        { table: {
          caption: { en: 'Merengue and bachata compared', es: 'Merengue y bachata, comparados' },
          head: [{ en: 'What to notice', es: 'En qué fijarse' }, { en: 'Merengue', es: 'Merengue' }, { en: 'Bachata', es: 'Bachata' }],
          rows: [
            [{ en: 'Speed', es: 'Velocidad' }, { en: 'Fast, made for moving', es: 'Rápido, para moverse' }, { en: 'Slower, made for holding close', es: 'Más lenta, para bailar pegados' }],
            [{ en: 'What you hear', es: 'Qué suena' }, { en: 'Accordion, drum, saxophone', es: 'Acordeón, tambora, saxofón' }, { en: 'Guitars, bongos, maracas, güiro and bass', es: 'Guitarras, bongós, maracas, güira y bajo' }],
            [{ en: 'The step', es: 'El paso' }, { en: 'The couple turns in circles', es: 'La pareja da vueltas en círculo' }, { en: 'Eight counts, with a movement of the hips', es: 'Ocho tiempos, con un golpe de cadera' }],
            [{ en: 'The mood', es: 'El ánimo' }, { en: 'Cheerful, a little flirtatious', es: 'Alegre, con algo de coqueteo' }, { en: 'Love, passion and nostalgia', es: 'Amor, pasión y nostalgia' }],
          ],
        } },
      ],
    },
    {
      id: 'merengue',
      heading: { en: 'Merengue comes from the north', es: 'El merengue es del norte' },
      body: [
        { p: {
          en: 'UNESCO places the cradle of merengue in the north of the country, the region you are in. Children learn it early, by watching and copying, and it is played at parties, festivals and even political campaigns.',
          es: 'La UNESCO sitúa la cuna del merengue en el norte del país, la región donde estás. Los niños lo aprenden pronto, mirando e imitando, y suena en fiestas, festivales y hasta en campañas políticas.',
        } },
        { p: {
          en: 'It has its own day, November 26, by a presidential decree of 2005, and a festival every year in Puerto Plata, less than an hour from Cabarete.',
          es: 'Tiene su propio día, el 26 de noviembre, por un decreto presidencial de 2005, y un festival cada año en Puerto Plata, a menos de una hora de Cabarete.',
        } },
      ],
    },
    {
      id: 'bachata',
      heading: { en: 'Bachata was first the word for a party', es: 'Bachata quería decir fiesta' },
      body: [
        { p: {
          en: 'Before it was a kind of music, a bachata was a lively get-together. The sound grew out of the bolero, mixed with son, cha-cha-chá and merengue. A small group is enough: one or two guitars, a bass, bongos, maracas and a güiro, with one of the musicians singing.',
          es: 'Antes de ser un género, una bachata era una reunión alegre. La música nació del bolero, mezclado con son, chachachá y merengue. Basta un grupo pequeño: una o dos guitarras, bajo, bongós, maracas y güira, con uno de los músicos cantando.',
        } },
        { p: {
          en: 'You will hear it in corner stores, in guaguas and on the beach, not only in clubs.',
          es: 'La vas a oír en los colmados, en las guaguas y en la playa, no solo en las discotecas.',
        } },
      ],
    },
    {
      id: 'join-in',
      heading: { en: 'How to join in', es: 'Cómo animarse' },
      body: [
        { list: [
          { en: '**Start with merengue.** It is a march: one step on every beat, right, left, right, left. Let the knees do the rest.', es: '**Empieza por el merengue.** Es una marcha: un paso en cada golpe, derecha, izquierda, derecha, izquierda. Las rodillas hacen lo demás.' },
          { en: '**For bachata, count to four.** Three steps to one side and a tap with the hip, then three steps back and another tap. That makes the eight.', es: '**En la bachata, cuenta hasta cuatro.** Tres pasos a un lado y un toque con la cadera; tres pasos de vuelta y otro toque. Son los ocho tiempos.' },
          { en: '**Asking somebody to dance is normal,** and so is saying no with a smile. One song is one song.', es: '**Sacar a bailar es normal,** y decir que no con una sonrisa, también. Una canción es solo una canción.' },
          { en: '**Watch first.** Stay near the edge of the floor for a couple of songs and copy a couple you like.', es: '**Mira primero.** Quédate un par de canciones al borde de la pista y copia a una pareja que te guste.' },
        ] },
      ],
    },
    {
      id: 'where',
      heading: { en: 'Where to dance in Cabarete', es: 'Dónde bailar en Cabarete' },
      body: [
        { p: {
          en: 'From Tuesday to Friday there is a dance night every day, and the place changes with the day. [See where it is tonight](page:dance), and read [how to get back](page:getting-around#taxi) before you go out.',
          es: 'De martes a viernes hay noche de baile todos los días, y el sitio cambia según el día. [Mira dónde toca hoy](page:dance), y lee [cómo volver](page:getting-around#taxi) antes de salir.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'merengue-or-bachata-easier',
      question: { en: 'Which is easier to learn, merengue or bachata?', es: '¿Qué es más fácil de aprender, el merengue o la bachata?' },
      answer: {
        en: 'Merengue, for most people: it is one step per beat, like marching. Bachata has a count of eight with a tap of the hip, which takes a little more practice.',
        es: 'El merengue, para la mayoría: es un paso por golpe, como una marcha. La bachata se cuenta en ocho tiempos, con un toque de cadera, y pide un poco más de práctica.',
      },
    },
    {
      id: 'merengue-day',
      question: { en: 'When is National Merengue Day?', es: '¿Cuándo es el Día Nacional del Merengue?' },
      answer: {
        en: 'November 26. It was established by presidential decree in 2005.',
        es: 'El 26 de noviembre. Se estableció por decreto presidencial en 2005.',
      },
    },
  ],
  pages: ['dance'],
  next: [{ page: 'dance', key: 'link.dance' }, { page: 'getting-around', key: 'link.gettingAround' }],
  sources: [SRC.unescoMerengue, SRC.unescoBachata],
};
