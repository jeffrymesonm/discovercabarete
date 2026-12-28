/** three-days.mjs — Three days in Cabarete, day by day, with options for the third. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'three-days',
  slug: { en: 'three-days-in-cabarete', es: 'tres-dias-en-cabarete' },
  published: '2026-12-27',
  photo: 'assets/img/pages/services.webp',
  topic: { en: 'Itinerary', es: 'Itinerario' },
  title: { en: '3 days in Cabarete: a day-by-day itinerary', es: '3 días en Cabarete: itinerario día por día' },
  description: {
    en: 'Three days in Cabarete: the beach and the kites, surfing and caves, and a day trip to Damajagua, Cayo Arena or Río San Juan. With times and distances.',
    es: 'Itinerario de tres días en Cabarete: la playa y las cometas, surf y cuevas, y una excursión a Damajagua, Cayo Arena o Río San Juan. Con horas y distancias.',
  },
  h1: { en: 'Three days in Cabarete', es: 'Tres días en Cabarete' },
  answer: {
    en: 'With three days in Cabarete, spend the first on the town beach and at Kite Beach, with dinner by the sea. On the second, surf at Playa Encuentro early and go down to the caves of El Choco after lunch. Keep the third for a day trip: the waterfalls of Damajagua, Cayo Arena or the lagoon and beaches of Río San Juan. Come between Tuesday and Friday if you want to dance.',
    es: 'Si tienes tres días en Cabarete, pasa el primero en la playa del pueblo y en Kite Beach, con cena junto al mar. El segundo, surf temprano en Playa Encuentro y las cuevas de El Choco después de almorzar. Deja el tercero para una excursión: los charcos de Damajagua, Cayo Arena o la laguna y las playas de Río San Juan. Ven entre martes y viernes si quieres bailar.',
  },
  sections: [
    {
      id: 'day-one',
      heading: { en: 'Day 1: the beach, the kites and dinner by the sea', es: 'Día 1: la playa, las cometas y cena junto al mar' },
      body: [
        { list: [
          { en: '**Morning.** Swim in the center of the [town beach](page:activities#cabarete-beach), before the wind. Have breakfast on the main street.', es: '**Mañana.** Báñate en el centro de la [playa del pueblo](page:activities#cabarete-beach), antes del viento. Desayuna en la calle principal.' },
          { en: '**Afternoon.** Walk along the sand to [Kite Beach](page:activities#kitesurf) and watch the kites. If you want to learn, this is the day to ask at the schools: [what a beginner should know](post:kitesurfing).', es: '**Tarde.** Camina por la arena hasta [Kite Beach](page:activities#kitesurf) y mira las cometas. Si quieres aprender, es el día para preguntar en las escuelas: [lo que debe saber un principiante](post:kitesurfing).' },
          { en: '**Evening.** Dinner at one of the [beach restaurants](page:eat). From Tuesday to Friday there is also a [dance night](page:dance).', es: '**Noche.** Cena en uno de los [restaurantes de la playa](page:eat). De martes a viernes hay además [noche de baile](page:dance).' },
        ] },
      ],
    },
    {
      id: 'day-two',
      heading: { en: 'Day 2: waves early, caves later', es: 'Día 2: olas temprano, cuevas después' },
      body: [
        { list: [
          { en: '**Early morning.** [Playa Encuentro](page:activities#surf-encuentro), 6 km away, before the wind spoils the waves. Take a lesson or have coffee looking at the surfers.', es: '**Temprano.** [Playa Encuentro](page:activities#surf-encuentro), a 6 km, antes de que el viento estropee las olas. Toma una clase o un café mirando a los surfistas.' },
          { en: '**After lunch.** The [caves of El Choco](post:el-choco), at the edge of town. The visit takes about an hour and a half with a guide, and you can swim in a pool underground. Bring closed shoes.', es: '**Después de almorzar.** Las [cuevas de El Choco](post:el-choco), a la orilla del pueblo. La visita dura cerca de hora y media con guía, y te puedes bañar en una poza bajo tierra. Lleva zapatos cerrados.' },
          { en: '**Another option.** If you don’t surf or don’t like caves, go to [Sosúa](page:activities#sosua), 14 km away, to snorkel in the morning and see the sunset from Playa Alicia.', es: '**Otra opción.** Si no te atraen el surf ni las cuevas, ve a [Sosúa](page:activities#sosua), a 14 km, a hacer snorkel por la mañana y ver el atardecer desde Playa Alicia.' },
        ] },
      ],
    },
    {
      id: 'day-three',
      heading: { en: 'Day 3: choose a day trip', es: 'Día 3: elige una excursión' },
      body: [
        { table: {
          caption: { en: 'Four ways to spend the third day', es: 'Cuatro formas de pasar el tercer día' },
          head: [{ en: 'If you like', es: 'Si te gusta' }, { en: 'Go to', es: 'Ve a' }, { en: 'From Cabarete', es: 'Desde Cabarete' }, { en: 'Keep in mind', es: 'Ten en cuenta' }],
          rows: [
            [{ en: 'Adventure', es: 'La aventura' }, { en: '[Damajagua](post:damajagua)', es: '[Damajagua](post:damajagua)' }, { en: '70 km, 1 h 20', es: '70 km, 1 h 20' }, { en: 'Not after heavy rain', es: 'No después de lluvias fuertes' }],
            [{ en: 'Snorkeling and islands', es: 'El snorkel y las islas' }, { en: '[Cayo Arena](page:excursions#punta-rusia)', es: '[Cayo Arena](page:excursions#punta-rusia)' }, { en: 'Full day, with pickup', es: 'Día completo, con recogida' }, { en: 'From 8:00 AM to 5:30 PM', es: 'De 8:00 AM a 5:30 PM' }],
            [{ en: 'Beaches and nature', es: 'Las playas y la naturaleza' }, { en: '[Laguna Gri-Gri, Caletón](page:activities#rio-san-juan) and Playa Grande', es: '[Laguna Gri-Gri, Caletón](page:activities#rio-san-juan) y Playa Grande' }, { en: '50 to 60 km, up to 1 h', es: 'De 50 a 60 km, hasta 1 h' }, { en: 'Easier with a car', es: 'Más fácil con carro' }],
            [{ en: 'History and towns', es: 'La historia y las ciudades' }, { en: '[Puerto Plata](page:activities#puerto-plata)', es: '[Puerto Plata](page:activities#puerto-plata)' }, { en: '39 km, 50 min', es: '39 km, 50 min' }, { en: 'Tuesday to Saturday, for the museums', es: 'De martes a sábado, por los museos' }],
          ],
        } },
      ],
    },
    {
      id: 'practical',
      heading: { en: 'So that the plan works', es: 'Para que el plan salga bien' },
      body: [
        { list: [
          { en: '**Look at the forecast on the first day** and put the trip on the driest one. If it rains, here is [what to do](post:rainy-days).', es: '**Mira el pronóstico el primer día** y pon la excursión en el más seco. Si llueve, aquí tienes [qué hacer](post:rainy-days).' },
          { en: '**You don’t need a car for days 1 and 2.** The town is walkable, and for Encuentro and El Choco there are [taxis and motoconchos](page:getting-around).', es: '**Para los días 1 y 2 no hace falta carro.** El pueblo se recorre a pie, y para Encuentro y El Choco hay [taxis y motoconchos](page:getting-around).' },
          { en: '**With one or two more days,** add a second trip or go on to [Samaná](post:samana), more than three hours along the coast. In whale season, from January to March, it is worth a night there.', es: '**Si tienes uno o dos días más,** añade otra excursión o sigue hasta [Samaná](post:samana), a más de tres horas por la costa. En temporada de ballenas, de enero a marzo, vale la pena dormir allá.' },
        ] },
      ],
    },
  ],
  faqs: [
    {
      id: 'how-many-days',
      question: { en: 'How many days do you need in Cabarete?', es: '¿Cuántos días hacen falta en Cabarete?' },
      answer: {
        en: 'Three days are enough for the beach, the caves of El Choco, Playa Encuentro and one day trip. To learn kitesurfing, plan for more, because you depend on the wind.',
        es: 'Tres días bastan para la playa, las cuevas de El Choco, Playa Encuentro y una excursión. Para aprender kitesurf, calcula más, porque dependes del viento.',
      },
    },
    {
      id: 'car-in-cabarete',
      question: { en: 'Do you need a car in Cabarete?', es: '¿Hace falta carro en Cabarete?' },
      answer: {
        en: 'Not in town, which you can walk, nor to go to Sosúa or Puerto Plata, because there are guaguas and taxis. A car helps to see several beaches to the east on the same day.',
        es: 'En el pueblo no, porque se recorre a pie, ni para ir a Sosúa o a Puerto Plata, porque hay guaguas y taxis. Sí ayuda para ver varias playas del este en un mismo día.',
      },
    },
  ],
  pages: ['activities', 'excursions'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.wikivoyageCabarete, SRC.dominicanAbroad, SRC.exploras27, SRC.godrGriGri, SRC.explorasPuertoPlata, SRC.explorasSosua, SRC.osm],
};
