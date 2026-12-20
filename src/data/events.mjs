/**
 * events.mjs — What happens in Cabarete every week and every year.
 * An event gets `dates` only when a current source publishes them.
 */

export const EVENTS = [
  {
    id: 'weekly-dance',
    page: 'dance',
    name: { en: 'Dance nights', es: 'Noches de baile' },
    when: { en: 'Every week, Tuesday to Friday', es: 'Cada semana, de martes a viernes' },
    body: {
      en: 'Ojo Club on Tuesday, Novus Beach on Wednesday and Thursday, and Ultra Infinity Hotel on Friday.',
      es: 'Ojo Club el martes, Novus Beach el miércoles y el jueves, y Ultra Infinity Hotel el viernes.',
    },
    sources: [{ by: 'user', checked: '2026-12-20' }],
  },
  {
    id: 'master-of-the-ocean',
    link: 'https://www.masteroftheocean.org/',
    name: { en: 'Master of the Ocean', es: 'Master of the Ocean' },
    when: {
      en: 'Held in September in 2025 and 2026 · 2027 dates to be announced',
      es: 'Se celebró en septiembre en 2025 y 2026 · fechas de 2027 por anunciar',
    },
    body: {
      en: 'A water-sports festival in Cabarete that crowns the best all-around ocean athlete, in surfing, windsurfing, kitesurfing, stand-up paddle and wing foil, with live music and beach parties around it.',
      es: 'Un festival de deportes acuáticos en Cabarete que corona al deportista de mar más completo, en surf, windsurf, kitesurf, paddle surf y wing foil, con música en vivo y fiestas en la playa alrededor.',
    },
    sources: [
      { url: 'https://dr1.com/news/2025/08/19/master-of-the-ocean-2025-coming-in-september-in-cabarete/', checked: '2026-12-20' },
      { url: 'https://iic-spanish.com/en/master-of-the-ocean-2026/', checked: '2026-12-20' },
      { url: 'https://www.masteroftheocean.org/post/the-wind-ignites-cabarete-with-a-spectacular-and-decisive-day-at-master-of-the-ocean-2026', checked: '2026-12-20' },
    ],
  },
];
