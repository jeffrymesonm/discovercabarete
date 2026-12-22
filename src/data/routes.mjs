/**
 * routes.mjs — The public transport on the coast road, for the route planner of /getting-around/: the
 * stops, and the lines that run between them with their fares.
 *
 * Fares come from the drivers' printed sheets, one entry per row, in Dominican pesos per person. Each
 * line says from when its sheet is (`dated`, `priced`), because they are years old: the planner prints
 * it with the amount. When a new sheet comes, change the line's `fares`, `minimum`, `days`, the texts
 * that speak of its date and the date of its sources.
 *
 * A row of a sheet often covers a stretch ("La Ciénaga hasta Jardín Deportivo"). Its `to` has every
 * stop of the planner inside that stretch, by its place on the road in OpenStreetMap, and `also` the
 * smaller places the sheet names, which are only in the full list; `ride` is the row already written,
 * for the ones that fit neither. A ride the sheet does not cover has no entry: the planner says so
 * instead of working one out.
 */

const USER = { by: 'user', checked: '2026-12-22' };
/** The road, with the places the sheets name. */
const OSM = { url: 'https://www.openstreetmap.org/#map=12/19.7300/-70.5000', checked: '2026-12-22' };
const OSM_RIO_STOP = { url: 'https://www.openstreetmap.org/node/2379323775', checked: '2026-12-22' };

/** A place with the same name in both languages. */
const same = (name) => ({ en: name, es: name });

/** Every stop the planner offers, along the road from west to east. */
export const STOPS = [
  { id: 'puerto-plata', name: same('Puerto Plata') },
  { id: 'playa-dorada', name: same('Playa Dorada') },
  { id: 'cupey', name: same('Cupey') },
  { id: 'gran-parada', name: same('Gran Parada') },
  { id: 'los-ciruelos', name: same('Los Ciruelos') },
  { id: 'montellano', name: same('Montellano') },
  { id: 'cangrejo', name: same('Cangrejo') },
  { id: 'el-saman', name: same('El Samán') },
  { id: 'airport', name: { en: 'Puerto Plata airport', es: 'Aeropuerto de Puerto Plata' } },
  { id: 'la-union', name: same('La Unión') },
  { id: 'sosua', name: same('Sosúa') },
  { id: 'perla-marina', name: same('Perla Marina') },
  { id: 'la-cienaga', name: same('La Ciénaga') },
  { id: 'cabarete', name: same('Cabarete') },
  { id: 'islabon', name: same('Islabón') },
  { id: 'sabaneta', name: same('Sabaneta de Yásica') },
  { id: 'gaspar-hernandez', name: same('Gaspar Hernández') },
  { id: 'la-ermita', name: same('La Ermita') },
  { id: 'las-yaguas', name: same('Las Yaguas') },
  { id: 'rio-san-juan', name: same('Río San Juan') },
];

/** The ride the planner opens with. */
export const FIRST = { from: 'cabarete', to: 'sosua' };

/** The stops from one to another, both included. */
function stretch(from, to) {
  const ids = STOPS.map((s) => s.id);
  return ids.slice(ids.indexOf(from), ids.indexOf(to) + 1);
}

