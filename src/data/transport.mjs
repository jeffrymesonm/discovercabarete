/**
 * transport.mjs — How to get around Cabarete, in general terms.
 * `price` stays null until the user sends the fares; the page shows no price meanwhile.
 */

const MILEHACKER = { url: 'https://www.milehacker.com/travel/dominican-republic/north-coast/cabarete/getting-around-cabarete-public-transport-taxis-car/', checked: '2026-12-20' };
const HOSTELWORLD = { url: 'https://www.hostelworld.com/blog/?p=1306807', checked: '2026-12-20' };
const DOMINICAN_ABROAD = { url: 'https://www.dominicanabroad.com/things-to-do-in-cabarete-travel/', checked: '2026-12-20' };

export const TRANSPORT = [
  {
    id: 'taxi',
    name: { en: 'Taxi', es: 'Taxi' },
    body: {
      en: 'Usually white cars with a TAXI sign, found near hotels and popular restaurants. Meters are rarely used, so agree on the fare before you get in, and pay in cash, in pesos or dollars. At night, take a registered taxi.',
      es: 'Suelen ser carros blancos con un letrero de TAXI y se encuentran cerca de hoteles y restaurantes concurridos. Casi nunca usan taxímetro, así que acuerda el precio antes de subir y paga en efectivo, en pesos o en dólares. De noche, toma un taxi registrado.',
    },
    price: null,
    sources: [MILEHACKER, HOSTELWORLD],
  },
  {
    id: 'motoconcho',
    name: { en: 'Motoconcho', es: 'Motoconcho' },
    body: {
      en: 'Motorbike taxis are everywhere and are the quick option for short rides. Agree on the fare first: it goes up with the distance and at night. They rarely come with helmets.',
      es: 'Las motos taxi están por todas partes y son la opción rápida para trayectos cortos. Acuerda el precio antes: sube con la distancia y de noche. Casi nunca llevan casco.',
    },
    price: null,
    sources: [MILEHACKER, HOSTELWORLD, DOMINICAN_ABROAD],
  },
  {
    id: 'guagua',
    name: { en: 'Guagua', es: 'Guagua' },
    body: {
      en: 'Shared minivans that run along the coast road, picking people up and dropping them off along the highway from early morning until late evening. Pay the driver or the fare collector in cash, with small bills. Sosúa is about 20 minutes away.',
      es: 'Minibuses compartidos que recorren la carretera de la costa y recogen y dejan gente a lo largo de ella desde temprano en la mañana hasta entrada la noche. Se paga en efectivo al chofer o al cobrador, con billetes pequeños. Sosúa queda a unos 20 minutos.',
    },
    price: null,
    sources: [MILEHACKER, HOSTELWORLD],
  },
];
