/**
 * services.mjs — Where to go in and near Cabarete when something is needed: emergencies, doctors,
 * pharmacies, supermarkets, banks, laundries and gyms, in the groups the page shows them.
 *
 * Every place was found open on Google Maps on 2026-12-22 (the gyms, on 2026-12-23), and most are
 * in a second source too. Phones and most hours are not copied here: they live on the map each card links to (see
 * src/maps.mjs). 911 is the only number.
 *
 * `map`: the search and its kind: "place" (one business, with hours and phone), "list" (several to
 * choose from) or "spot" (only where it is). `type` and `town` are for the structured data: the
 * schema.org type of a single place, and its town when it is not Cabarete.
 */
import { mapUrl } from '../maps.mjs';

const CHECKED = '2026-12-22';
const GYMS_CHECKED = '2026-12-23';
/** The Google Maps search a card links to, as its source. */
const onMaps = (query, checked = CHECKED) => ({ url: mapUrl(query), checked });

const GODR_TIPS = { url: 'https://www.godominicanrepublic.com/travel/travel-tips', checked: CHECKED };
const PRESIDENCY_911 = { url: 'https://presidencia.gob.do/noticias/presidente-abinader-inaugura-centro-de-operaciones-tecnologicas-del-sistema-9-1-1', checked: CHECKED };
const CANADA = { url: 'https://travel.gc.ca/destinations/dominican-republic', checked: CHECKED };
/** The tourist police itself: it took back the name POLITUR in May 2021 (Police Law 590-16). */
const POLITUR = { url: 'https://politur.gob.do/', checked: CHECKED };
const CMC = { url: 'https://centromedicocabarete.com/', checked: CHECKED };
const BOURNIGAL = { url: 'https://centromedicobournigal.com/', checked: CHECKED };
const EXTREME_SHOPS = { url: 'https://extremehotels.com/cabarete-supermarkets-colmados/', checked: CHECKED };
const EXTREME_MONEY = { url: 'https://extremehotels.com/tipping-haggling-guide-to-money-cabarete/', checked: CHECKED };
const WIKIVOYAGE = { url: 'https://en.wikivoyage.org/wiki/Cabarete', checked: CHECKED };
const ENERGYM = { url: 'https://energymcabarete.com/', checked: GYMS_CHECKED };
const GROOVE = { url: 'https://gofitwithalden.com/gym', checked: GYMS_CHECKED };

/** Groups, in page order. Their headings are the services.group.* strings. */
export const SERVICE_GROUPS = ['urgent', 'health', 'shops', 'money', 'fitness'];

