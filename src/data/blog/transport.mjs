/** transport.mjs — How to use public transport in Cabarete: carritos, guaguas, motoconchos. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'transport',
  slug: { en: 'public-transport-in-cabarete', es: 'transporte-publico-en-cabarete' },
  published: '2026-12-22',
  photo: 'assets/img/blog/public-transport.webp',
  topic: { en: 'Getting around', es: 'Cómo moverse' },
  title: { en: 'Public transport in Cabarete, step by step', es: 'Transporte público en Cabarete, paso a paso' },
  description: {
    en: 'How to go from Cabarete to Sosúa, Puerto Plata or Playa Encuentro by carrito, guagua or motoconcho: where to stand, what to say, how to pay and when not to.',
    es: 'Cómo ir de Cabarete a Sosúa, Puerto Plata o Playa Encuentro en carrito, guagua o motoconcho: dónde pararte, qué decir, cómo pagar y cuándo no usarlos.',
  },
  h1: { en: 'How to use public transport in Cabarete', es: 'Cómo usar el transporte público en Cabarete' },
  answer: {
    en: 'Cabarete has one main road, and everything runs along it. Shared cars (carritos) and vans (guaguas) go west to Sosúa and Puerto Plata and east to Río San Juan: raise your hand, say where you are going and pay in pesos with small bills. For a short ride or a beach off the road, take a motoconcho and agree on the price first. After dark, go by taxi.',
    es: 'Cabarete tiene una calle principal y todo pasa por ella. Los carros compartidos (carritos) y las guaguas van hacia el oeste, a Sosúa y Puerto Plata, y hacia el este, a Río San Juan: levanta la mano, di adónde vas y paga en pesos con billetes pequeños. Para un trayecto corto o una playa fuera de la carretera, toma un motoconcho y acuerda el precio antes. De noche, ve en taxi.',
  },
  sections: [
    {
      id: 'where-to',
      heading: { en: 'Where you are going decides it', es: 'Depende de adónde vayas' },
      body: [
        { table: {
          caption: { en: 'What to take from Cabarete', es: 'Qué tomar desde Cabarete' },
          head: [{ en: 'You are going to', es: 'Vas a' }, { en: 'Take', es: 'Toma' }, { en: 'Good to know', es: 'Conviene saber' }],
          rows: [
            ['Kite Beach', { en: 'Your feet, or a motoconcho', es: 'A pie o en motoconcho' }, { en: 'You can also walk along the beach', es: 'También se llega caminando por la playa' }],
            ['Playa Encuentro', { en: 'A motoconcho or a taxi', es: 'Motoconcho o taxi' }, { en: 'It is off the main road: arrange the ride back', es: 'Está fuera de la carretera: acuerda también la vuelta' }],
            ['Sosúa', { en: 'A carrito or a guagua', es: 'Carrito o guagua' }, { en: 'About 20 minutes', es: 'Unos 20 minutos' }],
            ['Puerto Plata', { en: 'A guagua', es: 'Guagua' }, { en: 'The route goes past the airport road', es: 'La ruta pasa por la entrada del aeropuerto' }],
            ['Río San Juan', { en: 'A guagua going east', es: 'Guagua hacia el este' }, { en: 'About 50 km along the coast', es: 'Unos 50 km por la costa' }],
            ['Samaná', { en: 'A guagua, twice a day', es: 'Guagua, dos veces al día' }, { en: '[Times and stop](post:samana)', es: '[Horas y parada](post:samana)' }],
          ],
        } },
        { p: {
          en: 'For a day out you may not need any of these: four of the guide’s [excursions](page:excursions) pick you up at your hotel and take you back.',
          es: 'Para un paseo de un día quizá no necesites ninguno: cuatro de las [excursiones](page:excursions) de la guía te recogen en el hotel y te llevan de vuelta.',
        } },
      ],
    },
    {
      id: 'carrito-or-guagua',
      heading: { en: 'Carrito or guagua?', es: '¿Carrito o guagua?' },
      body: [
        { p: {
          en: 'A carrito is a private-looking car, often an old Toyota Corolla, with a sign on the roof. It honks as it goes by, takes six passengers, four in the back and two in the front, and makes few stops. A guagua is a van with its route on the windshield and a young man at the door who calls out the destination and collects the fares. It stops more, and it has more room for a suitcase or a board bag.',
          es: 'El carrito parece un carro particular, a menudo un Toyota Corolla viejo, con un letrero en el techo. Toca bocina al pasar, lleva seis pasajeros, cuatro atrás y dos delante, y para poco. La guagua es una van con la ruta en el parabrisas y un muchacho en la puerta que grita el destino y cobra. Para más, y tiene más espacio para una maleta o una bolsa de tablas.',
        } },
        { p: {
          en: 'If one goes past without stopping, it is full. Wait a couple of minutes for the next. See [the fare of each ride](page:getting-around#route).',
          es: 'Si pasa de largo, es que va llena. Espera un par de minutos a la siguiente. Mira [el precio de cada trayecto](page:getting-around#route).',
        } },
      ],
    },
    {
      id: 'your-first-ride',
      heading: { en: 'Your first ride', es: 'Tu primer viaje' },
      body: [
        { steps: [
          { en: '**Stand on the correct side of the road.** If in doubt, ask anyone: “¿Para Sosúa es aquí?” (is it here for Sosúa?).', es: '**Párate en el lado correcto.** Si dudas, pregunta a cualquiera: “¿Para Sosúa es aquí?”.' },
          { en: '**Raise your hand** when you see one coming and say the name of your stop.', es: '**Levanta la mano** cuando veas venir uno y di el nombre de tu parada.' },
          { en: '**Greet people as you get in.** “Buenas” is enough.', es: '**Saluda al subir.** Con “buenas” basta.' },
          { en: '**Pay with small bills** and wait for your change. If you don’t know the fare, ask another passenger.', es: '**Paga con billetes pequeños** y espera tu devuelta. Si no sabes cuánto es, pregúntale a otro pasajero.' },
          { en: '**Say “déjeme aquí”** when you are close to your stop, and look out for motorbikes as you get off.', es: '**Di “déjeme aquí”** cuando estés cerca, y mira que no venga una moto al bajarte.' },
        ] },
      ],
    },
    {
      id: 'motoconchos',
      heading: { en: 'Motoconchos', es: 'Motoconchos' },
      body: [
        { p: {
          en: 'The main stands are in front of Janet’s Supermarket, at the entrance to Callejón de la Loma, at Kite Beach and at the entrance to La Ciénaga. Choose a driver with a permit, who has not been drinking, and settle the price before you get on. It goes up after dark.',
          es: 'Las paradas principales están frente al supermercado Janet’s, a la entrada del Callejón de la Loma, en Kite Beach y a la entrada de La Ciénaga. Elige un chofer con permiso y que no haya bebido, y acuerda el precio antes de montarte. De noche sube.',
        } },
        { p: {
          en: 'Get off on the left side, away from the hot muffler. If you find a driver you trust, ask for their number and call the same one each time. And ask for a helmet: [this is the ride with the most risk](page:tips#motorbikes).',
          es: 'Bájate por la izquierda, lejos del mofle caliente. Si das con un chofer de confianza, pídele el número y llama siempre al mismo. Y pide un casco: [es el transporte con más riesgo](page:tips#motorbikes).',
        } },
      ],
    },
    {
      id: 'far',
      heading: { en: 'To Santiago or Santo Domingo', es: 'A Santiago o Santo Domingo' },
      body: [
        { p: {
          en: 'The large buses do not leave from Cabarete. Take a carrito, guagua or taxi to Sosúa and board Caribe Tours or Metro there. See [the times and fares from Sosúa](page:getting-around#buses).',
          es: 'Los autobuses grandes no salen de Cabarete. Ve a Sosúa en carrito, guagua o taxi y toma allí Caribe Tours o Metro. Mira [los horarios y precios desde Sosúa](page:getting-around#buses).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'until-what-time-guaguas',
      question: { en: 'Until what time do guaguas run in Cabarete?', es: '¿Hasta qué hora hay guaguas en Cabarete?' },
      answer: {
        en: 'They start early in the morning. How late they run depends on the day, and some drivers stop when it gets dark, so don’t count on one for the way back at night: take a registered taxi.',
        es: 'Empiezan temprano en la mañana. Hasta qué hora siguen depende del día, y algunos choferes paran al oscurecer, así que no cuentes con una para volver de noche: toma un taxi registrado.',
      },
    },
    {
      id: 'cabarete-airport-public-transport',
      question: { en: 'Can I get from Puerto Plata airport to Cabarete by public transport?', es: '¿Se puede ir del aeropuerto de Puerto Plata a Cabarete en transporte público?' },
      answer: {
        en: 'Yes, from the main road outside the airport, with a guagua or carrito toward Sosúa and Cabarete. With luggage, or if you land in the evening, a taxi is worth it: it takes 20 to 30 minutes.',
        es: 'Sí, desde la carretera principal, fuera del aeropuerto, con una guagua o un carrito hacia Sosúa y Cabarete. Con equipaje, o si llegas al anochecer, vale la pena el taxi: son entre 20 y 30 minutos.',
      },
    },
    {
      id: 'get-off-guagua',
      question: { en: 'What do I say to get off a guagua?', es: '¿Qué se dice para bajarse de una guagua?' },
      answer: {
        en: '“Déjeme aquí, por favor”, which means “let me off here, please”. Say it loud enough for the driver to hear over the music.',
        es: '“Déjeme aquí, por favor”, con voz suficiente para que el chofer te oiga por encima de la música.',
      },
    },
  ],
  pages: ['getting-around', 'tips'],
  next: [{ page: 'getting-around', key: 'link.gettingAround' }, { page: 'tips', key: 'link.tips' }],
  sources: [SRC.user, SRC.condos, SRC.cabareteMove, SRC.wikivoyageCabarete, SRC.wikivoyageSosua],
};
