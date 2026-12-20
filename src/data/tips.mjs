/**
 * tips.mjs — General practical tips, each with its source, and the "Useful websites" block that
 * stays empty (and hidden) until the user sends the pages to recommend.
 */

const MILEHACKER = { url: 'https://www.milehacker.com/travel/dominican-republic/north-coast/cabarete/getting-around-cabarete-public-transport-taxis-car/', checked: '2026-12-20' };
const HOSTELWORLD = { url: 'https://www.hostelworld.com/blog/?p=1306807', checked: '2026-12-20' };

export const TIPS = [
  {
    id: 'cash',
    title: { en: 'Carry pesos in small bills', es: 'Lleva pesos en billetes pequeños' },
    body: {
      en: 'Cards work in most bars and schools, but guaguas, motoconchos and small local eateries take cash.',
      es: 'Las tarjetas sirven en la mayoría de bares y escuelas, pero las guaguas, los motoconchos y las comideras locales cobran en efectivo.',
    },
    sources: [HOSTELWORLD, MILEHACKER],
  },
  {
    id: 'water',
    title: { en: 'Drink bottled water', es: 'Toma agua embotellada' },
    body: {
      en: 'Don’t drink the tap water. Bottled water and refill jugs are cheap and easy to find.',
      es: 'No tomes agua del grifo. El agua embotellada y los botellones son baratos y fáciles de encontrar.',
    },
    sources: [HOSTELWORLD, MILEHACKER],
  },
  {
    id: 'sun',
    title: { en: 'Sunscreen and repellent', es: 'Protector solar y repelente' },
    body: {
      en: 'Use high-SPF sunscreen and insect repellent every day.',
      es: 'Usa protector solar de factor alto y repelente de insectos todos los días.',
    },
    sources: [MILEHACKER],
  },
  {
    id: 'night',
    title: { en: 'Getting back at night', es: 'Volver de noche' },
    body: {
      en: 'The beach is unlit at night. Walk back along the main road and in a group, or take a registered taxi.',
      es: 'La playa no tiene luz de noche. Vuelve por la carretera principal y en grupo, o toma un taxi registrado.',
    },
    sources: [HOSTELWORLD, MILEHACKER],
  },
  {
    id: 'belongings',
    title: { en: 'Keep an eye on your things', es: 'Cuida tus cosas' },
    body: {
      en: 'Don’t leave your belongings alone on the sand.',
      es: 'No dejes tus cosas solas en la arena.',
    },
    sources: [HOSTELWORLD],
  },
  {
    id: 'season',
    title: { en: 'When to come', es: 'Cuándo venir' },
    body: {
      en: 'December to April is the driest and busiest time. Hurricane season runs from June to November.',
      es: 'De diciembre a abril es la época más seca y con más gente. La temporada de huracanes va de junio a noviembre.',
    },
    sources: [HOSTELWORLD, { url: 'https://www.godominicanrepublic.com/destinations/puerto-plata', checked: '2026-12-20' }],
  },
];

/** Pages the user will recommend. Empty: the block stays hidden. */
export const USEFUL_SITES = [];
