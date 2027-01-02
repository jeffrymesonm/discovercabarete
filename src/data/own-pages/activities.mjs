/**
 * activities.mjs — What the page of each activity adds to src/data/activities.mjs (see index.mjs). Those
 * that are one of the excursions are in excursions.mjs, and dancing has its page in the menu.
 * Of the prices, only those of the ranch and the Italian class are written here, as in their articles,
 * because the user asked for them. What is said of Sosúa comes from the sister guide.
 */
import { postSources } from '../blog/post-sources.mjs';

const USER = { by: 'user', checked: '2026-12-22' };

/** What the sister guide says of its own town. */
const SOSUA = { by: 'internal', note: 'discoversosua: beaches, reefs, neighborhoods', checked: '2026-12-30' };

export const ACTIVITY_PAGES = [
  {
    id: 'activities/kitesurf',
    slug: { en: 'kitesurfing-kite-beach', es: 'kitesurf-kite-beach' },
    title: { en: 'Kite Beach, Cabarete: watch the kites or learn to ride', es: 'Kite Beach, Cabarete: ver las cometas o aprender' },
    description: {
      en: 'Kite Beach in a few lines: at what time the wind comes, which months to choose, how many days a first course takes and what to ask a school before you pay.',
      es: 'Kite Beach en pocas líneas: a qué hora llega el viento, qué meses elegir, cuántos días toma un primer curso y qué preguntar a la escuela antes de pagar.',
    },
    know: [
      {
        en: '**Come after lunch.** In the morning the sea is calm. The wind usually gets up around midday and lasts until sunset.',
        es: '**Ven después del almuerzo.** Por la mañana el mar está tranquilo. El viento suele levantarse hacia el mediodía y dura hasta que se pone el sol.',
      },
      {
        en: '**To watch, sit back from the water.** Kites take off and land on the sand. Keep children away from the lines.',
        es: '**Para mirar, siéntate lejos de la orilla.** Las cometas despegan y aterrizan en la arena. Mantén a los niños lejos de las líneas.',
      },
      {
        en: '**To learn, keep five days.** A beginner course has 8 to 10 hours, and there is only class when there is wind. You have to know how to swim.',
        es: '**Para aprender, guarda cinco días.** Un curso de principiante tiene de 8 a 10 horas, y solo hay clase si hay viento. Tienes que saber nadar.',
      },
      {
        en: '**Best months:** June to August, with the steadiest wind. December to April is good too. October and November are a gamble.',
        es: '**Mejores meses:** de junio a agosto, con el viento más parejo. De diciembre a abril también es bueno. Octubre y noviembre son una lotería.',
      },
      {
        en: '**Ask the school** if the instructor is certified, how many students share a kite, and what happens with the hours you lose when the wind drops.',
        es: '**Pregunta en la escuela** si el instructor está certificado, cuántos alumnos comparten cometa y qué pasa con las horas que pierdes si se cae el viento.',
      },
      {
        en: '**Look at [your insurance](page:tips#insurance).** Not every policy covers this sport.',
        es: '**Revisa [tu seguro](page:tips#insurance).** No todas las pólizas cubren este deporte.',
      },
    ],
    posts: ['kitesurf-guide', 'kitesurfing'],
    sources: postSources('kitesurf-guide', 'kitesurfing'),
  },
  {
    id: 'activities/surf-encuentro',
    slug: { en: 'surf-playa-encuentro', es: 'surf-playa-encuentro' },
    place: 'Beach',
    title: { en: 'Playa Encuentro: how to get there, waves and lessons', es: 'Playa Encuentro: cómo llegar, olas y clases de surf' },
    description: {
      en: 'Playa Encuentro, the surf beach of Cabarete: how to get there and back, at what time to go, where beginners start and from what age children have lessons.',
      es: 'Playa Encuentro, la playa del surf en Cabarete: cómo ir y volver, a qué hora conviene, dónde empieza un principiante y desde qué edad dan clases a niños.',
    },
    know: [
      {
        en: '**Be there at dawn, or close to it.** The sea is smooth early, and by late morning the wind spoils the waves.',
        es: '**Llega al amanecer, o casi.** Temprano el mar está liso, y al final de la mañana el viento estropea las olas.',
      },
      {
        en: '**Arrange the ride back.** The beach is 6 km from town, down a dirt track off the main road. Agree with the motoconcho or the taxi on when to come for you.',
        es: '**Deja hablada la vuelta.** La playa está a 6 km del pueblo, por un camino de tierra que sale de la carretera. Acuerda con el motoconcho o el taxi a qué hora te busca.',
      },
      {
        en: '**If you are starting, take a lesson.** They last from two and a half to three and a half hours and begin on the sand. Beginners usually go to Bobo’s, the most regular wave of the five.',
        es: '**Si empiezas, toma una clase.** Duran de dos horas y media a tres y media y empiezan en la arena. Los principiantes suelen ir a Bobo’s, la ola más regular de las cinco.',
      },
      {
        en: '**Small waves from May to August,** good for learning. The big ones come from November to March.',
        es: '**Olas pequeñas de mayo a agosto,** buenas para aprender. Las grandes llegan de noviembre a marzo.',
      },
      {
        en: '**Keep your feet off the bottom.** It is reef, with sea urchins.',
        es: '**No pongas los pies en el fondo.** Es arrecife, y tiene erizos.',
      },
      {
        en: '**Children:** one of the lessons we compared takes them from 4 years old and another from 5. They have to swim well.',
        es: '**Niños:** una de las clases que comparamos los acepta desde los 4 años y otra desde los 5. Tienen que nadar bien.',
      },
    ],
    posts: ['surfing', 'beaches'],
    sources: postSources('surfing', 'beaches', 'with-kids'),
  },
  {
    id: 'activities/el-choco',
    slug: { en: 'el-choco-national-park', es: 'parque-nacional-el-choco' },
    place: 'Park',
    title: { en: 'El Choco National Park: visiting the caves with a guide', es: 'Parque Nacional El Choco: visitar las cuevas con guía' },
    description: {
      en: 'The caves of El Choco, at the edge of Cabarete: where the entrance is, how long the visit takes, what to wear, who should not go and what else is in the park.',
      es: 'Las cuevas de El Choco, a la orilla de Cabarete: dónde está la entrada, cuánto dura la visita, qué ponerte, quién no debe ir y qué más hay en el parque.',
    },
    know: [
      {
        en: '**The entrance is at the end of Callejón de la Loma,** the street that leaves from the traffic light. By motoconcho or taxi it takes a few minutes.',
        es: '**La entrada está al final del Callejón de la Loma,** la calle que sale del semáforo. En motoconcho o en taxi son unos minutos.',
      },
      {
        en: '**You go into the caves with a local guide.** Find one at the office of their association and agree on the price and the route before you walk.',
        es: '**A las cuevas se entra con un guía local.** Búscalo en la oficina de su asociación y acuerda el precio y el recorrido antes de caminar.',
      },
      {
        en: '**Closed shoes that can get wet, and a swimsuit.** In some caves you can swim in a pool of fresh water. They give you a helmet.',
        es: '**Zapatos cerrados que se puedan mojar y traje de baño.** En algunas cuevas te puedes bañar en una poza de agua dulce. El casco te lo dan.',
      },
      {
        en: '**Not with a stroller, nor if you have trouble walking.** There are steps, wet floors and little light.',
        es: '**No con cochecito, ni si te cuesta caminar.** Hay escalones, suelo mojado y poca luz.',
      },
      {
        en: '**Pay in cash,** with small bills.',
        es: '**Paga en efectivo,** con billetes pequeños.',
      },
      {
        en: '**There is more than caves.** The guides also take you by boat on the lagoon, and there are tours on horseback and by mountain bike. For birds, go early.',
        es: '**No todo son cuevas.** Los guías también te llevan en bote por la laguna, y hay recorridos a caballo y en bicicleta de montaña. Para ver aves, ve temprano.',
      },
    ],
    posts: ['el-choco', 'rainy-days', 'three-days'],
    sources: postSources('el-choco'),
  },
  {
    id: 'activities/cabarete-beach',
    slug: { en: 'cabarete-beach', es: 'playa-de-cabarete' },
    place: 'Beach',
    title: { en: 'Cabarete beach: where to swim, and at what time', es: 'Playa de Cabarete: dónde bañarse y a qué hora' },
    description: {
      en: 'The town beach of Cabarete, part by part: where people swim, where the reef and the kites begin, when the water is calm and where to sit with children.',
      es: 'La playa del pueblo de Cabarete, parte por parte: dónde se baña la gente, dónde empiezan el arrecife y las cometas, cuándo está tranquila y qué hacer con niños.',
    },
    know: [
      {
        en: '**Put your towel down in the center.** It has the widest sand, palm shade and sunbeds to rent.',
        es: '**Pon la toalla en el centro.** Es donde la arena es más ancha, y hay sombra de palmas y camastros de alquiler.',
      },
      {
        en: '**Swim before noon.** In the afternoon the wind raises small waves.',
        es: '**Báñate antes del mediodía.** Por la tarde el viento levanta olas pequeñas.',
      },
      {
        en: '**Walk west and you find the kites;** walk east and you reach La Punta, quieter, with livelier waves and the reef right in front.',
        es: '**Hacia el oeste están las cometas;** hacia el este llegas a La Punta, más tranquila, con olas más vivas y el arrecife justo enfrente.',
      },
      {
        en: '**With small children,** the calm water is in [Sosúa](page:activities/sosua), 20 minutes away.',
        es: '**Con niños pequeños,** el agua quieta está en [Sosúa](page:activities/sosua), a 20 minutos.',
      },
      {
        en: '**Don’t count on a lifeguard,** and don’t leave your bag alone. More in [our tips about the sea](page:tips#sea).',
        es: '**No cuentes con un salvavidas** ni dejes el bolso solo. Hay más en [nuestros consejos sobre el mar](page:tips#sea).',
      },
      {
        en: '**Stay for dinner.** Several [restaurants](page:eat) put their tables on the sand, and from Tuesday to Friday there is [dancing](page:dance) afterwards.',
        es: '**Quédate a cenar.** Varios [restaurantes](page:eat) ponen las mesas en la arena, y de martes a viernes después hay [baile](page:dance).',
      },
    ],
    posts: ['beaches', 'with-kids', 'three-days'],
    sources: postSources('beaches', 'with-kids'),
  },
  {
    id: 'activities/paddle-windsurf',
    slug: { en: 'paddleboard-and-windsurf', es: 'paddleboard-y-windsurf' },
    title: { en: 'Paddleboard and windsurf in Cabarete: when and where', es: 'Paddleboard y windsurf en Cabarete: cuándo y dónde' },
    description: {
      en: 'Paddleboarding and windsurfing in Cabarete Bay: why one is for the morning and the other for the afternoon, which part of the bay to use and where it began.',
      es: 'Paddleboard y windsurf en la bahía de Cabarete: por qué uno es para la mañana y el otro para la tarde, qué parte de la bahía usar y dónde empezó todo.',
    },
    know: [
      {
        en: '**Paddle early.** Mornings are usually without wind, and the reef keeps the waves out.',
        es: '**Rema temprano.** Las mañanas suelen ser sin viento, y el arrecife deja fuera las olas.',
      },
      {
        en: '**Another place to paddle is [La Boca](page:activities/la-boca),** on the flat water of the river, among mangroves.',
        es: '**Otro sitio para remar es [La Boca](page:activities/la-boca),** en el agua quieta del río, entre manglares.',
      },
      {
        en: '**Windsurf from midday on,** in the center of the bay. The western end is for the kites, and by the sand people swim.',
        es: '**El windsurf, desde el mediodía,** en el centro de la bahía. El extremo oeste es de las cometas, y junto a la arena hay gente bañándose.',
      },
      {
        en: '**It is where the town began to be known.** In December 1984 Jean Laporte, a Canadian, opened the first windsurfing school here. The kites came later.',
        es: '**Por aquí empezó la fama del pueblo.** En diciembre de 1984 el canadiense Jean Laporte abrió aquí la primera escuela de windsurf. Las cometas llegaron después.',
      },
      {
        en: '**At Easter, ask first.** Water sports in the bay usually stop for three or four days.',
        es: '**En Semana Santa, pregunta antes.** Los deportes de agua en la bahía suelen parar tres o cuatro días.',
      },
    ],
    posts: ['kitesurfing', 'kitesurf-guide', 'beaches'],
    sources: postSources('kitesurfing', 'kitesurf-guide'),
  },
  {
    id: 'activities/la-boca',
    slug: { en: 'la-boca', es: 'la-boca' },
    place: 'Beach',
    title: { en: 'La Boca, Cabarete: river, grilled fish and the road in', es: 'La Boca, Cabarete: río, pescado asado y cómo entrar' },
    description: {
      en: 'La Boca, where the Yásica river reaches the sea, 15 minutes from Cabarete: how to get in, on which day to go, where to swim and when it is better not to try.',
      es: 'La Boca, donde el río Yásica llega al mar, a 15 minutos de Cabarete: cómo entrar, qué día ir, de qué lado bañarse y cuándo es mejor no intentarlo.',
    },
    know: [
      {
        en: '**Swim in the river, not in the sea.** It is the calm side, and the one everybody uses.',
        es: '**Báñate en el río, no en el mar.** Es el lado tranquilo, y el que usa todo el mundo.',
      },
      {
        en: '**Don’t go in a low car.** The last stretch is a track of sand with puddles, even in dry weather. After rain, leave it for another day.',
        es: '**No vayas en un carro bajo.** El último tramo es un camino de arena con charcos, aunque no llueva. Después de la lluvia, déjalo para otro día.',
      },
      {
        en: '**Choose your day.** On Sunday there are families, music and food. On weekdays it is quieter.',
        es: '**Elige el día.** El domingo hay familias, música y comida. Entre semana está más tranquila.',
      },
      {
        en: '**Eat fish by the water,** and ask for its price before they put it on the grill.',
        es: '**Come pescado junto al agua,** y pregunta el precio antes de que lo pongan en la parrilla.',
      },
      {
        en: '**You can also arrive on horseback.** One of the rides of [Rancho El Contento](page:activities/horse-ranch) crosses villages, follows the beach and stops here for lunch.',
        es: '**También se llega a caballo.** Una de las rutas de [Rancho El Contento](page:activities/horse-ranch) cruza pueblos, sigue por la playa y para aquí a almorzar.',
      },
    ],
    posts: ['beaches', 'kitesurfing', 'rainy-days'],
    sources: postSources('beaches', 'rainy-days', 'horse-ranch'),
  },
  {
    id: 'activities/natura-market',
    slug: { en: 'natura-market', es: 'natura-market' },
    title: { en: 'Natura Market, Cabarete: the first Sunday of the month', es: 'Natura Market, Cabarete: el primer domingo del mes' },
    description: {
      en: 'Natura Market, the monthly market on the beach of Natura Cabana, near Cabarete: which Sunday it is, from what time to what time and what you can buy there.',
      es: 'Natura Market, el mercado mensual en la playa de Natura Cabana, cerca de Cabarete: qué domingo es, de qué hora a qué hora y qué se puede comprar.',
    },
    know: [
      {
        en: '**Look at the calendar.** It is only on the first Sunday of each month, from 10:30 AM to 3 PM.',
        es: '**Mira el calendario.** Es solo el primer domingo de cada mes, de 10:30 AM a 3 PM.',
      },
      {
        en: '**Look for something to take home.** Honey, soap and sauces travel well, and you can ask the person who made them.',
        es: '**Busca algo para llevarte a casa.** La miel, los jabones y las salsas aguantan bien el viaje, y puedes preguntarle a quien los hizo.',
      },
      {
        en: '**It goes well with children.** The stalls are on the beach, so they can play on the sand while you look.',
        es: '**Va bien con niños.** Los puestos están en la playa, así que pueden jugar en la arena mientras miras.',
      },
      {
        en: '**Is it another Sunday?** That is the day [La Boca](page:activities/la-boca) fills up with Dominican families.',
        es: '**¿Es otro domingo?** Ese día [La Boca](page:activities/la-boca) se llena de familias dominicanas.',
      },
    ],
    posts: ['with-kids'],
    sources: postSources('with-kids'),
  },
  {
    id: 'activities/sosua',
    slug: { en: 'sosua', es: 'sosua' },
    title: { en: 'Sosúa from Cabarete: calm water, snorkel and sunset', es: 'Sosúa desde Cabarete: agua quieta, snorkel y atardecer' },
    description: {
      en: 'Half a day in Sosúa from Cabarete: how to get there by guagua or carrito, where to go in with a mask, which days are crowded and how to end at Playa Alicia.',
      es: 'Medio día en Sosúa desde Cabarete: cómo ir en guagua o en carrito, por dónde entrar con la máscara, qué días se llena y cómo terminar en Playa Alicia.',
    },
    know: [
      {
        en: '**Take a guagua or a carrito** toward Sosúa from the main road. It is 14 km. If you stay until dark, come back by [taxi](page:getting-around#taxi).',
        es: '**Toma una guagua o un carrito** hacia Sosúa en la carretera. Son 14 km. Si te quedas hasta la noche, vuelve en [taxi](page:getting-around#taxi).',
      },
      {
        en: '**To snorkel, go to the eastern end of Playa Sosúa,** by the rocks. There are masks for rent on the sand. The reef is about 100 meters out, for people who swim well.',
        es: '**Para el snorkel, ve al extremo este de Playa Sosúa,** junto a las rocas. En la arena alquilan máscaras. El arrecife está a unos 100 metros, para quien nada bien.',
      },
      {
        en: '**Avoid Sundays** if you don’t like crowds.',
        es: '**Evita los domingos** si no te gusta el gentío.',
      },
      {
        en: '**Playa Alicia has the sunset and hardly anything else.** You go down a long staircase. Take water.',
        es: '**Playa Alicia tiene el atardecer y poco más.** Se baja por una escalera larga. Lleva agua.',
      },
      {
        en: '**Traveling with children?** On the way is Laguna SOV, a water park that opens every day from 10 AM to 6 PM.',
        es: '**¿Vas con niños?** De camino está Laguna SOV, un parque acuático que abre todos los días de 10 AM a 6 PM.',
      },
      {
        en: '**We have a guide to that town too:** [Discover Sosúa](https://discoversosua.com/), with its restaurants, its live music and its history.',
        es: '**También tenemos una guía de ese pueblo:** [Discover Sosúa](https://discoversosua.com/es/), con sus restaurantes, su música en vivo y su historia.',
      },
    ],
    posts: ['beaches', 'with-kids', 'transport'],
    sources: [SOSUA, ...postSources('beaches', 'with-kids', 'transport')],
  },
  {
    id: 'activities/rio-san-juan',
    slug: { en: 'laguna-gri-gri-playa-caleton', es: 'laguna-gri-gri-playa-caleton' },
    place: 'TouristAttraction',
    title: { en: 'Laguna Gri-Gri and Playa Caletón from Cabarete', es: 'Laguna Gri-Gri y Playa Caletón desde Cabarete' },
    description: {
      en: 'How to spend a day in Río San Juan from Cabarete: the guagua or the car, the boat among the mangroves, the cove for children and another beach nearby.',
      es: 'Cómo pasar un día en Río San Juan desde Cabarete: la guagua o el carro, el bote entre los manglares, la cala para los niños y otra playa que queda cerca.',
    },
    know: [
      {
        en: '**You can go without a car.** Guaguas going east pass along the main road and take you to Río San Juan, 50 km away. Come back in daylight.',
        es: '**Puedes ir sin carro.** Las guaguas que van hacia el este pasan por la carretera y te dejan en Río San Juan, a 50 km. Vuelve con luz de día.',
      },
      {
        en: '**Fix the price of the boat on land,** for the whole boat or per person, and ask how long you can stay at the beach.',
        es: '**Cierra el precio del bote en tierra,** por el bote entero o por persona, y pregunta cuánto tiempo pueden quedarse en la playa.',
      },
      {
        en: '**Playa Caletón is good for small children:** shallow, without waves. It is also small, so it does not take many people to fill it.',
        es: '**Playa Caletón es buena para niños pequeños:** bajita y sin olas. También es pequeña, así que se llena con poca gente.',
      },
      {
        en: '**With a car, go on to [Playa Grande](page:activities/laguna-dudu-playa-grande),** 10 km farther, and eat seafood there.',
        es: '**Con carro, sigue hasta [Playa Grande](page:activities/laguna-dudu-playa-grande),** 10 km más allá, y come mariscos allí.',
      },
    ],
    posts: ['beaches', 'with-kids', 'three-days'],
    sources: postSources('beaches', 'with-kids', 'transport'),
  },
  {
    id: 'activities/dance-classes',
    slug: { en: 'bachata-classes', es: 'clases-de-bachata' },
    title: { en: 'Private bachata, salsa and merengue classes in Cabarete', es: 'Clases privadas de bachata, salsa y merengue en Cabarete' },
    description: {
      en: 'Learn bachata, salsa or merengue in Cabarete with a Dominican teacher: how to arrange the class, which dance to start with and where to use it that same night.',
      es: 'Aprende bachata, salsa o merengue en Cabarete con un instructor dominicano: cómo acordar la clase, por cuál baile empezar y dónde usarlo esa misma noche.',
    },
    know: [
      {
        en: '**Write to the teacher first.** On his site you will find the prices and the button to his WhatsApp.',
        es: '**Escríbele primero al instructor.** En su web están los precios y el botón de su WhatsApp.',
      },
      {
        en: '**Merengue is learned in a few minutes:** it is like marching. Bachata has a count of eight, with a tap of the hip, and takes a little longer.',
        es: '**El merengue se aprende en unos minutos:** es como marchar. La bachata va en ocho tiempos, con un toque de cadera, y toma un poco más.',
      },
      {
        en: '**Put the class before a dance night.** On Tuesday it is at Ojo Club, on Wednesday and Thursday at Novus Beach and on Friday at Ultra Infinity: [the week, night by night](page:dance).',
        es: '**Pon la clase antes de una noche de baile.** El martes es en Ojo Club, el miércoles y el jueves en Novus Beach y el viernes en Ultra Infinity: [la semana, noche por noche](page:dance).',
      },
      {
        en: '**It is a good plan for rain,** or for a morning with no wind and no waves.',
        es: '**Es un buen plan para la lluvia,** o para una mañana sin viento y sin olas.',
      },
    ],
    posts: ['merengue-bachata', 'rainy-days'],
    sources: [{ by: 'user', checked: '2026-12-23' }, ...postSources('merengue-bachata', 'rainy-days')],
  },
  {
    id: 'activities/italian-cooking',
    slug: { en: 'italian-cooking-casa-padura', es: 'cocina-italiana-casa-padura' },
    title: { en: 'Casa Padura, Cabarete: cook Italian food and eat it', es: 'Casa Padura, Cabarete: cocina italiana y a la mesa' },
    description: {
      en: 'The Italian cooking class of Casa Padura, in Cabarete: what the price covers, when the next one is, where you meet and how to keep a place at the table.',
      es: 'La clase de cocina italiana de Casa Padura, en Cabarete: qué cubre el precio, cuándo es la próxima, dónde se hace y cómo apartar tu sitio en la mesa.',
    },
    know: [
      {
        en: '**There is no calendar.** Elsa announces each class on [Casa Padura’s Instagram](https://www.instagram.com/casapaduracabarete/), so look there first.',
        es: '**No hay calendario.** Elsa anuncia cada clase en [el Instagram de Casa Padura](https://www.instagram.com/casapaduracabarete/), así que mira ahí primero.',
      },
      {
        en: '**You can come alone.** There are from 12 to 30 people at the table, and no one expects you to know how to cook.',
        es: '**Puedes ir sin compañía.** En la mesa hay de 12 a 30 personas, y nadie espera que sepas cocinar.',
      },
      {
        en: '**You only bring yourself.** The board, the apron and the ingredients are waiting for you. The RD$2,500 also cover the meal, a glass of wine and dessert.',
        es: '**No tienes que llevar nada.** La tabla, el delantal y los ingredientes te esperan. Los RD$2,500 cubren también la comida, una copa de vino y el postre.',
      },
      {
        en: '**Ask where it is.** Most are at her house, but she also teaches at Playa Encuentro.',
        es: '**Pregunta dónde es.** La mayoría son en su casa, pero también da clases en Playa Encuentro.',
      },
      {
        en: '**What you make changes:** ravioli, fettuccine, farfalle and, some days, pizza.',
        es: '**Lo que se prepara cambia:** ravioli, fettuccine, farfalle y, algunos días, pizza.',
      },
    ],
    posts: ['italian-cooking', 'rainy-days'],
    sources: postSources('italian-cooking'),
  },
  {
    id: 'activities/horse-ranch',
    slug: { en: 'rancho-el-contento', es: 'rancho-el-contento' },
    title: { en: 'Rancho El Contento, near Cabarete: how to choose a ride', es: 'Rancho El Contento, cerca de Cabarete: qué ruta elegir' },
    description: {
      en: 'Rancho El Contento from Cabarete: the ride for each level and age, what the pickup costs, how to pay and until when you can cancel without being charged.',
      es: 'Rancho El Contento desde Cabarete: la ruta para cada nivel y edad, cuánto cuesta que te recojan, cómo se paga y hasta cuándo se puede cancelar sin cargo.',
    },
    know: [
      {
        en: '**First time on a horse, or with children:** the two-hour mountain and river ride, for US$50. Nobody gallops.',
        es: '**Primera vez a caballo, o con niños:** la ruta de dos horas por montaña y río, por US$50. Nadie galopa.',
      },
      {
        en: '**If what you want is the beach,** there are rides of an hour, of half a day and one with lunch at [La Boca](page:activities/la-boca). They start from another place, not from the ranch.',
        es: '**Si lo que quieres es playa,** hay rutas de una hora, de medio día y una con almuerzo en [La Boca](page:activities/la-boca). Salen de otro punto, no del rancho.',
      },
      {
        en: '**If you ride well,** look at the long ones: the full day in the mountains and the one with the waterfall. [The table with the seven](post:horse-ranch).',
        es: '**Si montas bien,** mira las largas: el día entero en la montaña y la de la cascada. [La tabla con las siete](post:horse-ranch).',
      },
      {
        en: '**Pickup:** US$10 per person from Cabarete and US$15 from Playa Encuentro or Perla Marina, from two people.',
        es: '**Recogida:** US$10 por persona desde Cabarete y US$15 desde Playa Encuentro o Perla Marina, a partir de dos personas.',
      },
      {
        en: '**Only cash,** in dollars, pesos or euros. And there is a weight limit: 105 kg (230 lb).',
        es: '**Solo efectivo,** en dólares, pesos o euros. Y hay un límite de peso: 105 kg (230 libras).',
      },
      {
        en: '**A change of plans costs nothing if you say so the day before.** With less than 24 hours you pay half, and in the last two hours all of it.',
        es: '**Cambiar de planes no cuesta nada si avisas el día antes.** Con menos de 24 horas pagas la mitad, y en las últimas dos horas, todo.',
      },
      {
        en: '**Ask about helmets and the minimum age,** because their site does not mention them.',
        es: '**Pregunta por los cascos y la edad mínima,** porque su web no los menciona.',
      },
    ],
    posts: ['horse-ranch', 'with-kids'],
    sources: postSources('horse-ranch'),
  },
  {
    id: 'activities/dominican-cooking',
    slug: { en: 'dominican-cooking', es: 'cocina-dominicana' },
    title: { en: 'Dominican cooking in Cabarete: the class is on its way', es: 'Cocina dominicana en Cabarete: la clase viene en camino' },
    description: {
      en: 'A class to cook Dominican food in Cabarete, which can’t be booked yet. Until it opens: where to eat mofongo and yaroa, and a cooking class that is open now.',
      es: 'Una clase de cocina dominicana en Cabarete, que aún no se puede reservar. Hasta que abra: dónde comer mofongo y yaroa, y una clase que ya está abierta.',
    },
    know: [
      {
        en: '**Try mofongo,** mashed fried plantain, at [Mojito Bar](page:eat#mojito-bar), on the beach.',
        es: '**Prueba el mofongo,** plátano frito y majado, en [Mojito Bar](page:eat#mojito-bar), en la playa.',
      },
      {
        en: '**After dancing, a yaroa.** It is the street food of the night, and it is served at [Tony Yaroa](page:eat#tony-yaroa).',
        es: '**Después de bailar, una yaroa.** Es la comida callejera de la noche, y la sirven en [Tony Yaroa](page:eat#tony-yaroa).',
      },
      {
        en: '**You want to cook now?** Elsa teaches [fresh pasta at Casa Padura](page:activities/italian-cooking), and you eat together at the end.',
        es: '**¿Quieres cocinar ya?** Elsa enseña a hacer [pasta fresca en Casa Padura](page:activities/italian-cooking), y al final comen juntos.',
      },
    ],
    posts: ['italian-cooking'],
    sources: [USER, ...postSources('italian-cooking')],
  },
  {
    id: 'activities/neighborhood-tour',
    slug: { en: 'neighborhood-tour', es: 'tour-por-el-barrio' },
    title: { en: 'Cabarete neighborhood tour: what to see until it opens', es: 'Tour por un barrio de Cabarete: qué ver hasta que abra' },
    description: {
      en: 'A tour of a Cabarete neighborhood beyond the beach, which can’t be booked yet. In the meantime, how to see daily life in town and the story behind the place.',
      es: 'Un tour por un barrio de Cabarete más allá de la playa, que aún no se puede reservar. Mientras, cómo ver la vida diaria del pueblo y la historia que hay detrás.',
    },
    know: [
      {
        en: '**Ride a guagua.** It is where people of the town sit next to you, with their shopping and the music on. [How it works](post:transport).',
        es: '**Súbete a una guagua.** Ahí va la gente del pueblo a tu lado, con las compras y la música puesta. [Cómo funciona](post:transport).',
      },
      {
        en: '**Know where you are.** Cabarete began in the 1830s with a family from Florida and people it had enslaved, and for decades the village spoke English. [The whole story](post:history).',
        es: '**Conoce dónde estás.** Cabarete empezó en los años 1830 con una familia de Florida y personas que había esclavizado, y durante décadas aquí se habló inglés. [La historia completa](post:history).',
      },
      {
        en: '**Spend a Sunday at [La Boca](page:activities/la-boca),** where Dominican families go to bathe in the river and eat fish.',
        es: '**Pasa un domingo en [La Boca](page:activities/la-boca),** adonde van las familias dominicanas a bañarse en el río y a comer pescado.',
      },
    ],
    posts: ['history', 'transport'],
    sources: [USER, ...postSources('history', 'transport', 'beaches')],
  },
  {
    id: 'activities/laguna-dudu-playa-grande',
    slug: { en: 'laguna-dudu-playa-grande', es: 'laguna-dudu-playa-grande' },
    place: 'TouristAttraction',
    title: { en: 'Playa Grande and Laguna Dudú from Cabarete by car', es: 'Playa Grande y Laguna Dudú desde Cabarete en carro' },
    description: {
      en: 'From Cabarete to Playa Grande and Laguna Dudú in one day: the kilometers, in what order to go, which beach to keep away from and a cove that is like a pool.',
      es: 'De Cabarete a Playa Grande y la Laguna Dudú en un día: los kilómetros, en qué orden ir, de qué playa cuidarse y una cala que parece una piscina.',
    },
    know: [
      {
        en: '**Start with the farthest.** Go straight to the lagoon, at 78 km, and stop at Playa Grande, at 60 km, on the way back.',
        es: '**Empieza por lo más lejos.** Ve directo a la laguna, a 78 km, y para en Playa Grande, a 60 km, al volver.',
      },
      {
        en: '**It is a trip for a car or a taxi,** because the two stops are 18 km apart. Agree with the taxi on the whole day before you leave.',
        es: '**Es un viaje para hacer en carro o en taxi,** porque entre las dos paradas hay 18 km. Con el taxi, acuerda el día entero antes de salir.',
      },
      {
        en: '**In winter, stay close to the shore** at Playa Grande: there is undertow. Next to it, Playa Preciosa has a strong current, no shade and no food.',
        es: '**En invierno, no te alejes de la orilla** en Playa Grande: hay resaca. Al lado, Playa Preciosa tiene una corriente fuerte, y ni sombra ni comida.',
      },
      {
        en: '**With children, look for Playa Diamante,** also in Cabrera. The sea comes in through a narrow opening and stays shallow for a long way.',
        es: '**Con niños, busca Playa Diamante,** también en Cabrera. El mar entra por una abertura estrecha y sigue bajito un buen trecho.',
      },
      {
        en: '**Ask at the lagoon what the entrance covers,** before you get on the zipline or into a kayak.',
        es: '**Pregunta en la laguna qué cubre la entrada,** antes de subirte a la tirolina o a un kayak.',
      },
    ],
    posts: ['beaches', 'samana'],
    sources: [USER, { url: 'https://www.godominicanrepublic.com/things-to-do/laguna-dudu', checked: '2026-12-20' }, ...postSources('beaches', 'samana')],
  },
  {
    id: 'activities/whale-watching',
    slug: { en: 'humpback-whales-samana', es: 'ballenas-jorobadas-samana' },
    title: { en: 'Whales in Samaná from Cabarete: when and how to go', es: 'Ballenas en Samaná desde Cabarete: cuándo y cómo ir' },
    description: {
      en: 'Going from Cabarete to see the humpback whales of Samaná Bay: the three months of the season, the road, the early guagua and why to stay there overnight.',
      es: 'Ir desde Cabarete a ver las ballenas jorobadas de la bahía de Samaná: los tres meses de la temporada, la carretera, la guagua temprana y por qué dormir allí.',
    },
    know: [
      {
        en: '**January, February and March.** Outside those months the whales are somewhere else.',
        es: '**Enero, febrero y marzo.** Fuera de esos meses las ballenas están en otra parte.',
      },
      {
        en: '**Sleep in Samaná the night before.** From Cabarete there are 166 km, some 3 hours 40 minutes by car without stops. There and back in one day means seven hours or more on the road.',
        es: '**Duerme en Samaná la noche antes.** Desde Cabarete son 166 km, unas 3 horas y 40 minutos en carro sin paradas. Ir y volver el mismo día son siete horas o más de carretera.',
      },
      {
        en: '**By guagua,** take the one that passes at about 6:30 in the morning, across from Janet’s Supermarket. If it is full, there is another at around 2 PM. [Times and changes](post:samana).',
        es: '**En guagua,** toma la que pasa hacia las 6:30 de la mañana, frente a Janet’s Supermarket. Si va llena, hay otra hacia las 2 PM. [Horarios y cambios](post:samana).',
      },
      {
        en: '**Use the trip for the beaches too:** Playa Rincón, Las Terrenas and the island of Cayo Levantado, in the same bay as the whales.',
        es: '**Aprovecha el viaje para las playas:** Playa Rincón, Las Terrenas y el islote de Cayo Levantado, en la misma bahía de las ballenas.',
      },
    ],
    posts: ['samana'],
    sources: [USER, { url: 'https://www.godominicanrepublic.com/destinations/samana', checked: '2026-12-20' }, ...postSources('samana')],
  },
];
