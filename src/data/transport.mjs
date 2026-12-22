/**
 * transport.mjs — How to get around Cabarete and beyond, in the groups the user gave (2026-12-20):
 * public transport (carritos, guaguas, motoconchos), private taxi, and between provinces (Caribe
 * Tours, Metro, transport to Samaná twice a day). The user will send a description of each later;
 * until then each one says only what the user said and what the cited pages say.
 * `price` stays null until the user sends the fares; the page shows no price meanwhile. The fares of
 * the guaguas and the carritos are in routes.mjs, and the buses from Sosúa in buses.mjs.
 */

const USER = { by: 'user', checked: '2026-12-20' };
const MILEHACKER = { url: 'https://www.milehacker.com/travel/dominican-republic/north-coast/cabarete/getting-around-cabarete-public-transport-taxis-car/', checked: '2026-12-20' };
const HOSTELWORLD = { url: 'https://www.hostelworld.com/blog/?p=1306807', checked: '2026-12-20' };
const DOMINICAN_ABROAD = { url: 'https://www.dominicanabroad.com/things-to-do-in-cabarete-travel/', checked: '2026-12-20' };

/** Groups, in page order. */
export const TRANSPORT_GROUPS = ['public', 'private', 'intercity'];

/** The line above the options: Cabarete itself is walkable. */
export const TRANSPORT_NOTE = {
  id: 'walkable',
  body: {
    en: 'Cabarete is a walkable town. For longer rides, these are the options.',
    es: 'Cabarete se recorre a pie. Para trayectos más largos, estas son las opciones.',
  },
  sources: [DOMINICAN_ABROAD],
};

export const TRANSPORT = [
  {
    id: 'carrito',
    group: 'public',
    name: { en: 'Carritos (shared cars)', es: 'Carritos (carros públicos)' },
    body: {
      en: 'Shared cars, part of the local public transport. Guaguas work the same way but are more spacious.',
      es: 'Carros compartidos, parte del transporte público local. Las guaguas funcionan igual, pero son más amplias.',
    },
    price: null,
    sources: [USER, DOMINICAN_ABROAD],
  },
  {
    id: 'guagua',
    group: 'public',
    name: { en: 'Guaguas (minibuses)', es: 'Guaguas (minibuses)' },
    body: {
      en: 'Shared minivans that run along the coast road, picking people up and dropping them off along the highway from early morning until late evening. Pay the driver or the fare collector in cash, with small bills. Sosúa is about 20 minutes away.',
      es: 'Minibuses compartidos que recorren la carretera de la costa y recogen y dejan gente a lo largo de ella desde temprano en la mañana hasta entrada la noche. Se paga en efectivo al chofer o al cobrador, con billetes pequeños. Sosúa queda a unos 20 minutos.',
    },
    price: null,
    sources: [USER, MILEHACKER, HOSTELWORLD],
  },
  {
    id: 'motoconcho',
    group: 'public',
    name: { en: 'Motoconchos (motorbike taxis)', es: 'Motoconchos (motos taxi)' },
    body: {
      en: 'Motorbike taxis are everywhere and are the quick option for short rides. Agree on the fare first: it goes up with the distance and at night. They rarely come with helmets.',
      es: 'Las motos taxi están por todas partes y son la opción rápida para trayectos cortos. Acuerda el precio antes: sube con la distancia y de noche. Casi nunca llevan casco.',
    },
    price: null,
    sources: [USER, MILEHACKER, HOSTELWORLD, DOMINICAN_ABROAD],
  },
  {
    id: 'taxi',
    group: 'private',
    name: { en: 'Private taxi', es: 'Taxi privado' },
    body: {
      en: 'Usually white cars with a TAXI sign, found near hotels and popular restaurants. Meters are rarely used, so agree on the fare before you get in, and pay in cash, in pesos or dollars. At night, take a registered taxi.',
      es: 'Suelen ser carros blancos con un letrero de TAXI y se encuentran cerca de hoteles y restaurantes concurridos. Casi nunca usan taxímetro, así que acuerda el precio antes de subir y paga en efectivo, en pesos o en dólares. De noche, toma un taxi registrado.',
    },
    price: null,
    sources: [USER, MILEHACKER, HOSTELWORLD],
  },
  {
    id: 'caribe-tours',
    group: 'intercity',
    name: { en: 'Caribe Tours', es: 'Caribe Tours' },
    body: {
      en: 'Buses between provinces, to travel to other parts of the country.',
      es: 'Autobuses entre provincias, para viajar a otras partes del país.',
    },
    price: null,
    sources: [USER],
  },
  {
    id: 'metro',
    group: 'intercity',
    name: { en: 'Metro', es: 'Metro' },
    body: {
      en: 'Buses between provinces, like Caribe Tours.',
      es: 'Autobuses entre provincias, como Caribe Tours.',
    },
    price: null,
    sources: [USER],
  },
  {
    id: 'samana',
    group: 'intercity',
    name: { en: 'To Samaná', es: 'A Samaná' },
    body: {
      en: 'There is transport to Samaná twice a day.',
      es: 'Hay transporte a Samaná dos veces al día.',
    },
    price: null,
    sources: [USER],
  },
];