export const SERVICES = [
  {
    id: 'call-911',
    group: 'urgent',
    name: { en: 'Dial 911', es: 'Marca el 911' },
    text: {
      en: 'For the police, an ambulance or the fire department. The service covers Cabarete.',
      es: 'Para la policía, una ambulancia o los bomberos. El servicio cubre Cabarete.',
    },
    sources: [GODR_TIPS, PRESIDENCY_911],
  },
  {
    id: 'centro-medico-cabarete',
    group: 'urgent',
    type: 'Hospital',
    town: 'Sosúa',
    name: { en: 'Centro Médico Cabarete', es: 'Centro Médico Cabarete' },
    text: {
      en: 'The closest private hospital. Despite its name it is not in town: it is on the main road, just before Sosúa. Google Maps lists it as open 24 hours.',
      es: 'El hospital privado más cercano. A pesar del nombre, no está en el pueblo, sino en la carretera principal, justo antes de Sosúa. Google Maps indica que abre las 24 horas.',
    },
    map: { query: 'Centro Médico Cabarete', kind: 'place' },
    sources: [CMC, onMaps('Centro Médico Cabarete')],
  },
  {
    id: 'bournigal',
    group: 'urgent',
    type: 'Hospital',
    town: 'Puerto Plata',
    name: { en: 'Centro Médico Bournigal', es: 'Centro Médico Bournigal' },
    text: {
      en: 'A large private clinic in Puerto Plata, with an emergency room open 24 hours. Its website says that it takes most international and travel insurance and helps patients in Spanish, English, German and French.',
      es: 'Una clínica privada grande de Puerto Plata, con emergencias las 24 horas. Su web dice que acepta la mayoría de los seguros internacionales y de viaje, y que atiende en español, inglés, alemán y francés.',
    },
    map: { query: 'Centro Médico Bournigal Puerto Plata', kind: 'place' },
    sources: [BOURNIGAL, onMaps('Centro Médico Bournigal Puerto Plata')],
  },
  {
    id: 'tourist-police',
    group: 'urgent',
    type: 'PoliceStation',
    town: 'Sosúa',
    name: { en: 'Tourist police', es: 'Policía de turismo' },
    text: {
      en: 'The tourist police (POLITUR, called CESTUR until 2021) assist visitors and help them file a report. This office is in Sosúa, a short way from Centro Médico Cabarete.',
      es: 'La policía de turismo (POLITUR, llamada CESTUR hasta 2021) atiende a los visitantes y les ayuda a poner una denuncia. Esta oficina está en Sosúa, cerca del Centro Médico Cabarete.',
    },
    // The old name on purpose: it opens this one office. Searching for POLITUR gives a list of two.
    map: { query: 'CESTUR Cabarete', kind: 'spot' },
    sources: [CANADA, POLITUR, onMaps('CESTUR Cabarete')],
  },

  {
    id: 'cemedin',
    group: 'health',
    type: 'MedicalClinic',
    name: { en: 'Cemedin', es: 'Cemedin' },
    text: {
      en: 'A doctor’s office on the main street, across from Banco Popular, in the Royal Residence building. Visitors say in their Google reviews that the doctor speaks English.',
      es: 'Un consultorio médico en la calle principal, frente al Banco Popular, en el edificio Royal Residence. Los visitantes cuentan en sus reseñas de Google que el doctor habla inglés.',
    },
    map: { query: 'Cemedin Cabarete', kind: 'place' },
    sources: [onMaps('Cemedin Cabarete')],
  },
  {
    id: 'dentists',
    group: 'health',
    name: { en: 'Dentists', es: 'Dentistas' },
    text: {
      en: 'There are several in town, most of them on the main street. Compare their hours and reviews on the map, and call before you go.',
      es: 'Hay varios en el pueblo, la mayoría en la calle principal. Compara sus horarios y reseñas en el mapa, y llama antes de ir.',
    },
    map: { query: 'dentist Cabarete', kind: 'list' },
    sources: [onMaps('dentist Cabarete')],
  },
  {
    id: 'farmacia-wecare',
    group: 'health',
    type: 'Pharmacy',
    name: { en: 'Farmacia Wecare', es: 'Farmacia Wecare' },
    text: {
      en: 'A pharmacy in the center, in the Ocean One plaza. A local hotel recommends it because it is well stocked and its staff are helpful.',
      es: 'Una farmacia en el centro, en la plaza Ocean One. Un hotel del pueblo la recomienda porque está bien surtida y su personal es servicial.',
    },
    map: { query: 'Farmacia Wecare Cabarete', kind: 'place' },
    sources: [EXTREME_SHOPS, onMaps('Farmacia Wecare Cabarete')],
  },
  {
    id: 'farmacia-gbc',
    group: 'health',
    type: 'Pharmacy',
    name: { en: 'Farmacia GBC', es: 'Farmacia GBC' },
    text: {
      en: 'A pharmacy on the main road, a little east of Janet’s Supermarket, on the way to Río San Juan.',
      es: 'Una farmacia en la carretera principal, un poco al este del supermercado Janet’s, en dirección a Río San Juan.',
    },
    map: { query: 'Farmacia GBC Cabarete', kind: 'place' },
    sources: [onMaps('Farmacia GBC Cabarete')],
  },

  {
    id: 'janets',
    group: 'shops',
    type: 'GroceryStore',
    name: { en: 'Janet’s Supermarket', es: 'Supermercado Janet’s' },
    text: {
      en: 'The main supermarket in town, with groceries, toiletries and imported brands. On Sundays it closes early, around 1 PM.',
      es: 'El supermercado principal del pueblo, con comida, artículos de aseo y marcas importadas. Los domingos cierra temprano, cerca de la 1 PM.',
    },
    map: { query: 'Janet’s Supermarket Cabarete', kind: 'place' },
    sources: [EXTREME_SHOPS, onMaps('Janet’s Supermarket Cabarete')],
  },
  {
    id: 'la-rosa',
    group: 'shops',
    type: 'GroceryStore',
    name: { en: 'Supermercado La Rosa', es: 'Supermercado La Rosa' },
    text: {
      en: 'Smaller, at the other end of town, across the road from Vagamundo. It is open in the evening too, Sundays included.',
      es: 'Más pequeño, en el otro extremo del pueblo, frente a Vagamundo. Abre también por la noche, incluidos los domingos.',
    },
    map: { query: 'Supermercado La Rosa Cabarete', kind: 'place' },
    sources: [EXTREME_SHOPS, onMaps('Supermercado La Rosa Cabarete')],
  },
  {
    id: 'sirena-market',
    group: 'shops',
    type: 'GroceryStore',
    town: 'Sosúa',
    name: { en: 'Sirena Market', es: 'Sirena Market' },
    text: {
      en: 'A large supermarket in Sosúa, for a big shop. Google Maps lists it as open 24 hours.',
      es: 'Un supermercado grande en Sosúa, para una compra completa. Google Maps indica que abre las 24 horas.',
    },
    map: { query: 'Sirena Market Sosúa', kind: 'place' },
    sources: [onMaps('Sirena Market Sosúa')],
  },

  {
    id: 'banks',
    group: 'money',
    name: { en: 'Banks and ATMs', es: 'Bancos y cajeros' },
    text: {
      en: 'Banco Popular, Banreservas, BHD, Banco Santa Cruz and Scotiabank have branches along the main street. Most ATMs charge a fee for each withdrawal, and your own bank may add another.',
      es: 'Banco Popular, Banreservas, BHD, Banco Santa Cruz y Scotiabank tienen sucursal a lo largo de la calle principal. La mayoría de los cajeros cobra una comisión por cada retiro, y tu banco puede sumar otra.',
    },
    map: { query: 'bank Cabarete', kind: 'list' },
    sources: [EXTREME_MONEY, WIKIVOYAGE, onMaps('bank Cabarete')],
  },
  {
    id: 'exchange',
    group: 'money',
    name: { en: 'Changing dollars or euros', es: 'Cambiar dólares o euros' },
    text: {
      en: 'Do it in town, at a bank or an exchange office, rather than at the airport, where it is expensive. Banks ask for your passport.',
      es: 'Hazlo en el pueblo, en un banco o una casa de cambio, y no en el aeropuerto, donde sale caro. Los bancos te piden el pasaporte.',
    },
    map: { query: 'currency exchange Cabarete', kind: 'list' },
    sources: [EXTREME_MONEY, WIKIVOYAGE, onMaps('currency exchange Cabarete')],
  },
  {
    id: 'laundry',
    group: 'money',
    name: { en: 'Laundry', es: 'Lavandería' },
    text: {
      en: 'There are a few in town, such as Laundry Tejada, Splish Splash and Lavandería Janko. Go early: some close around 6 PM.',
      es: 'Hay varias en el pueblo, como Laundry Tejada, Splish Splash y Lavandería Janko. Ve temprano: algunas cierran cerca de las 6 PM.',
    },
    map: { query: 'laundry Cabarete', kind: 'list' },
    sources: [onMaps('laundry Cabarete')],
  },

  {
    id: 'energym',
    group: 'fitness',
    type: 'ExerciseGym',
    name: { en: 'Energym', es: 'Energym' },
    text: {
      en: 'A no-frills gym on the main road, a little east of Janet’s Supermarket, with weights, machines and cardio. It sells passes for a day, two weeks or a month, in cash and with no sign-up. Closed on Sundays.',
      es: 'Un gimnasio sencillo en la carretera principal, un poco al este del supermercado Janet’s, con pesas, máquinas y cardio. Vende pases de un día, dos semanas o un mes, en efectivo y sin inscripción. Los domingos cierra.',
    },
    map: { query: 'Energym Cabarete', kind: 'place' },
    sources: [ENERGYM, onMaps('Energym Cabarete', GYMS_CHECKED)],
  },
  {
    id: 'wellness-gym',
    group: 'fitness',
    type: 'ExerciseGym',
    name: { en: 'Wellness Gym', es: 'Wellness Gym' },
    text: {
      en: 'On Callejón de la Loma, across from the Ocean Dream plaza. Visitors say in their Google reviews that it has air conditioning and sells passes for a day or a week. Google Maps lists it as open on Sundays too.',
      es: 'En el Callejón de la Loma, frente a la plaza Ocean Dream. Los visitantes cuentan en sus reseñas de Google que tiene aire acondicionado y vende pases por día o por semana. Google Maps indica que abre también los domingos.',
    },
    map: { query: 'Wellness Gym Cabarete', kind: 'place' },
    sources: [onMaps('Wellness Gym Cabarete', GYMS_CHECKED)],
  },
  {
    id: 'groove-studio',
    group: 'fitness',
    type: 'ExerciseGym',
    name: { en: 'Groove Fitness Studio', es: 'Groove Fitness Studio' },
    text: {
      en: 'Personal training and nutrition plans with a coach, in Janet’s Mall. You train by appointment: its website says that it is not open for walk-ins.',
      es: 'Entrenamiento personal y planes de nutrición con un entrenador, en Janet’s Mall. Se entrena con cita: su web dice que no está abierto al público general.',
    },
    map: { query: 'Groove Nutrition & Fitness Studio Cabarete', kind: 'place' },
    sources: [GROOVE, onMaps('Groove Nutrition & Fitness Studio Cabarete', GYMS_CHECKED)],
  },
];
