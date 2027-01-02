/**
 * excursions.mjs — What the page of each excursion adds to src/data/excursions.mjs (see index.mjs).
 * The stops of the City Tour, the drinks of Punta Rusia, the water on horseback and its minimum age are
 * those of SG Caribbean's list, read 2027-01-01. Its age for Damajagua, 8, is not used: the user's is 12.
 */
import { postSources } from '../blog/post-sources.mjs';

const SG = { by: 'internal', note: 'sgcaribbeantransfertours excursions.html', checked: '2027-01-01' };

export const EXCURSION_PAGES = [
  {
    id: 'excursions/city-tour',
    slug: { en: 'puerto-plata-city-tour', es: 'city-tour-puerto-plata' },
    title: { en: 'Puerto Plata City Tour from Cabarete: route and price', es: 'City Tour a Puerto Plata desde Cabarete: ruta y precio' },
    description: {
      en: 'What you see on the Puerto Plata City Tour from Cabarete, how much it costs for a couple or a group, what you pay apart and how to ask for your day.',
      es: 'Qué se ve en el City Tour de Puerto Plata desde Cabarete, cuánto cuesta para una pareja o un grupo, qué se paga aparte y cómo pedir tu día.',
    },
    know: [
      {
        en: '**Seven places in one day.** Two streets for photos (Umbrella Street and the Paseo de Doña Blanca), the central park, the San Felipe fort, two workshops, one of cigars and one of amber and larimar, and the sand of Playa Dorada.',
        es: '**Siete sitios en un día.** Dos calles para la foto (la de las Sombrillas y el Paseo de Doña Blanca), el parque central, la Fortaleza San Felipe, dos talleres, uno de cigarros y otro de ámbar y larimar, y la arena de Playa Dorada.',
      },
      {
        en: '**Bring money for lunch.** Water is included and the meal is not.',
        es: '**Lleva dinero para el almuerzo.** El agua está incluida y la comida no.',
      },
      {
        en: '**It is about 50 minutes each way.** The city is 39 km from Cabarete, past Sosúa and the airport.',
        es: '**Son unos 50 minutos de ida y otros tantos de vuelta.** La ciudad está a 39 km de Cabarete, después de Sosúa y del aeropuerto.',
      },
      {
        en: '**Swimwear and a towel in the bag.** The last stop is the beach, and you have time for a swim.',
        es: '**Traje de baño y toalla en el bolso.** La última parada es la playa, y da tiempo a bañarse.',
      },
      {
        en: '**Ask for it on a dry day.** If the sky is gray, the [museums of Puerto Plata](post:rainy-days) are a better plan, and you can go on your own by guagua.',
        es: '**Pídelo para un día seco.** Con el cielo gris rinden más los [museos de Puerto Plata](post:rainy-days), y puedes ir por tu cuenta en guagua.',
      },
      {
        en: '**No cable car.** It stopped in June 2024 and has not opened again, whatever older guides say.',
        es: '**Sin teleférico.** Dejó de funcionar en junio de 2024 y no ha vuelto a abrir, digan lo que digan las guías viejas.',
      },
    ],
    posts: ['rainy-days', 'three-days'],
    sources: [SG, ...postSources('rainy-days', 'three-days')],
  },
  {
    id: 'excursions/punta-rusia',
    slug: { en: 'cayo-arena-punta-rusia', es: 'cayo-arena-punta-rusia' },
    title: { en: 'Cayo Arena from Cabarete: the day trip and its price', es: 'Cayo Arena desde Cabarete: la excursión y su precio' },
    description: {
      en: 'Cayo Arena from Cabarete in one day, with the boat, lunch and drinks paid for. What each person pays in a group of 4, 5 or 11, and how to get ready.',
      es: 'Cayo Arena desde Cabarete en un día, con el barco, el almuerzo y las bebidas pagados. Cuánto paga cada uno si son 4, 5 u 11, y cómo prepararte.',
    },
    know: [
      {
        en: '**Get four people together.** With fewer, this trip does not go out. The price per person drops when you are five, and again at eleven.',
        es: '**Reúne a cuatro personas.** Con menos, esta excursión no sale. El precio por persona baja si son cinco, y vuelve a bajar si son once.',
      },
      {
        en: '**Go to bed early.** The day starts at 8 in the morning and ends at 5:30 in the afternoon, with a stretch of road and another of sea.',
        es: '**Acuéstate temprano.** El día empieza a las 8 de la mañana y termina a las 5:30 de la tarde, con un tramo de carretera y otro de mar.',
      },
      {
        en: '**You don’t need to carry food.** There is a Dominican buffet, and water, soft drinks and beer.',
        es: '**No hace falta cargar comida.** Hay un buffet dominicano, y agua, refrescos y cerveza.',
      },
      {
        en: '**It is a small piece of sand in the open sea.** Dress for the sun: a T-shirt you can swim in, a cap and plenty of sunscreen.',
        es: '**Es un pedacito de arena en mar abierto.** Vístete para el sol: una camiseta con la que puedas nadar, gorra y bastante protector.',
      },
      {
        en: '**Look, don’t touch.** The coral begins next to the sand. Float over it, without putting your feet down.',
        es: '**Mira sin tocar.** El coral empieza junto a la arena. Flota por encima, sin apoyar los pies.',
      },
    ],
    posts: ['beaches', 'three-days'],
    sources: [SG, ...postSources('beaches', 'three-days')],
  },
  {
    id: 'excursions/damajagua',
    slug: { en: 'damajagua-waterfalls', es: 'charcos-de-damajagua' },
    title: { en: 'Damajagua Waterfalls excursion from Cabarete: price', es: 'Excursión a Damajagua desde Cabarete: precio y requisitos' },
    description: {
      en: 'The Damajagua waterfalls with pickup in Cabarete: what it costs with or without zipline, who can go, what shoes to wear and when the river closes the park.',
      es: 'Los charcos de Damajagua con recogida en Cabarete: cuánto cuesta con o sin zipline, quién puede ir, qué zapatos llevar y cuándo el río cierra el parque.',
    },
    know: [
      {
        en: '**The long routes are stopped.** With the drought you can’t do 12 or 27 waterfalls, only 7, which are from 2 to 3 hours in the river. If you were coming for the whole canyon, write first to find out if it is running again.',
        es: '**Las rutas largas están paradas.** Con la sequía no se pueden hacer 12 ni 27 saltos, solo 7, que son de 2 a 3 horas en el río. Si venías por el cañón completo, escribe primero para saber si ya volvió a funcionar.',
      },
      {
        en: '**Jumping is up to you.** The highest jumps are 7 or 8 meters, and at each one there is another way down. You do need to feel comfortable in deep water.',
        es: '**Saltar es cosa tuya.** Los saltos más altos son de 7 u 8 metros, y en cada uno hay otra manera de bajar. Lo que sí necesitas es estar cómodo en agua profunda.',
      },
      {
        en: '**Flip-flops stay in the car.** You need closed shoes for the water. At the entrance there are some for rent.',
        es: '**Las chancletas se quedan en el carro.** Necesitas zapatos cerrados para el agua. En la entrada hay para alquilar.',
      },
      {
        en: '**It is not for everyone.** Under 12s can’t go in, and tour companies don’t take pregnant women or people with heart, back or breathing problems.',
        es: '**No es para todo el mundo.** Los menores de 12 años no pueden entrar, y las empresas no llevan a embarazadas ni a personas con problemas de corazón, espalda o respiración.',
      },
      {
        en: '**It is far.** From Cabarete there are 70 km, about 1 hour 20 minutes of road, so keep the whole day free.',
        es: '**Queda lejos.** Desde Cabarete son 70 km, cerca de 1 hora y 20 minutos de carretera, así que deja el día entero libre.',
      },
      {
        en: '**Ask about the river if it has rained.** In 2024 the floods closed the park for 21 days. November and December are the wettest months.',
        es: '**Si ha llovido, pregunta por el río.** En 2024 las crecidas cerraron el parque 21 días. Noviembre y diciembre son los meses de más lluvia.',
      },
    ],
    posts: ['damajagua', 'with-kids'],
    sources: postSources('damajagua'),
  },
  {
    id: 'excursions/horseback',
    slug: { en: 'beach-horseback-riding', es: 'cabalgata-por-la-playa' },
    title: { en: 'Horseback riding on the beach from Cabarete: prices', es: 'Cabalgata en la playa desde Cabarete: precios y edad' },
    description: {
      en: 'A ride of an hour and a half on the beach, with pickup at your hotel in Cabarete: the price for two, for a family or for a group, and the minimum age.',
      es: 'Un paseo a caballo de hora y media por la playa, con recogida en tu hotel de Cabarete: el precio para dos, para una familia o un grupo, y la edad mínima.',
    },
    know: [
      {
        en: '**Children can ride from the age of 7.** Say how old they are when you ask for the day.',
        es: '**Los niños pueden montar desde los 7 años.** Di qué edad tienen cuando pidas el día.',
      },
      {
        en: '**Dress to get wet.** The horses go into the sea with you on top.',
        es: '**Ve con ropa que se pueda mojar.** Los caballos entran en el mar contigo encima.',
      },
      {
        en: '**You share the ride** with other visitors. Drinking water is included.',
        es: '**Compartes el paseo** con otros visitantes. El agua para beber está incluida.',
      },
      {
        en: '**Do you want mountains, a river or more hours?** [Rancho El Contento](page:activities/horse-ranch), 15 minutes from town, has seven rides for every level. They are booked with the ranch and have other prices.',
        es: '**¿Prefieres montaña, río o más horas?** [Rancho El Contento](page:activities/horse-ranch), a 15 minutos del pueblo, tiene siete rutas para todos los niveles. Se reservan con el rancho y tienen otros precios.',
      },
    ],
    posts: ['horse-ranch', 'with-kids'],
    sources: [SG, ...postSources('horse-ranch')],
  },
  {
    id: 'excursions/catamaran',
    slug: { en: 'private-catamaran', es: 'catamaran-privado' },
    title: { en: 'Private catamaran near Cabarete: boats and prices', es: 'Catamarán privado cerca de Cabarete: barcos y precios' },
    description: {
      en: 'Four catamarans to rent for your group alone, from Sosúa beach, 14 km from Cabarete: the price of each boat, how many people fit in it and how to get there.',
      es: 'Cuatro catamaranes para alquilar solo para tu grupo, desde la playa de Sosúa, a 14 km de Cabarete: precio de cada barco, cuánta gente incluye y cómo llegar.',
    },
    know: [
      {
        en: '**Do the sum first.** With 15 people, the cheapest boat comes to less than US$70 each. With four, it is a treat.',
        es: '**Haz la cuenta primero.** Entre 15 personas, el barco más barato sale a menos de US$70 cada una. Entre cuatro, es un lujo.',
      },
      {
        en: '**Getting to the boat is up to you.** Sosúa is about 20 minutes away: a guagua if you are few, a [taxi](page:getting-around#taxi) if you bring things.',
        es: '**Hasta el barco llegas por tu cuenta.** Sosúa queda a unos 20 minutos: en guagua si son pocos, en [taxi](page:getting-around#taxi) si llevan cosas.',
      },
      {
        en: '**You snorkel in a sheltered bay.** The one in Sosúa is closed by a reef, so the water is much calmer than in Cabarete.',
        es: '**El snorkel es en una bahía protegida.** La de Sosúa está cerrada por un arrecife, así que el agua es mucho más tranquila que en Cabarete.',
      },
      {
        en: '**Not right after heavy rain.** It clouds the water for a day or two, and then there is little to see.',
        es: '**No justo después de un aguacero.** La lluvia enturbia el agua uno o dos días, y entonces se ve poco.',
      },
      {
        en: '**The photo of each boat leads to its page,** on the site of Pop Catamaran Tours, where you book.',
        es: '**La foto de cada barco lleva a su página,** en la web de Pop Catamaran Tours, que es donde se reserva.',
      },
    ],
    posts: ['rainy-days', 'beaches'],
    sources: [SG, ...postSources('rainy-days', 'beaches')],
  },
];
