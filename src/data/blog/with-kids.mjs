/** with-kids.mjs — Cabarete with children: calm water, a water park, day trips and what depends on their age. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'with-kids',
  slug: { en: 'cabarete-with-kids', es: 'cabarete-con-ninos' },
  published: '2026-12-27',
  photo: 'assets/img/blog/with-kids.webp',
  topic: { en: 'Families', es: 'Familias' },
  title: { en: 'Cabarete with kids: beaches, pools and day trips', es: 'Cabarete con niños: playas, piscinas y excursiones' },
  description: {
    en: 'What to do in Cabarete with children: when and where the sea is calm, a water park nearby, day trips by age and what to watch out for on the road and the beach.',
    es: 'Qué hacer en Cabarete con niños: dónde y a qué hora el mar está tranquilo, un parque acuático cerca, excursiones según la edad y de qué cuidarse.',
  },
  h1: { en: 'Cabarete with children', es: 'Cabarete con niños' },
  answer: {
    en: 'Cabarete works well with children if you plan around the wind: go to the beach in the morning, when the water is calmest, and leave the afternoon for the pool or for watching the kites. For small children the best water is at Playa Sosúa, 14 km away, sheltered and shallow. There is a water park, Laguna SOV, between the two towns. For the waterfalls of Damajagua the minimum age is 12.',
    es: 'Cabarete funciona bien con niños si organizas el día según el viento: playa por la mañana, cuando el agua está más tranquila, y por la tarde piscina o mirar las cometas. Para los pequeños, la mejor agua es la de Playa Sosúa, a 14 km, protegida y poco profunda. Entre los dos pueblos hay un parque acuático, Laguna SOV. En los charcos de Damajagua la edad mínima es de 12 años.',
  },
  sections: [
    {
      id: 'the-beach',
      heading: { en: 'The beach: which one and when', es: 'La playa: cuál y a qué hora' },
      body: [
        { p: {
          en: 'On the [town beach](page:activities#cabarete-beach), stay in the center or on the eastern side, in front of the restaurants: there is shade and food, and the kites are far away. Arrive early. The wind comes up later in the day and the sea gets choppy.',
          es: 'En la [playa del pueblo](page:activities#cabarete-beach), quédate en el centro o en el lado este, frente a los restaurantes: hay sombra y comida, y las cometas quedan lejos. Ve temprano. Más tarde entra el viento y el mar se pica.',
        } },
        { p: {
          en: 'If your children are small or don’t swim yet, go to another beach. These three have calm, shallow water:',
          es: 'Si tus hijos son pequeños o todavía no nadan, ve a otra playa. Estas tres tienen el agua tranquila y poco profunda:',
        } },
        { list: [
          { en: '**Playa Sosúa,** 20 minutes away. It has food stalls, restrooms and a small park since the new beachfront opened in 2026. Avoid Sundays, when it is full.', es: '**Playa Sosúa,** a 20 minutos. Tiene puestos de comida, baños y un parquecito desde que se inauguró el nuevo paseo en 2026. Evita los domingos, que se llena.' },
          { en: '**Playa Caletón,** 50 minutes to the east, a small cove. You can also get there on the [boat through the mangroves](page:activities#rio-san-juan).', es: '**Playa Caletón,** 50 minutos hacia el este, una cala pequeña. También se llega en el [bote que cruza los manglares](page:activities#rio-san-juan).' },
          { en: '**Playa Diamante,** in Cabrera, almost a natural pool, for a longer day.', es: '**Playa Diamante,** en Cabrera, casi una piscina natural, para un día más largo.' },
        ] },
        { p: {
          en: 'There are more in the article about [the beaches](post:beaches).',
          es: 'Hay más en el artículo sobre [las playas](post:beaches).',
        } },
      ],
    },
    {
      id: 'by-age',
      heading: { en: 'Plans, from the easiest to the most active', es: 'Planes, del más fácil al más activo' },
      body: [
        { table: {
          caption: { en: 'What to do with children around Cabarete', es: 'Qué hacer con niños cerca de Cabarete' },
          head: [{ en: 'Plan', es: 'Plan' }, { en: 'Where', es: 'Dónde' }, { en: 'What to know', es: 'Qué saber' }],
          rows: [
            [{ en: 'Laguna SOV, water park', es: 'Laguna SOV, parque acuático' }, { en: 'Road to Sosúa, 11 km', es: 'Carretera a Sosúa, 11 km' }, { en: 'Every day, 10 AM to 6 PM. Pools, slides and a children’s area', es: 'Todos los días, de 10 AM a 6 PM. Piscinas, toboganes y zona infantil' }],
            [{ en: 'Watching the kites', es: 'Ver las cometas' }, 'Kite Beach', { en: 'In the afternoon. Keep away from the lines', es: 'Por la tarde. Lejos de las cuerdas' }],
            [{ en: 'Natura Market', es: 'Natura Market' }, { en: 'Natura Cabana', es: 'Natura Cabana' }, { en: 'First Sunday of the month, on the beach', es: 'Primer domingo del mes, en la playa' }],
            [{ en: 'Boat on Laguna Gri-Gri', es: 'Bote por la Laguna Gri-Gri' }, { en: 'Río San Juan, 50 km', es: 'Río San Juan, 50 km' }, { en: 'Birds, a cave and a swim at the end', es: 'Aves, una cueva y un baño al final' }],
            [{ en: 'The caves of El Choco', es: 'Las cuevas de El Choco' }, { en: 'Edge of town', es: 'A la orilla del pueblo' }, { en: 'Steps, wet floors and little light: not for a stroller', es: 'Escalones, suelo mojado y poca luz: no es para cochecito' }],
            [{ en: 'A first surf lesson', es: 'Una primera clase de surf' }, 'Playa Encuentro', { en: 'For children who swim well', es: 'Para niños que nadan bien' }],
            [{ en: 'The waterfalls of Damajagua', es: 'Los charcos de Damajagua' }, { en: 'Imbert, 70 km', es: 'Imbert, 70 km' }, { en: 'From 12 years. You swim in deep water', es: 'Desde los 12 años. Se nada en agua profunda' }],
          ],
        } },
        { p: {
          en: 'If they are old enough for Damajagua, read first [what each route is like](post:damajagua). The guide’s [excursions](page:excursions) pick you up at the hotel, except the catamaran.',
          es: 'Si ya tienen edad para Damajagua, lee antes [cómo es cada ruta](post:damajagua). Las [excursiones](page:excursions) de la guía te recogen en el hotel, salvo el catamarán.',
        } },
      ],
    },
    {
      id: 'animal-parks',
      heading: { en: 'Parks with animals', es: 'Parques con animales' },
      body: [
        { p: {
          en: 'You will see two advertised. Ocean World, in Cofresí, on the far side of Puerto Plata, has dolphin, sea lion and bird shows, and a slide. Monkey Jungle, between Sosúa and Cabarete, has monkeys and a zipline. In both, the animals live in captivity, and not every family likes that. The days, hours and ages we have found for Monkey Jungle do not match from one page to another, so ask before you go.',
          es: 'Verás dos anunciados. Ocean World, en Cofresí, al otro lado de Puerto Plata, tiene espectáculos de delfines, leones marinos y aves, y un tobogán. Monkey Jungle, entre Sosúa y Cabarete, tiene monos y una tirolina. En los dos los animales viven en cautiverio, y no a todas las familias les gusta. Los días, horarios y edades que hemos encontrado de Monkey Jungle cambian de una página a otra, así que pregunta antes de ir.',
        } },
      ],
    },
    {
      id: 'safety',
      heading: { en: 'What to watch out for', es: 'De qué cuidarse' },
      body: [
        { list: [
          { en: '**The sea.** Don’t count on a lifeguard. Stay close to them in the water, also where it looks calm.', es: '**El mar.** No cuentes con que haya salvavidas. Quédate cerca de ellos en el agua, también donde parece tranquila.' },
          { en: '**The main street.** Cars and motorbikes go through the middle of town. Walk along the beach when you can.', es: '**La calle principal.** Los carros y las motos pasan por medio del pueblo. Camina por la playa cuando puedas.' },
          { en: '**Transport.** Take a taxi, not a [motoconcho](page:tips#motorbikes): they rarely carry a helmet for you, let alone for a child.', es: '**El transporte.** Toma un taxi, no un [motoconcho](page:tips#motorbikes): casi nunca llevan casco para ti, y menos para un niño.' },
          { en: '**Sun, water and mosquitoes.** [Sunscreen and repellent](page:tips#sun) every day, and only bottled water.', es: '**Sol, agua y mosquitos.** [Protector y repelente](page:tips#sun) todos los días, y solo agua embotellada.' },
        ] },
        { p: {
          en: 'If someone gets sick, here are the [doctors and pharmacies](page:services).',
          es: 'Si alguien se enferma, aquí están los [médicos y farmacias](page:services).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'cabarete-good-for-families',
      question: { en: 'Is Cabarete good for families?', es: '¿Cabarete es un buen destino para familias?' },
      answer: {
        en: 'Yes, above all with children who already swim or want to try a water sport. With small children, stay near the center, use the beach in the morning and go to Playa Sosúa for calm water. If you want to be next to that calm water every day, stay in Sosúa.',
        es: 'Sí, sobre todo con niños que ya nadan o quieren probar un deporte de agua. Con niños pequeños, quédate cerca del centro, usa la playa por la mañana y ve a Playa Sosúa por el agua tranquila. Si la quieres tener al lado todos los días, alójate en Sosúa.',
      },
    },
    {
      id: 'water-park-cabarete',
      question: { en: 'Is there a water park near Cabarete?', es: '¿Hay un parque acuático cerca de Cabarete?' },
      answer: {
        en: 'Yes, Laguna SOV, on the road to Sosúa, about 11 km from Cabarete. It has pools, slides and a children’s area, and it opens every day from 10 AM to 6 PM.',
        es: 'Sí, Laguna SOV, en la carretera a Sosúa, a unos 11 km de Cabarete. Tiene piscinas, toboganes y zona infantil, y abre todos los días de 10 AM a 6 PM.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'services', key: 'link.services' }],
  sources: [SRC.lagunaSov, SRC.explorasSosua, SRC.drrBeaches, SRC.caleton, SRC.godrGriGri, SRC.exploras27, SRC.oceanWorld, SRC.monkeyJungle, SRC.cabareteKids, SRC.naturaMarket, SRC.osm],
};
