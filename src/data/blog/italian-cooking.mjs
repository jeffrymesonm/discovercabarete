/**
 * italian-cooking.mjs — The Italian cooking class of Casa Padura: who teaches it, how it goes, the
 * house, and the price, the group and the dates. The price, the size of the group, Playa Encuentro
 * and the photos and the video come from the user, who got them from Elsa (2026-12-29); the rest,
 * from the two visits cited at the end. Its card is in src/data/activities.mjs: same price, same group.
 */
import { SRC } from './sources.mjs';

export const post = {
  id: 'italian-cooking',
  slug: { en: 'italian-cooking-class-cabarete', es: 'clase-de-cocina-italiana-cabarete' },
  published: '2026-12-29',
  photo: 'assets/img/blog/italian-cooking.webp',
  topic: { en: 'Food', es: 'Comida' },
  title: { en: 'Italian cooking class in Cabarete: pasta with Elsa', es: 'Clase de cocina italiana en Cabarete: pasta con Elsa' },
  description: {
    en: 'Make fresh pasta from scratch at Casa Padura, in Cabarete, with Elsa, from Puglia. What the class includes, how long it takes, the price and how to book.',
    es: 'Haz pasta fresca desde cero en Casa Padura, en Cabarete, con Elsa, que es de Puglia. Qué incluye la clase, cuánto dura, el precio y cómo reservar.',
  },
  h1: { en: 'Make pasta with Elsa at Casa Padura', es: 'Haz pasta con Elsa en Casa Padura' },
  answer: {
    en: 'Casa Padura, a Mediterranean-style house in Cabarete, gives Italian cooking classes. You make fresh pasta from scratch with Elsa, who comes from Puglia, and then everyone sits down to eat together. It takes about two hours and costs RD$2,500 per person, with the ingredients, the meal, a glass of wine and dessert. There are no fixed dates: Elsa announces each class on Instagram.',
    es: 'Casa Padura, una casa de estilo mediterráneo en Cabarete, da clases de cocina italiana. Haces pasta fresca desde cero con Elsa, que es de Puglia, y después todos se sientan a comer juntos. Dura unas dos horas y cuesta RD$2,500 por persona, con los ingredientes, la comida, una copa de vino y el postre. No hay fechas fijas: Elsa anuncia cada clase en Instagram.',
  },
  sections: [
    {
      id: 'who-teaches',
      heading: { en: 'Who you cook with', es: 'Con quién cocinas' },
      body: [
        { p: {
          en: 'Elsa is Italian, from Puglia, and has lived in Cabarete for more than 20 years. She and her sister built Casa Padura near one of the best-known kitesurfing spots in the world, and there they welcome people who want to cook.',
          es: 'Elsa es italiana, de Puglia, y lleva más de 20 años viviendo en Cabarete. Ella y su hermana construyeron Casa Padura cerca de uno de los sitios de kitesurf más conocidos del mundo, y allí reciben a quien quiera cocinar.',
        } },
        { p: {
          en: 'She teaches with her helpers. At one of the December classes her mother was there too, showing everyone how it is done.',
          es: 'Da la clase con sus ayudantes. En una de las de diciembre también estaba su madre, enseñando a todos cómo se hace.',
        } },
      ],
    },
    {
      id: 'the-class',
      heading: { en: 'How the class goes', es: 'Cómo es la clase' },
      body: [
        { photo: 'assets/img/activities/italian-cooking.webp' },
        { steps: [
          { en: '**The table is ready when you arrive.** Everyone has a place with a board, an apron, the ingredients and the tools.', es: '**La mesa está lista cuando llegas.** Cada persona tiene su puesto, con tabla, delantal, ingredientes y utensilios.' },
          { en: '**You make the pasta by hand.** They explain and show each step, from the flour to the finished shape. What you make changes: ravioli at a class in November, fettuccine and farfalle at one in December. There are pizza classes too.', es: '**Haces la pasta a mano.** Te explican y te muestran cada paso, desde la harina hasta la forma final. Lo que se prepara cambia: ravioles en una clase de noviembre, fettuccine y farfalle en una de diciembre. También hay clases de pizza.' },
          { en: '**Everyone eats together,** with a glass of wine and dessert. In December it was pasta with ragù and then warm panettone with ice cream.', es: '**Todos comen juntos,** con una copa de vino y postre. En diciembre hubo pasta al ragú y después panetone caliente con helado.' },
          { en: '**You may take some home.** At both classes people left with some of the pasta they had made.', es: '**Quizás te lleves un poco a casa.** En las dos clases la gente se fue con parte de la pasta que había hecho.' },
        ] },
        { p: {
          en: 'There is music while you work, and in November they ended up dancing. You can come with friends, as a couple or on your own, and meet the rest of the table. It is also a good plan for [a rainy day](post:rainy-days).',
          es: 'Se trabaja con música, y en noviembre acabaron bailando. Puedes ir con amigos, en pareja o por tu cuenta y conocer al resto de la mesa. También es un buen plan para [un día de lluvia](post:rainy-days).',
        } },
      ],
    },
    {
      id: 'the-house',
      heading: { en: 'The house', es: 'La casa' },
      body: [
        { p: {
          en: 'The kitchen and the long tables open onto the garden and the pool, under a high ceiling, with ivy climbing the walls. The house also has three bedrooms, which are rented on Airbnb.',
          es: 'La cocina y las mesas largas dan al jardín y a la piscina, bajo un techo alto y con enredaderas que suben por las paredes. La casa tiene además tres habitaciones, que se alquilan en Airbnb.',
        } },
        { photo: 'assets/img/blog/italian-cooking-kitchen.webp' },
        { photo: 'assets/img/blog/italian-cooking-pool.webp', tall: true },
        { p: {
          en: 'The video shows the same kitchen at Christmas, with the table served: focaccia, eggs, salads and sauces.',
          es: 'El video muestra la misma cocina en Navidad, con la mesa servida: focaccia, huevos, ensaladas y salsas.',
        } },
        { video: 'assets/video/casa-padura-table.mp4', poster: 'assets/img/blog/italian-cooking-table.webp' },
      ],
    },
    {
      id: 'price-and-dates',
      heading: { en: 'Price, group and dates', es: 'Precio, grupo y fechas' },
      body: [
        { list: [
          { en: '**Price:** RD$2,500 per person.', es: '**Precio:** RD$2,500 por persona.' },
          { en: '**Included:** the ingredients, the class, the meal, a glass of wine and dessert.', es: '**Incluye:** los ingredientes, la clase, la comida, una copa de vino y el postre.' },
          { en: '**Length:** about two hours.', es: '**Duración:** unas dos horas.' },
          { en: '**Group:** 12 to 30 people.', es: '**Grupo:** de 12 a 30 personas.' },
          { en: '**Place:** Casa Padura, in Cabarete. Elsa also teaches at Playa Encuentro, so check where yours is.', es: '**Lugar:** Casa Padura, en Cabarete. Elsa también da clases en Playa Encuentro, así que confirma dónde es la tuya.' },
          { en: '**Dates:** there are no fixed ones, because they depend on when the house is free.', es: '**Fechas:** no hay fijas, porque dependen de cuándo está libre la casa.' },
        ] },
        { p: {
          en: 'To book, write to [Elsa on WhatsApp](https://wa.me/18099134772). She announces the next classes on [Casa Padura’s Instagram](https://www.instagram.com/casapaduracabarete/).',
          es: 'Para reservar, escribe a [Elsa por WhatsApp](https://wa.me/18099134772). Las próximas clases las anuncia en el [Instagram de Casa Padura](https://www.instagram.com/casapaduracabarete/).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'italian-cooking-price',
      question: { en: 'How much does the Italian cooking class in Cabarete cost?', es: '¿Cuánto cuesta la clase de cocina italiana en Cabarete?' },
      answer: {
        en: 'RD$2,500 per person at Casa Padura. It includes the ingredients, the class, the meal, a glass of wine and dessert.',
        es: 'RD$2,500 por persona en Casa Padura. Incluye los ingredientes, la clase, la comida, una copa de vino y el postre.',
      },
    },
    {
      id: 'italian-cooking-alone',
      question: { en: 'Can you go to the class alone, or without knowing how to cook?', es: '¿Se puede ir solo, o sin saber cocinar?' },
      answer: {
        en: 'Yes to both. Each class brings together 12 to 30 people, so you share the table with others, and they show you every step of the pasta.',
        es: 'Sí a las dos cosas. Cada clase reúne de 12 a 30 personas, así que compartes la mesa con otros, y te muestran cada paso de la pasta.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'eat', key: 'link.eat' }],
  sources: [SRC.casaPadura, SRC.casaPaduraDecember, SRC.casaPaduraNovember, { by: 'user', checked: '2026-12-29' }],
};
