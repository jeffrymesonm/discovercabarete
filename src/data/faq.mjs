/**
 * faq.mjs — The questions visitors ask search engines and AI assistants about Cabarete, each
 * answered in a few sentences at the end of the page it belongs to (and in its FAQPage JSON-LD).
 *
 * No answer says anything new: each one is built from entries of the other data files, taking
 * their names, days and prices from them so they cannot drift, and carries their sources. A
 * question lives on one page only, so no two pages mark up the same question. The questions of the
 * blog posts are written with each post and join the list here, with the post's sources.
 */
import { formatDop, formatUsd, listPhrase, longDate, longMonth, lowerFirst } from '../format.mjs';
import { busSummary } from '../bus-summary.mjs';
import { ui } from '../i18n/ui.mjs';
import { CABARETE } from './place.mjs';
import { RANKING, RESTAURANTS } from './restaurants.mjs';
import { VENUES, NIGHTS, DAY_NAMES } from './dance.mjs';
import { ACTIVITIES } from './activities.mjs';
import { EXCURSIONS } from './excursions.mjs';
import { EVENTS } from './events.mjs';
import { TRANSPORT, TRANSPORT_NOTE } from './transport.mjs';
import { LINES } from './routes.mjs';
import { BUSES } from './buses.mjs';
import { SERVICES } from './services.mjs';
import { TIPS } from './tips.mjs';
import { POSTS, postPageId } from './blog/index.mjs';

const LANGS = ['en', 'es'];

/**
 * An entry of a data list, by id.
 * @param {object[]} list - Entries.
 * @param {string} id - Id.
 * @returns {object} The entry.
 * @throws {Error} When there is none, so a renamed entry breaks the build, not the answer.
 */
function find(list, id) {
  const entry = list.find((e) => e.id === id);
  if (!entry) throw new Error(`faq: no entry ${id}`);
  return entry;
}

/**
 * Both languages of a text written by a function of the language.
 * @param {(lang: string) => string} write - Writer.
 * @returns {{en: string, es: string}} Bilingual text.
 */
function both(write) {
  return Object.fromEntries(LANGS.map((lang) => [lang, write(lang)]));
}

/**
 * The sources of the entries an answer is built from, each once.
 * @param {...object} entries - Entries with sources (or with url and checked, like RANKING).
 * @returns {object[]} Sources.
 */
function sourcesOf(...entries) {
  const all = entries.flatMap((e) => e.sources || [{ url: e.url, checked: e.checked }]);
  const key = (s) => s.url || `${s.by}:${s.note || ''}`;
  return all.filter((s, i) => all.findIndex((o) => key(o) === key(s)) === i);
}

/** Cuisines English writes with a capital (nationalities and regions). */
const PROPER = /^(American|Asian|Caribbean|Dominican|French|Indian|Italian|Japanese|Latin|Mediterranean|Mexican|Spanish|Thai)\b/;

/**
 * A cuisine inside a sentence: "seafood", "Mexican" / "pescados y mariscos", "mexicana".
 * @param {{en: string, es: string}} cuisine - Cuisine label.
 * @param {string} lang - Language code.
 * @returns {string} The cuisine.
 */
function cuisineInSentence(cuisine, lang) {
  return lang === 'en' && PROPER.test(cuisine.en) ? cuisine.en : lowerFirst(cuisine[lang]);
}

/**
 * The nights of a venue inside a sentence: "on Wednesday and Thursday" / "el miércoles y el jueves".
 * @param {number[]} days - Weekdays, 0 = Sunday.
 * @param {string} lang - Language code.
 * @returns {string} The phrase.
 */
function onDays(days, lang) {
  return lang === 'en'
    ? `on ${listPhrase(days.map((d) => DAY_NAMES.en[d]), 'en')}`
    : listPhrase(days.map((d) => `el ${DAY_NAMES.es[d].toLowerCase()}`), 'es');
}

/** Venues in the order of their first night, each with its nights. */
const VENUE_NIGHTS = [...new Set(NIGHTS.map((n) => n.venue))]
  .map((id) => ({ venue: find(VENUES, id), days: NIGHTS.filter((n) => n.venue === id).map((n) => n.day) }));

/** The price of each group size, e.g. "US$30 for 1–2 people"; `key` is "usd" or "optionUsd". */
const byGroup = (e, key, lang) => e.prices.map((p) => `${formatUsd(p[key])} ${lang === 'en' ? 'for' : 'para'} ${p.group[lang]}`);