/** The minibuses of the whole coast road. Their sheet also has a fare for students in uniform (25). */
const GUAGUA = {
  id: 'guagua',
  name: { en: 'Guagua (minibus)', es: 'Guagua' },
  stops: stretch('puerto-plata', 'rio-san-juan'),
  board: {
    'puerto-plata': {
      text: {
        en: 'At the Río San Juan stop (“Parada Río San Juan”), on Avenida Kunhardt, next to the Ricardo Limardo hospital.',
        es: 'En la Parada Río San Juan, en la avenida Kunhardt, junto al hospital Ricardo Limardo.',
      },
      map: OSM_RIO_STOP.url,
    },
    airport: {
      text: {
        en: 'On the main road outside the airport, on the side of the traffic going toward {end}, not at the terminal door. Wave one down as it goes by.',
        es: 'En la carretera principal, fuera del aeropuerto, en el lado que va hacia {end}, no en la puerta de la terminal. Hazle señas cuando pase.',
      },
    },
    'rio-san-juan': {
      text: { en: 'At the guagua stop in Río San Juan.', es: 'En la parada de guaguas de Río San Juan.' },
    },
  },
  drop: {
    airport: {
      en: 'On the main road outside the airport, not at the terminal door.',
      es: 'En la carretera principal, fuera del aeropuerto, no en la puerta de la terminal.',
    },
  },
  about: {
    en: 'About 20 people ride in each one. They only have a stop in Puerto Plata and in Río San Juan; anywhere else, wave one down as it goes by.',
    es: 'En cada una van unas 20 personas. Solo tienen parada en Puerto Plata y en Río San Juan; en el resto del camino las paras con la mano cuando pasan.',
  },
  days: { since: '2020-06-03' },
  /** Printed next to the amount, because the sheet is old. */
  priced: { en: 'per person, in June 2020', es: 'por persona, en junio de 2020' },
  dated: {
    en: 'The drivers’ list we have is from {since}, so the ride may cost more today. Ask before you get in.',
    es: 'La lista de los choferes que tenemos es del {since}, así que hoy puede costar más. Pregunta antes de subir.',
  },
  minimum: { day: 30 },
  fares: [
    { from: 'puerto-plata', to: ['rio-san-juan'], day: 200 },
    { from: 'puerto-plata', to: ['montellano'], also: ['Entrada La Brisa'], day: 30 },
    { from: 'puerto-plata', to: ['cangrejo'], day: 40 },
    { from: 'puerto-plata', to: ['el-saman', 'airport', 'la-union'], day: 50 },
    { from: 'puerto-plata', to: ['sosua'], day: 60 },
    { from: 'puerto-plata', to: ['perla-marina'], also: ['Choco', 'Casa de Piedra', 'Sol de Plata'], day: 70 },
    { from: 'puerto-plata', to: ['la-cienaga', 'cabarete'], also: ['Jardín Deportivo'], day: 80 },
    { from: 'puerto-plata', to: ['islabon', 'sabaneta'], also: ['Polanco'], day: 100 },
    { from: 'puerto-plata', to: ['gaspar-hernandez'], also: ['Caño Dulce'], day: 125 },
    { from: 'sosua', to: ['cupey', 'gran-parada'], day: 40 },
    { from: 'montellano', to: ['sosua'], day: 30 },
    { from: 'montellano', to: ['perla-marina'], also: ['Choco', 'Casa de Piedra', 'Sol de Plata'], day: 60 },
    { from: 'montellano', to: ['cabarete'], also: ['Entrada La Loma', 'Camino del Sol'], day: 70 },
    { from: 'montellano', to: ['islabon', 'sabaneta'], also: ['Polanco'], day: 80 },
    { from: 'gaspar-hernandez', to: ['cangrejo'], day: 100 },
    { from: 'montellano', to: ['gaspar-hernandez'], also: ['Caño Dulce'], day: 100 },
    { from: 'montellano', to: ['la-ermita', 'las-yaguas'], day: 120 },
    { from: 'montellano', to: ['rio-san-juan'], also: ['La Cantera'], day: 150 },
    { from: 'la-union', to: ['sosua'], day: 30 },
    { from: 'la-union', also: ['Choco', 'Casa de Piedra'], day: 50 },
    { from: 'la-union', to: ['la-cienaga'], day: 60 },
    { from: 'la-union', to: ['cabarete'], also: ['Camino del Sol'], day: 70 },
    { from: 'la-union', to: ['gaspar-hernandez'], day: 80 },
    { from: 'la-union', to: ['la-ermita'], day: 90 },
    { from: 'la-union', to: ['las-yaguas'], day: 100 },
    { from: 'la-union', to: ['rio-san-juan'], also: ['La Cantera'], day: 130 },
    { from: 'sosua', to: ['cabarete'], day: 30 },
    { from: 'sosua', to: ['islabon', 'sabaneta'], also: ['Polanco'], day: 50 },
    { from: 'sosua', to: ['la-ermita', 'las-yaguas'], day: 80 },
    { from: 'sosua', to: ['rio-san-juan'], day: 125 },
    { from: 'gaspar-hernandez', to: ['sabaneta'], day: 30 },
    { from: 'gaspar-hernandez', to: ['cabarete'], day: 40 },
    { from: 'gaspar-hernandez', to: ['la-cienaga'], day: 50 },
    { from: 'gaspar-hernandez', to: ['sosua'], day: 60 },
    { from: 'cabarete', to: ['la-ermita'], day: 70 },
    { from: 'cabarete', to: ['las-yaguas'], day: 80 },
    { from: 'cabarete', to: ['rio-san-juan'], also: ['La Cantera'], day: 100 },
    { from: 'sabaneta', to: ['las-yaguas'], day: 50 },
    { from: 'sabaneta', to: ['rio-san-juan'], day: 80 },
    { from: 'gaspar-hernandez', to: ['las-yaguas'], day: 40 },
    { from: 'gaspar-hernandez', to: ['rio-san-juan'], day: 50 },
  ],
  sources: [USER, OSM, OSM_RIO_STOP],
};

