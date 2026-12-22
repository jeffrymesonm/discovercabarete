/** history.mjs — The history of Cabarete: the Kingsley colony, the English-speaking village, the wind. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'history',
  slug: { en: 'history-of-cabarete', es: 'historia-de-cabarete' },
  published: '2026-12-22',
  photo: 'assets/img/blog/cabarete-history.webp',
  topic: { en: 'History', es: 'Historia' },
  title: { en: 'History of Cabarete: from Florida to the wind', es: 'Historia de Cabarete: de la Florida al viento' },
  description: {
    en: 'Cabarete was founded in the 1830s by a Florida slave trader, his African wife and 53 people who had been enslaved. How it became a town of wind and waves.',
    es: 'Cabarete lo fundaron en los años 1830 un traficante de esclavos de la Florida, su esposa africana y 53 personas que habían sido esclavizadas. Su historia.',
  },
  h1: { en: 'The history of Cabarete', es: 'La historia de Cabarete' },
  answer: {
    en: 'Cabarete grew out of a colony started in the 1830s, when this land was part of Haiti. Zephaniah Kingsley, a planter and slave trader from Florida, moved part of his mixed-race family here with 53 people he had enslaved, who came under work contracts. For decades the village spoke English. It stayed small until windsurfers arrived in the 1980s.',
    es: 'Cabarete nació de una colonia fundada en los años 1830, cuando esta tierra era parte de Haití. Zephaniah Kingsley, hacendado y traficante de esclavos de la Florida, trajo a parte de su familia mestiza y a 53 personas que había esclavizado, que llegaron con contratos de trabajo. Durante décadas en el pueblo se habló inglés. Siguió siendo pequeño hasta que llegó el windsurf en los años 80.',
  },
  sections: [
    {
      id: 'kingsley',
      heading: { en: 'Zephaniah Kingsley and Anna Jai', es: 'Zephaniah Kingsley y Anna Jai' },
      body: [
        { p: {
          en: 'Zephaniah Kingsley was born in Bristol, England, in 1765 and became rich in Florida with cotton, sugar, citrus and the trade in enslaved Africans. In 1806 he bought a girl of about thirteen in Havana: Anna Madgigine Jai, a Wolof from Senegal. He freed her in 1811, recognized her as his wife, and she came to own land herself.',
          es: 'Zephaniah Kingsley nació en Bristol, Inglaterra, en 1765 y se hizo rico en la Florida con el algodón, el azúcar, los cítricos y el tráfico de africanos esclavizados. En 1806 compró en La Habana a una niña de unos trece años: Anna Madgigine Jai, wolof de Senegal. La liberó en 1811, la reconoció como su esposa, y ella llegó a tener tierras propias.',
        } },
        { p: {
          en: 'When Florida passed from Spain to the United States, new laws took away the rights that free Black people had there. Kingsley looked for a country where his wife and children would be citizens and could inherit. He chose Haiti, which then governed the whole island and had abolished slavery.',
          es: 'Cuando la Florida pasó de España a Estados Unidos, las nuevas leyes quitaron derechos a las personas negras libres. Kingsley buscó un país donde su esposa y sus hijos fueran ciudadanos y pudieran heredar. Eligió Haití, que entonces gobernaba toda la isla y había abolido la esclavitud.',
        } },
      ],
    },
    {
      id: 'the-colony',
      heading: { en: 'The colony', es: 'La colonia' },
      body: [
        { p: {
          en: 'The estate had belonged to the Coca family, and on his map Kingsley wrote it as “Mayorasgo de Koka”: 35,000 acres (about 140 km²) that he rented in 1837 and bought in 1838. White people could not own land in Haiti, so it was put in the name of his son George.',
          es: 'La finca había sido de la familia Coca, y en su mapa Kingsley la escribió “Mayorasgo de Koka”: unos 140 km² que alquiló en 1837 y compró en 1838. En Haití los blancos no podían ser dueños de tierras, así que quedó a nombre de su hijo George.',
        } },
        { p: {
          en: 'The 53 people he brought from his plantations were free on paper. In practice, each signed a contract of up to nine years, worked for the estate from Monday to Friday and needed permission to leave. Every family had a plot of its own, of some six and a half acres. Many did not wait for the contract to end and left for Puerto Plata, Samaná or the countryside.',
          es: 'Las 53 personas que trajo de sus plantaciones eran libres en el papel. En la práctica, cada una firmó un contrato de hasta nueve años, trabajaba para la finca de lunes a viernes y necesitaba permiso para salir. Cada familia tenía su propia parcela, de unas 42 tareas. Muchas no esperaron al final del contrato y se fueron a Puerto Plata, a Samaná o al campo.',
        } },
        { p: {
          en: 'The family’s house, built almost entirely of mahogany, stood inland, in what is now Batey Ginebra, in Sabaneta de Yásica. Cabarete was the port. The house burned down some time after 1976, when it was thought to be the oldest on the north coast.',
          es: 'La casa de la familia, hecha casi toda de caoba, estaba tierra adentro, en lo que hoy es Batey Ginebra, en Sabaneta de Yásica. Cabarete era el puerto. La casa se quemó en algún momento después de 1976, cuando se la consideraba la más antigua de la costa norte.',
        } },
      ],
    },
    {
      id: 'english-village',
      heading: { en: 'A village that spoke English', es: 'Un pueblo que hablaba inglés' },
      body: [
        { p: {
          en: 'Kingsley died in 1843. George was lost in a shipwreck in 1846, and Anna went back to Florida that year. Other children stayed, and so did many of the people who had come with them.',
          es: 'Kingsley murió en 1843. George desapareció en un naufragio en 1846, y Anna volvió ese año a la Florida. Otros hijos se quedaron, igual que muchas de las personas que habían venido con ellos.',
        } },
        { p: {
          en: 'In 1873 a Puerto Plata newspaper reported that Spanish was hardly ever spoken in Cabarete, Muñoz and Sabaneta de Yásica, that the children went to an English school and that the families were Methodists. Descendants of the Kingsleys and of those first settlers still live in the area.',
          es: 'En 1873, un periódico de Puerto Plata contaba que en Cabarete, Muñoz y Sabaneta de Yásica apenas se hablaba español, que los niños iban a una escuela inglesa y que las familias eran metodistas. En la zona todavía viven descendientes de los Kingsley y de aquellos primeros pobladores.',
        } },
      ],
    },
    {
      id: 'the-wind',
      heading: { en: 'Then came the wind', es: 'Y entonces llegó el viento' },
      body: [
        { p: {
          en: 'For more than a century people here lived from cattle and small farms. That changed in December 1984, when a Canadian windsurfer, Jean Laporte, saw what the bay could do and opened a school. The rest is in [how kitesurfing came to Cabarete](post:kitesurfing).',
          es: 'Durante más de un siglo, aquí se vivió del ganado y de los conucos. Eso cambió en diciembre de 1984, cuando un windsurfista canadiense, Jean Laporte, vio lo que daba la bahía y abrió una escuela. Lo que siguió está en [cómo llegó el kitesurf a Cabarete](post:kitesurfing).',
        } },
        { table: {
          caption: { en: 'Cabarete in dates', es: 'Cabarete en fechas' },
          head: [{ en: 'Year', es: 'Año' }, { en: 'What happened', es: 'Qué pasó' }],
          rows: [
            ['1835', { en: 'The date usually given for the founding of Cabarete', es: 'La fecha que se suele dar para la fundación de Cabarete' }],
            ['1838', { en: 'Kingsley buys the estate in the name of his son George', es: 'Kingsley compra la finca a nombre de su hijo George' }],
            ['1844', { en: 'The Dominican Republic becomes independent of Haiti', es: 'La República Dominicana se independiza de Haití' }],
            ['1846', { en: 'George Kingsley dies at sea and Anna returns to Florida', es: 'George Kingsley muere en el mar y Anna vuelve a la Florida' }],
            ['1873', { en: 'A newspaper describes an English-speaking village', es: 'Un periódico describe un pueblo que habla inglés' }],
            ['1984', { en: 'The first windsurfing school', es: 'La primera escuela de windsurf' }],
          ],
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'who-founded-cabarete',
      question: { en: 'Who founded Cabarete?', es: '¿Quién fundó Cabarete?' },
      answer: {
        en: 'Zephaniah Kingsley, a planter and slave trader from Florida, in the 1830s; 1835 is the year usually given. The first settlers were part of his family and 53 people he had enslaved, who came to work under contract.',
        es: 'Zephaniah Kingsley, hacendado y traficante de esclavos de la Florida, en los años 1830; se suele dar el año 1835. Los primeros pobladores fueron parte de su familia y 53 personas que había esclavizado, que vinieron a trabajar bajo contrato.',
      },
    },
    {
      id: 'was-cabarete-haiti',
      question: { en: 'Was Cabarete part of Haiti?', es: '¿Cabarete fue parte de Haití?' },
      answer: {
        en: 'Yes, like the rest of today’s Dominican Republic, from 1822 to 1844. That is why Kingsley came: Haiti had abolished slavery and his African wife and their children could be citizens.',
        es: 'Sí, como el resto de la actual República Dominicana, de 1822 a 1844. Por eso vino Kingsley: Haití había abolido la esclavitud, y su esposa africana y sus hijos podían ser ciudadanos.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'eat', key: 'link.eat' }],
  sources: [SRC.acento, SRC.wikipediaKoka, SRC.wikipediaKingsley, SRC.wikipediaCabarete, SRC.dr1],
};