/**
 * The prices of an excursion as one sentence, and another with its option if it has one.
 * @param {object} e - Excursion.
 * @param {string} lang - Language code.
 * @returns {string} E.g. "Price per person, by group size: US$30 for 1–2 people, … and US$12 for 15–50 people."
 */
function priceSentence(e, lang) {
  const items = e.boats
    ? e.boats.map((b) => (lang === 'en'
      ? `${b.name[lang]}, ${formatUsd(b.usd)} with ${b.included} people included and ${formatUsd(b.extraUsd)} for each extra person`
      : `${b.name[lang]}, ${formatUsd(b.usd)} con ${b.included} personas incluidas y ${formatUsd(b.extraUsd)} por cada persona extra`))
    : byGroup(e, 'usd', lang);
  const option = e.option ? ` ${e.option.with[lang]}: ${listPhrase(byGroup(e, 'optionUsd', lang), lang)}.` : '';
  return `${e.priceUnit[lang]}: ${e.boats ? items.join('; ') : listPhrase(items, lang)}.${option}`;
}

const restaurant = (id) => find(RESTAURANTS, id);
const activity = (id) => find(ACTIVITIES, id);
const excursion = (id) => find(EXCURSIONS, id);
const transport = (id) => find(TRANSPORT, id);
const service = (id) => find(SERVICES, id);
const tip = (id) => find(TIPS, id);
const novus = VENUE_NIGHTS.find((v) => v.venue.id === 'novus-beach');
const moto = find(EVENTS, 'master-of-the-ocean');
const kite = activity('kitesurf');
const surf = activity('surf-encuentro');
const choco = activity('el-choco');
const dudu = activity('laguna-dudu-playa-grande');

/** Pages only the answers about what to do cite. */
const checked = '2026-12-27';
const CABLE_CAR = [
  { url: 'https://www.exploras.do/blog/teleferico-puerto-plata-cable-car-closed-isabel-de-torres', checked },
  { url: 'https://www.diariolibre.com/politica/gobierno/2026/10/03/inician-trabajos-para-modernizar-teleferico-de-puerto-plata/3677880', checked },
];
const LAGUNA_SOV = { url: 'https://lagunasov.do/', checked };
const DOMINICAN_ABROAD = { url: 'https://www.dominicanabroad.com/things-to-do-in-cabarete-travel/', checked };
const publicRides = TRANSPORT.filter((m) => m.group === 'public');
const line = (id) => find(LINES, id);
const bus = (id) => find(BUSES.destinations, id);

/**
 * The row of a drivers' sheet for a ride, in either direction.
 * @param {string} lineId - Line.
 * @param {string} a - Stop id.
 * @param {string} b - Stop id.
 * @returns {{day: number, night?: number}} The row.
 * @throws {Error} When the sheet does not have the ride.
 */
function fareOf(lineId, a, b) {
  const row = line(lineId).fares.find((f) => (f.from === a && f.to?.includes(b)) || (f.from === b && f.to?.includes(a)));
  if (!row) throw new Error(`faq: no fare ${lineId} ${a} ${b}`);
  return row;
}

/** What a guagua costs, with the date of its sheet: it is years old. */
function guaguaFare(a, b, lang) {
  const { day } = fareOf('guagua', a, b);
  const month = longMonth(line('guagua').days.since, lang);
  return lang === 'en'
    ? `The latest guagua fare list we have, from ${month}, says ${formatDop(day)} per person; it may cost more today.`
    : `La última lista de precios de las guaguas que tenemos, de ${month}, dice ${formatDop(day)} por persona; hoy puede costar más.`;
}

/** Where the times of the buses come from, and when they were looked up. */
const busesChecked = (lang) => (lang === 'en'
  ? `Times from the Caribe Tours website, looked up on ${longDate(BUSES.checked, lang)}.`
  : `Horarios de la web de Caribe Tours, consultados el ${longDate(BUSES.checked, lang)}.`);

/** Questions about one excursion's price: the question is written, the answer comes from the data. */
const EXCURSION_QUESTIONS = {
  'city-tour': { en: 'How much is the Puerto Plata City Tour from Cabarete?', es: '¿Cuánto cuesta el City Tour por Puerto Plata desde Cabarete?' },
  'punta-rusia': { en: 'How much is the Punta Rusia and Cayo Arena excursion from Cabarete?', es: '¿Cuánto cuesta la excursión a Punta Rusia y Cayo Arena desde Cabarete?' },
  damajagua: { en: 'How much is the Damajagua waterfalls excursion from Cabarete?', es: '¿Cuánto cuesta la excursión a los charcos de Damajagua desde Cabarete?' },
  horseback: { en: 'How much is horseback riding on the beach from Cabarete?', es: '¿Cuánto cuesta la cabalgata por la playa desde Cabarete?' },
  catamaran: { en: 'How much does a private catamaran cost from Cabarete?', es: '¿Cuánto cuesta un catamarán privado desde Cabarete?' },
};