/**
 * The shared cars between Sosúa and Río San Juan. Their sheet says "a partir del martes 7 de noviembre"
 * and no year (that day was a Tuesday in 2017 and in 2023), so the line has no `days`.
 */
const CARRITO = {
  id: 'carrito',
  name: { en: 'Carrito (shared car)', es: 'Carrito' },
  stops: stretch('sosua', 'rio-san-juan'),
  board: {},
  about: {
    en: 'Shared cars that run along the main road between Sosúa, Gaspar Hernández and Río San Juan. Each one takes 6 passengers: 4 in the back and 2 in the front. For a comfortable ride, pay for both front seats and have them to yourself.',
    es: 'Carros compartidos que van por la carretera entre Sosúa, Gaspar Hernández y Río San Juan. En cada uno van 6 pasajeros: 4 atrás y 2 delante. Si quieres ir cómodo, paga los dos puestos de delante y vas solo en ese asiento.',
  },
  frontSeats: 2,
  priced: { en: 'per person, from a list with no year', es: 'por persona, según una lista sin año' },
  dated: {
    en: 'The drivers’ list we have is “from Tuesday, November 7”, without the year, so the ride may cost more today. Ask before you get in.',
    es: 'La lista de los choferes que tenemos es “a partir del martes 7 de noviembre”, sin el año, así que hoy puede costar más. Pregunta antes de subir.',
  },
  /** "Callejón" is Callejón de la Loma, at the traffic light in the center of Cabarete. */
  fares: [
    { from: 'gaspar-hernandez', to: ['la-ermita', 'las-yaguas'], day: 30 },
    { from: 'gaspar-hernandez', also: ['Bahía Príncipe'], day: 45 },
    { from: 'gaspar-hernandez', to: ['rio-san-juan'], also: ['La Cantera'], day: 50 },
    { from: 'rio-san-juan', to: ['las-yaguas'], also: ['La Cantera'], day: 30 },
    { from: 'rio-san-juan', to: ['la-ermita'], ride: 'Río San Juan – Río Piedra, Gaspar Hernández', day: 50 },
    { from: 'gaspar-hernandez', to: ['sabaneta'], day: 25 },
    { from: 'gaspar-hernandez', also: ['Inoa', 'Reyes'], day: 30 },
    { from: 'gaspar-hernandez', to: ['islabon'], day: 35 },
    { from: 'gaspar-hernandez', also: ['Camino del Sol'], day: 40 },
    { from: 'gaspar-hernandez', to: ['cabarete'], also: ['Callejón de la Loma'], day: 45 },
    { from: 'gaspar-hernandez', also: ['Vivero Mano Negra'], day: 50 },
    { from: 'gaspar-hernandez', also: ['Bombita (Sosúa)'], day: 60 },
    { ride: 'Play de Caño Dulce, Polanco – Callejón de la Loma', day: 30 },
    { ride: 'Play de Caño Dulce, Polanco – La Ciénaga', day: 35 },
    { from: 'sosua', to: ['perla-marina', 'la-cienaga'], day: 25 },
    { from: 'sosua', to: ['cabarete'], also: ['Hotel Viva', 'Callejón de la Loma'], day: 30 },
    { from: 'sosua', also: ['Costaliza'], day: 35 },
    { from: 'sosua', also: ['Jardín de Cabarete'], day: 40 },
    { from: 'sosua', to: ['islabon'], day: 45 },
    { from: 'sosua', to: ['sabaneta'], also: ['Trujillo'], day: 50 },
    { from: 'sosua', also: ['Polanco', 'Play de Caño Dulce'], day: 55 },
    { from: 'sosua', to: ['gaspar-hernandez'], also: ['Caño Dulce'], day: 60 },
    { from: 'sabaneta', to: ['cabarete'], also: ['Callejón de la Loma'], day: 25 },
    { from: 'sabaneta', to: ['la-cienaga'], also: ['Hotel Viva'], day: 30 },
    { from: 'sabaneta', also: ['Costa Azul', 'Coconut Palms'], day: 40 },
    { from: 'sabaneta', also: ['Bombita (Sosúa)'], day: 45 },
    { from: 'rio-san-juan', to: ['sosua'], day: 110 },
  ],
  sources: [USER, OSM],
};

/** The lines, in the order the planner shows them. */
export const LINES = [GUAGUA, CARRITO];