/** @type {Array<{id: string, page: string, question: {en: string, es: string}, answer: {en: string, es: string}, sources: object[]}>} */
export const FAQS = [
  {
    id: 'where-is-cabarete',
    page: 'home',
    question: { en: 'Where is Cabarete?', es: '¿Dónde está Cabarete?' },
    answer: {
      en: `Cabarete is a beach town in ${CABARETE.province} province, on the north coast of the Dominican Republic.`,
      es: `Cabarete es un pueblo de playa de la provincia de ${CABARETE.province}, en la costa norte de la República Dominicana.`,
    },
    sources: sourcesOf(CABARETE),
  },
  {
    id: 'cabarete-known-for',
    page: 'home',
    question: { en: 'What is Cabarete known for?', es: '¿Por qué es famoso Cabarete?' },
    answer: {
      en: 'For water sports, above all kitesurfing. Kite Beach, just west of town, is lined with schools that teach beginners, and Playa Encuentro, a few minutes away, has waves for surfers of every level. There are also dance nights from Tuesday to Friday.',
      es: 'Por los deportes acuáticos, sobre todo el kitesurf. Kite Beach, justo al oeste del pueblo, está llena de escuelas que enseñan a principiantes, y Playa Encuentro, a pocos minutos, tiene olas para surfistas de todos los niveles. Además hay noches de baile de martes a viernes.',
    },
    sources: sourcesOf(CABARETE, kite, surf, find(EVENTS, 'weekly-dance')),
  },

  {
    id: 'best-restaurants',
    page: 'eat',
    question: { en: 'What are the best restaurants in Cabarete?', es: '¿Cuáles son los mejores restaurantes de Cabarete?' },
    answer: both((lang) => {
      const list = listPhrase(RESTAURANTS.map((r) => `${r.name} (${cuisineInSentence(r.cuisine, lang)})`), lang);
      return lang === 'en'
        ? `Five that Cabarete’s food guides keep naming: ${list}. ${RANKING.label.en}.`
        : `Cinco que las guías gastronómicas de Cabarete repiten: ${list}. ${RANKING.label.es}.`;
    }),
    sources: sourcesOf(RANKING, ...RESTAURANTS),
  },
  {
    id: 'eat-on-the-beach',
    page: 'eat',
    question: { en: 'Where can I eat on the beach in Cabarete?', es: '¿Dónde comer en la playa en Cabarete?' },
    answer: both((lang) => (lang === 'en'
      ? `${restaurant('la-casita-de-papi').name} is one of Cabarete’s best-known beachfront restaurants, and ${restaurant('pomodoro').name} serves wood-fired Neapolitan pizza on the beach in central Cabarete. ${novus.venue.name}, a restaurant right on the sand, is also where people dance ${onDays(novus.days, 'en')}.`
      : `${restaurant('la-casita-de-papi').name} es uno de los restaurantes frente al mar más conocidos de Cabarete, y ${restaurant('pomodoro').name} sirve pizza napolitana al horno de leña en la playa del centro. ${novus.venue.name}, un restaurante sobre la arena, es además donde se baila ${onDays(novus.days, 'es')}.`)),
    sources: sourcesOf(restaurant('la-casita-de-papi'), restaurant('pomodoro'), novus.venue),
  },
  {
    id: 'breakfast',
    page: 'eat',
    question: { en: 'Where can I have breakfast in Cabarete?', es: '¿Dónde desayunar en Cabarete?' },
    answer: both((lang) => (lang === 'en'
      ? `At ${restaurant('vagamundo').name}, on the main street in central Cabarete, known for its creative waffles and its coffee from Dominican mountain farms.`
      : `En ${restaurant('vagamundo').name}, en la calle principal del centro de Cabarete, conocido por sus waffles creativos y su café de fincas de montaña dominicanas.`)),
    sources: sourcesOf(restaurant('vagamundo')),
  },
  {
    id: 'romantic-dinner',
    page: 'eat',
    question: { en: 'Where can I go for a romantic dinner in Cabarete?', es: '¿Dónde ir a una cena romántica en Cabarete?' },
    answer: both((lang) => `${restaurant('casa-tuva').name}: ${lang === 'en' ? restaurant('casa-tuva').why.en : lowerFirst(restaurant('casa-tuva').why.es)}`),
    sources: sourcesOf(restaurant('casa-tuva')),
  },

  {
    id: 'where-to-dance',
    page: 'dance',
    question: { en: 'Where can I go dancing in Cabarete?', es: '¿Dónde se puede bailar en Cabarete?' },
    answer: both((lang) => {
      const first = DAY_NAMES[lang][NIGHTS[0].day];
      const last = DAY_NAMES[lang][NIGHTS[NIGHTS.length - 1].day];
      const items = VENUE_NIGHTS.map(({ venue, days }) => `${venue.name} ${onDays(days, lang)}`);
      // A comma before the last "and": one venue's own days may already be joined by "and".
      const list = items.length > 1 ? `${items.slice(0, -1).join(', ')}, ${lang === 'en' ? 'and' : 'y'} ${items[items.length - 1]}` : items[0];
      return lang === 'en'
        ? `There is a dance night every week from ${first} to ${last}: ${list}.`
        : `Hay noche de baile cada semana de ${first.toLowerCase()} a ${last.toLowerCase()}: ${list}.`;
    }),
    sources: sourcesOf(...VENUES),
  },
  {
    id: 'back-at-night',
    page: 'dance',
    question: { en: 'How do I get back after a night out in Cabarete?', es: '¿Cómo vuelvo de noche después de salir en Cabarete?' },
    answer: both((lang) => `${tip('night').body[lang]} ${lang === 'en'
      ? 'Taxis rarely use meters, so agree on the fare before you get in.'
      : 'Los taxis casi nunca usan taxímetro, así que acuerda el precio antes de subir.'}`),
    sources: sourcesOf(tip('night'), transport('taxi')),
  },

  {
    id: 'best-things-to-do',
    page: 'activities',
    question: { en: 'What are the best things to do in Cabarete?', es: '¿Qué es lo mejor que se puede hacer en Cabarete?' },
    answer: {
      en: 'In town: kitesurfing or watching the kites at Kite Beach, surfing at Playa Encuentro, the caves of El Choco, the beach with its restaurants, and the dance nights from Tuesday to Friday. As day trips: the 27 waterfalls of Damajagua, Cayo Arena, Puerto Plata and the calm bay of Sosúa, 14 km away.',
      es: 'En el pueblo: hacer kitesurf o ver las cometas en Kite Beach, surfear en Playa Encuentro, las cuevas de El Choco, la playa con sus restaurantes y las noches de baile de martes a viernes. En un día de excursión: los 27 Charcos de Damajagua, Cayo Arena, Puerto Plata y la bahía tranquila de Sosúa, a 14 km.',
    },
    sources: sourcesOf(kite, surf, choco, activity('cabarete-beach'), activity('dance'), activity('damajagua'), activity('cayo-arena'), activity('puerto-plata'), activity('sosua')),
  },
  {
    id: 'with-children',
    page: 'activities',
    question: { en: 'What is there to do in Cabarete with kids?', es: '¿Qué hacer en Cabarete con niños?' },
    answer: {
      en: 'Go to the town beach in the morning, when the water is calmest, or to Playa Sosúa, 14 km away, which is sheltered and shallow. Laguna SOV, a water park on the road between the two towns, opens every day from 10 AM to 6 PM. For the waterfalls of Damajagua they have to be at least 12.',
      es: 'Ve a la playa del pueblo por la mañana, cuando el agua está más tranquila, o a Playa Sosúa, a 14 km, que es protegida y poco profunda. Laguna SOV, un parque acuático en la carretera entre los dos pueblos, abre todos los días de 10 AM a 6 PM. Para los charcos de Damajagua tienen que haber cumplido 12.',
    },
    sources: [...sourcesOf(activity('cabarete-beach'), activity('sosua'), activity('damajagua')), LAGUNA_SOV],
  },
  {
    id: 'when-it-rains',
    page: 'activities',
    question: { en: 'What can you do in Cabarete when it rains?', es: '¿Qué hacer en Cabarete cuando llueve?' },
    answer: {
      en: 'Take a dance class, join a yoga or pilates class at one of the gyms, or go to Puerto Plata for the Amber Museum and the rum museum, which are under a roof. Leave the waterfalls of Damajagua for another day, because the park can close them when the river is high.',
      es: 'Toma una clase de baile, apúntate a una de yoga o pilates en un gimnasio, o ve a Puerto Plata a ver el Museo del Ámbar y el del ron, que son bajo techo. Deja los charcos de Damajagua para otro día, porque el parque puede cerrarlos cuando el río crece.',
    },
    sources: [...sourcesOf(activity('dance-classes'), activity('puerto-plata'), activity('damajagua')), DOMINICAN_ABROAD],
  },
  {
    id: 'free-things',
    page: 'activities',
    question: { en: 'What can you do for free in Cabarete?', es: '¿Qué se puede hacer gratis en Cabarete?' },
    answer: {
      en: 'Swim at the town beach, watch the surfers at Playa Encuentro in the morning and the kites at Kite Beach in the afternoon, or spend a Sunday at La Boca, where the river meets the sea. The beaches of Sosúa are free too, and so are Umbrella Street and the Paseo de Doña Blanca in Puerto Plata.',
      es: 'Bañarte en la playa del pueblo, ver a los surfistas en Playa Encuentro por la mañana y las cometas en Kite Beach por la tarde, o pasar un domingo en La Boca, donde el río llega al mar. También son gratis las playas de Sosúa y, en Puerto Plata, la calle de las Sombrillas y el Paseo de Doña Blanca.',
    },
    sources: sourcesOf(activity('cabarete-beach'), surf, kite, activity('la-boca'), activity('sosua'), activity('puerto-plata')),
  },
  {
    id: 'without-kitesurfing',
    page: 'activities',
    question: { en: 'Is Cabarete worth visiting if you don’t kitesurf?', es: '¿Vale la pena Cabarete si no haces kitesurf?' },
    answer: {
      en: 'Yes. You can learn to surf, swim in caves, eat on the beach, dance from Tuesday to Friday and make day trips to waterfalls, lagoons and other beaches. Swim in the morning, before the wind, and watch the kites from the sand in the afternoon. If all you want is flat water every day, Sosúa suits you better.',
      es: 'Sí. Puedes aprender surf, nadar en cuevas, comer en la playa, bailar de martes a viernes y hacer excursiones a saltos de agua, lagunas y otras playas. Báñate por la mañana, antes del viento, y mira las cometas desde la arena por la tarde. Si solo quieres agua quieta todos los días, te conviene más Sosúa.',
    },
    sources: sourcesOf(surf, choco, activity('cabarete-beach'), activity('dance'), activity('damajagua'), activity('rio-san-juan'), activity('sosua')),
  },
  {
    id: 'cable-car',
    page: 'activities',
    question: { en: 'Is the Puerto Plata cable car open?', es: '¿Está abierto el teleférico de Puerto Plata?' },
    answer: {
      en: 'No. It has been closed since June 2024. The works to modernize it began on October 3, 2026, and the government expects it back in the first quarter of 2028. Until then you can go up Isabel de Torres on a hike with a guide or in a 4x4.',
      es: 'No. Está cerrado desde junio de 2024. Las obras para modernizarlo empezaron el 3 de octubre de 2026 y el Gobierno calcula que volverá en el primer trimestre de 2028. Mientras tanto, a la loma Isabel de Torres se sube a pie con un guía o en un 4x4.',
    },
    sources: CABLE_CAR,
  },
  {
    id: 'learn-kitesurfing',
    page: 'activities',
    question: { en: 'Where can I learn to kitesurf in Cabarete?', es: '¿Dónde aprender kitesurf en Cabarete?' },
    answer: kite.body,
    sources: sourcesOf(kite),
  },
  {
    id: 'surfing',
    page: 'activities',
    question: { en: 'Where can I surf near Cabarete?', es: '¿Dónde surfear cerca de Cabarete?' },
    answer: surf.body,
    sources: sourcesOf(surf),
  },
  {
    id: 'caves-and-lagoons',
    page: 'activities',
    question: { en: 'Where can I swim in caves or freshwater lagoons near Cabarete?', es: '¿Dónde nadar en cuevas o lagunas de agua dulce cerca de Cabarete?' },
    answer: {
      en: 'In El Choco National Park, on the edge of town, which has caves and freshwater pools to swim in, or at Laguna Dudú in Cabrera, a series of turquoise freshwater lagoons surrounded by caves and forest.',
      es: 'En el Parque Nacional El Choco, a la orilla del pueblo, que tiene cuevas y pozas de agua dulce para nadar, o en la Laguna Dudú, en Cabrera, una serie de lagunas de agua dulce color turquesa rodeadas de cuevas y bosque.',
    },
    sources: sourcesOf(choco, dudu),
  },
  {
    id: 'whale-watching',
    page: 'activities',
    question: { en: 'When can I see whales near Cabarete?', es: '¿Cuándo se pueden ver ballenas cerca de Cabarete?' },
    answer: activity('whale-watching').body,
    sources: sourcesOf(activity('whale-watching')),
  },
  {
    id: 'wind-season',
    page: 'activities',
    question: { en: 'What is the best time of year to kitesurf or surf in Cabarete?', es: '¿Cuál es la mejor época para hacer kitesurf o surf en Cabarete?' },
    answer: tip('wind').body,
    sources: sourcesOf(tip('wind')),
  },

  ...EXCURSIONS.map((e) => ({
    id: `price-${e.id}`,
    page: 'excursions',
    question: EXCURSION_QUESTIONS[e.id] || (() => { throw new Error(`faq: no question for excursion ${e.id}`); })(),
    answer: both((lang) => `${priceSentence(e, lang)} ${e.facts.map((f) => f[lang]).join('. ')}.`),
    sources: sourcesOf(e),
  })),

  {
    id: 'master-of-the-ocean-dates',
    page: 'events',
    question: { en: 'When is Master of the Ocean in Cabarete?', es: '¿Cuándo es Master of the Ocean en Cabarete?' },
    // Rewrite this answer when the 2027 dates are published (and give the event its dates).
    answer: {
      en: `It was held in September in 2025 and 2026, and the 2027 dates have not been announced yet. It is ${lowerFirst(moto.body.en)}`,
      es: `Se celebró en septiembre en 2025 y 2026, y las fechas de 2027 aún no se han anunciado. Es ${lowerFirst(moto.body.es)}`,
    },
    sources: sourcesOf(moto),
  },

  {
    id: 'closest-airport',
    page: 'getting-around',
    question: { en: 'What is the closest airport to Cabarete?', es: '¿Cuál es el aeropuerto más cercano a Cabarete?' },
    answer: tip('airport').body,
    sources: sourcesOf(tip('airport')),
  },
  {
    id: 'how-to-get-around',
    page: 'getting-around',
    question: { en: 'How do you get around Cabarete?', es: '¿Cómo moverse por Cabarete?' },
    answer: both((lang) => {
      const rides = listPhrase(publicRides.map((m) => lowerFirst(m.name[lang])), lang);
      return lang === 'en'
        ? `On foot: Cabarete is a walkable town. For longer rides there are ${rides}, as well as private taxis.`
        : `A pie: Cabarete se recorre caminando. Para trayectos más largos hay ${rides}, además de taxis privados.`;
    }),
    sources: sourcesOf(TRANSPORT_NOTE, ...publicRides, transport('taxi')),
  },
  {
    id: 'cabarete-to-sosua',
    page: 'getting-around',
    question: { en: 'How do I get from Cabarete to Sosúa?', es: '¿Cómo ir de Cabarete a Sosúa?' },
    answer: both((lang) => `${lang === 'en'
      ? 'By guagua, the shared minivans that run along the coast road from early morning until late evening: Sosúa is about 20 minutes away. Pay the driver or the fare collector in cash, with small bills.'
      : 'En guagua, los minibuses compartidos que recorren la carretera de la costa desde temprano en la mañana hasta entrada la noche: Sosúa queda a unos 20 minutos. Se paga en efectivo al chofer o al cobrador, con billetes pequeños.'} ${guaguaFare('cabarete', 'sosua', lang)}`),
    sources: sourcesOf(transport('guagua'), line('guagua')),
  },
  {
    id: 'cabarete-to-puerto-plata',
    page: 'getting-around',
    question: { en: 'How do I get from Cabarete to Puerto Plata by public transport?', es: '¿Cómo ir de Cabarete a Puerto Plata en transporte público?' },
    answer: both((lang) => `${lang === 'en'
      ? 'By guagua, straight through: wave one down on the main road, on the side of the traffic going toward Sosúa and Puerto Plata.'
      : 'En guagua, sin cambiar: párala con la mano en la carretera principal, en el lado que va hacia Sosúa y Puerto Plata.'} ${guaguaFare('cabarete', 'puerto-plata', lang)}`),
    sources: sourcesOf(line('guagua')),
  },
  {
    id: 'cabarete-to-rio-san-juan',
    page: 'getting-around',
    question: { en: 'How do I get from Cabarete to Río San Juan?', es: '¿Cómo ir de Cabarete a Río San Juan?' },
    answer: both((lang) => `${lang === 'en'
      ? 'By guagua or carrito, on the side of the main road going toward Río San Juan.'
      : 'En guagua o en carrito, en el lado de la carretera principal que va hacia Río San Juan.'} ${guaguaFare('cabarete', 'rio-san-juan', lang)}`),
    sources: sourcesOf(line('guagua'), line('carrito')),
  },
  {
    id: 'cabarete-to-santo-domingo',
    page: 'getting-around',
    question: { en: 'How do I get from Cabarete to Santo Domingo by bus?', es: '¿Cómo ir de Cabarete a Santo Domingo en autobús?' },
    answer: both((lang) => {
      const to = bus('santo-domingo-27-de-febrero');
      const { fare, first, last } = busSummary(to, lang);
      return lang === 'en'
        ? `Go to Sosúa first by carrito or guagua, because the large buses do not leave from Cabarete. From the terminal in Sosúa, Caribe Tours leaves every 30 minutes, from ${first} to ${last}, for ${to.name.en} at ${fare}. ${busesChecked(lang)}`
        : `Ve primero a Sosúa en carrito o en guagua, porque los autobuses grandes no salen de Cabarete. Desde la terminal de Sosúa, Caribe Tours sale cada 30 minutos, de ${first} a ${last}, a ${to.name.es} por ${fare}. ${busesChecked(lang)}`;
    }),
    sources: sourcesOf(BUSES),
  },
  {
    id: 'caribe-tours-book',
    page: 'getting-around',
    question: { en: 'Do I need to book the Caribe Tours bus from Sosúa?', es: '¿Hay que reservar el autobús de Caribe Tours que sale de Sosúa?' },
    answer: both((lang) => ui('buses.text', lang)),
    sources: sourcesOf(BUSES),
  },
  {
    id: 'taxi-meters',
    page: 'getting-around',
    question: { en: 'Do taxis in Cabarete use meters?', es: '¿Los taxis de Cabarete usan taxímetro?' },
    answer: {
      en: 'Rarely. Agree on the fare before you get in, and pay in cash, in pesos or dollars. At night, take a registered taxi.',
      es: 'Casi nunca. Acuerda el precio antes de subir y paga en efectivo, en pesos o en dólares. De noche, toma un taxi registrado.',
    },
    sources: sourcesOf(transport('taxi')),
  },
  {
    id: 'other-provinces',
    page: 'getting-around',
    question: { en: 'How do I travel from Cabarete to other parts of the country?', es: '¿Cómo viajar desde Cabarete a otras partes del país?' },
    answer: both((lang) => (lang === 'en'
      ? `By bus between provinces, with ${transport('caribe-tours').name.en} or ${transport('metro').name.en}. ${transport('samana').body.en.replace(/^There is/, 'There is also')}`
      : `En autobús entre provincias, con ${transport('caribe-tours').name.es} o ${transport('metro').name.es}. ${transport('samana').body.es.replace(/^Hay/, 'También hay')}`)),
    sources: sourcesOf(transport('caribe-tours'), transport('metro'), transport('samana')),
  },

  {
    id: 'nearest-hospital',
    page: 'services',
    question: { en: 'Where is the nearest hospital to Cabarete?', es: '¿Dónde está el hospital más cercano a Cabarete?' },
    answer: both((lang) => (lang === 'en'
      ? `The closest private hospital is ${service('centro-medico-cabarete').name.en}, on the main road just before Sosúa. Google Maps lists it as open 24 hours. In Puerto Plata, ${service('bournigal').name.en} has an emergency room open 24 hours. In an emergency, dial 911.`
      : `El hospital privado más cercano es el ${service('centro-medico-cabarete').name.es}, en la carretera principal, justo antes de Sosúa. Google Maps indica que abre las 24 horas. En Puerto Plata, el ${service('bournigal').name.es} tiene emergencias las 24 horas. En una emergencia, marca el 911.`)),
    sources: sourcesOf(service('centro-medico-cabarete'), service('bournigal'), service('call-911')),
  },
  {
    id: 'pharmacy',
    page: 'services',
    question: { en: 'Is there a pharmacy in Cabarete?', es: '¿Hay farmacia en Cabarete?' },
    answer: both((lang) => (lang === 'en'
      ? `Yes, several. ${service('farmacia-wecare').name.en} is in the center, in the Ocean One plaza, and ${service('farmacia-gbc').name.en} is on the main road, a little east of Janet’s Supermarket.`
      : `Sí, varias. ${service('farmacia-wecare').name.es} está en el centro, en la plaza Ocean One, y ${service('farmacia-gbc').name.es} está en la carretera principal, un poco al este del supermercado Janet’s.`)),
    sources: sourcesOf(service('farmacia-wecare'), service('farmacia-gbc')),
  },
  {
    id: 'banks-and-atms',
    page: 'services',
    question: { en: 'Are there banks and ATMs in Cabarete?', es: '¿Hay bancos y cajeros en Cabarete?' },
    answer: both((lang) => `${lang === 'en' ? 'Yes.' : 'Sí.'} ${service('banks').text[lang]}`),
    sources: sourcesOf(service('banks')),
  },

  {
    id: 'e-ticket',
    page: 'tips',
    question: { en: 'Do I need an e-ticket to enter the Dominican Republic?', es: '¿Necesito el e-ticket para entrar a República Dominicana?' },
    answer: both((lang) => `${lang === 'en' ? 'Yes, if you fly.' : 'Sí, si llegas en avión.'} ${tip('e-ticket').body[lang]}`),
    sources: sourcesOf(tip('e-ticket')),
  },
  {
    id: 'visa',
    page: 'tips',
    question: { en: 'Do I need a visa to visit Cabarete?', es: '¿Necesito visa para visitar Cabarete?' },
    answer: both((lang) => `${lang === 'en' ? 'Most visitors don’t.' : 'La mayoría de los visitantes no.'} ${tip('passport').body[lang]}`),
    sources: sourcesOf(tip('passport')),
  },
  {
    id: 'is-it-safe',
    page: 'tips',
    question: { en: 'Is Cabarete safe for tourists?', es: '¿Es seguro Cabarete para los turistas?' },
    // The governments write about the whole country, not Cabarete: the answer says so.
    answer: {
      en: 'Take precautions. For the Dominican Republic as a whole, the British and Canadian governments warn that theft such as bag-snatching and pickpocketing is common and that there is violent crime too. Don’t leave your things alone on the sand, keep your passport in the hotel safe, and at night walk along the main road in a group or take a registered taxi. In an emergency, dial 911.',
      es: 'Toma precauciones. Para toda la República Dominicana, los gobiernos británico y canadiense avisan de que son comunes los robos, como tirones de bolso y carteristas, y de que también hay delitos violentos. No dejes tus cosas solas en la arena, guarda el pasaporte en la caja fuerte del hotel y, de noche, camina en grupo por la carretera principal o toma un taxi registrado. En una emergencia, marca el 911.',
    },
    sources: sourcesOf(tip('belongings'), tip('night'), tip('emergency')),
  },
  {
    id: 'tap-water',
    page: 'tips',
    question: { en: 'Can you drink the tap water in Cabarete?', es: '¿Se puede tomar el agua del grifo en Cabarete?' },
    answer: {
      en: 'No. Drink bottled water: bottles and refill jugs are cheap and easy to find.',
      es: 'No. Toma agua embotellada: las botellas y los botellones son baratos y fáciles de encontrar.',
    },
    sources: sourcesOf(tip('water')),
  },
  {
    id: 'cash',
    page: 'tips',
    question: { en: 'Do I need cash in Cabarete?', es: '¿Necesito efectivo en Cabarete?' },
    answer: both((lang) => `${lang === 'en' ? 'Yes' : 'Sí'}: ${lowerFirst(tip('cash').title[lang])}. ${tip('cash').body[lang]}`),
    sources: sourcesOf(tip('cash')),
  },
  {
    id: 'tipping',
    page: 'tips',
    question: { en: 'How much do you tip in Cabarete?', es: '¿Cuánta propina se deja en Cabarete?' },
    answer: tip('tipping').body,
    sources: sourcesOf(tip('tipping')),
  },
  {
    id: 'plug-adapter',
    page: 'tips',
    question: { en: 'Do I need a plug adapter in Cabarete?', es: '¿Necesito un adaptador de enchufe en Cabarete?' },
    answer: both((lang) => `${lang === 'en' ? 'Only if you come from a country with other plugs, such as those of Europe.' : 'Solo si vienes de un país con otros enchufes, como los de Europa.'} ${tip('power').body[lang]}`),
    sources: sourcesOf(tip('power')),
  },
  {
    id: 'best-time',
    page: 'tips',
    question: { en: 'When is the best time to visit Cabarete?', es: '¿Cuál es la mejor época para visitar Cabarete?' },
    answer: tip('season').body,
    sources: sourcesOf(tip('season')),
  },

  ...POSTS.flatMap((post) => post.faqs.map((f) => ({ ...f, page: postPageId(post.id), sources: post.sources }))),
];

/**
 * The questions of one page, in order.
 * @param {string} pageId - Page id.
 * @returns {typeof FAQS} Its questions (none for a page without any).
 */
export function faqsOf(pageId) {
  return FAQS.filter((f) => f.page === pageId);
}
