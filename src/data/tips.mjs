/**
 * tips.mjs — Practical tips for visitors, in the groups the page shows them, each with its sources,
 * and the "Useful websites" block that stays empty (and hidden) until the user sends the pages to
 * recommend.
 *
 * Entry rules, health and safety come from official pages (the Dominican tourism ministry, the
 * British and Canadian governments, the CDC). A tip with a `link` sends the visitor to the official
 * page where the thing is done or kept up to date; rules that change often are not copied here.
 */

const MILEHACKER = { url: 'https://www.milehacker.com/travel/dominican-republic/north-coast/cabarete/getting-around-cabarete-public-transport-taxis-car/', checked: '2026-12-20' };
const HOSTELWORLD = { url: 'https://www.hostelworld.com/blog/?p=1306807', checked: '2026-12-20' };
const GODR_ENTRY = { url: 'https://www.godominicanrepublic.com/travel/entry-requirements', checked: '2026-12-22' };
const GODR_TIPS = { url: 'https://www.godominicanrepublic.com/travel/travel-tips', checked: '2026-12-22' };
const GODR_CABARETE = { url: 'https://www.godominicanrepublic.com/destinations/cabarete', checked: '2026-12-22' };
const GODR_WIND = { url: 'https://www.godominicanrepublic.com/blog/post/why-cabarete-is-the-surf-and-wind-city', checked: '2026-12-22' };
const EXTREME = { url: 'https://extremehotels.com/cabarete-airport-transport/', checked: '2026-12-22' };
const UK_SAFETY = { url: 'https://www.gov.uk/foreign-travel-advice/dominican-republic/safety-and-security', checked: '2026-12-22' };
const UK_HEALTH = { url: 'https://www.gov.uk/foreign-travel-advice/dominican-republic/health', checked: '2026-12-22' };
const CANADA = { url: 'https://travel.gc.ca/destinations/dominican-republic', checked: '2026-12-22' };
const CDC = { url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/dominican-republic', checked: '2026-12-22' };
/** Monthly rainfall of Puerto Plata, 1991-2020: June to September 55-90 mm, November 260 mm. */
const CLIMATE = { url: 'https://www.climatestotravel.com/climate/dominican-republic', checked: '2026-12-22' };
/** The tourist police itself: it took back the name POLITUR in May 2021 (Police Law 590-16). */
const POLITUR = { url: 'https://politur.gob.do/', checked: '2026-12-22' };
/** The regional 911 center, which names Cabarete among the towns it covers. */
const PRESIDENCY_911 = { url: 'https://presidencia.gob.do/noticias/presidente-abinader-inaugura-centro-de-operaciones-tecnologicas-del-sistema-9-1-1', checked: '2026-12-22' };
/** The bank with the lowest fee comes from the user; Google Maps shows that its branch is open. */
const LOWEST_FEE = [{ by: 'user', checked: '2026-12-27' }, { url: 'https://www.google.com/maps/search/?api=1&query=Scotiabank%20Cabarete', checked: '2026-12-27' }];

/** Groups, in page order. Their headings are the tips.group.* strings. */
export const TIP_GROUPS = ['before', 'money', 'health', 'safety'];

export const TIPS = [
  {
    id: 'e-ticket',
    group: 'before',
    title: { en: 'Fill in the free e-ticket', es: 'Llena el e-ticket, que es gratis' },
    body: {
      en: 'Everyone who enters or leaves the country on a commercial flight has to fill in this online form, and it is free. Do it before you go to the airport, because the airline asks for it, and save the QR codes for arrival and departure.',
      es: 'Toda persona que entra o sale del país en un vuelo comercial tiene que llenar este formulario en línea, y es gratis. Hazlo antes de ir al aeropuerto, porque la aerolínea lo pide, y guarda los códigos QR de llegada y de salida.',
    },
    link: { url: 'https://eticket.migracion.gob.do', label: { en: 'Official e-ticket form', es: 'Formulario oficial del e-ticket' } },
    sources: [GODR_ENTRY],
  },
  {
    id: 'passport',
    group: 'before',
    title: { en: 'Passport, visa and length of stay', es: 'Pasaporte, visa y estadía' },
    body: {
      en: 'Visitors from the United States, Canada, the United Kingdom, the European Union and many other countries need no visa. You do need a return ticket, and if you stay more than 30 days you pay an extra fee when you leave. Check on the official page how long your passport has to be valid.',
      es: 'Quienes vienen de Estados Unidos, Canadá, Reino Unido, la Unión Europea y muchos otros países no necesitan visa. Sí necesitas un boleto de regreso, y si te quedas más de 30 días pagas un cargo extra al salir. Mira en la página oficial cuánta vigencia debe tener tu pasaporte.',
    },
    link: { url: 'https://www.godominicanrepublic.com/travel/entry-requirements', label: { en: 'Official entry requirements', es: 'Requisitos oficiales de entrada' } },
    sources: [GODR_ENTRY],
  },
  {
    id: 'airport',
    group: 'before',
    title: { en: 'The closest airport', es: 'El aeropuerto más cercano' },
    body: {
      en: 'Puerto Plata (POP) is the closest, 20 to 30 minutes by car. The drive from Santiago (STI) takes about an hour and 45 minutes, from Santo Domingo (SDQ) about 4 hours and from Punta Cana (PUJ) about 5 and a half.',
      es: 'El de Puerto Plata (POP) es el más cercano, a entre 20 y 30 minutos en carro. Desde Santiago (STI) el viaje toma cerca de una hora y 45 minutos, desde Santo Domingo (SDQ) unas 4 horas y desde Punta Cana (PUJ) unas 5 y media.',
    },
    sources: [GODR_CABARETE, EXTREME],
  },
  {
    id: 'insurance',
    group: 'before',
    title: { en: 'Travel insurance', es: 'Seguro de viaje' },
    body: {
      en: 'Get insurance that covers medical care and the sports you plan to do, such as kitesurfing or surfing. Private hospitals and doctors may ask you to pay up front.',
      es: 'Contrata un seguro que cubra la atención médica y los deportes que piensas hacer, como kitesurf o surf. Los hospitales y médicos privados pueden pedirte el pago por adelantado.',
    },
    sources: [UK_HEALTH, UK_SAFETY, CANADA],
  },
  {
    id: 'season',
    group: 'before',
    title: { en: 'When to come', es: 'Cuándo venir' },
    body: {
      en: 'June to September are the driest months on this coast, and November and December the rainiest. December to February is the busiest time. Hurricane season runs from June to November, and September is its most active month.',
      es: 'De junio a septiembre son los meses más secos en esta costa, y noviembre y diciembre los más lluviosos. De diciembre a febrero es cuando hay más gente. La temporada de huracanes va de junio a noviembre, y septiembre es su mes más activo.',
    },
    sources: [CLIMATE, GODR_WIND, GODR_TIPS],
  },
  {
    id: 'wind',
    group: 'before',
    title: { en: 'When there is wind and waves', es: 'Cuándo hay viento y olas' },
    body: {
      en: 'For kitesurfing, the steadiest wind is from June to August, and there is generally good wind from December to April too. For surfing, the best months are October to April.',
      es: 'Para el kitesurf, el viento más constante es de junio a agosto, y por lo general también hay buen viento de diciembre a abril. Para el surf, los mejores meses son de octubre a abril.',
    },
    sources: [GODR_WIND, GODR_CABARETE],
  },

  {
    id: 'cash',
    group: 'money',
    title: { en: 'Carry pesos in small bills', es: 'Lleva pesos en billetes pequeños' },
    body: {
      en: 'Cards work in most bars and schools, but guaguas, motoconchos and small local eateries take cash.',
      es: 'Las tarjetas sirven en la mayoría de bares y escuelas, pero las guaguas, los motoconchos y los comedores locales cobran en efectivo.',
    },
    sources: [HOSTELWORLD, MILEHACKER],
  },
  {
    id: 'atm',
    group: 'money',
    title: { en: 'Get pesos from an ATM', es: 'Saca pesos en un cajero' },
    body: {
      en: 'Bank ATMs give the best exchange rate. Choose one indoors and use it during the day. When you pay by card, keep it in sight.',
      es: 'Los cajeros de los bancos dan la mejor tasa de cambio. Elige uno que esté bajo techo y úsalo de día. Cuando pagues con tarjeta, no la pierdas de vista.',
    },
    sources: [GODR_TIPS, UK_SAFETY],
  },
  {
    id: 'atm-fee',
    group: 'money',
    title: { en: 'The ATM with the lowest fee', es: 'El cajero que menos cobra' },
    body: {
      en: 'With an international card, the ATM at Scotiabank, on the main street, charges the lowest withdrawal fee in Cabarete. Fees can change, so check the amount on the screen before you accept.',
      es: 'Con una tarjeta internacional, el cajero del Scotiabank, en la calle principal, es el que cobra la comisión más baja por retiro en Cabarete. Las comisiones pueden cambiar, así que mira el monto en la pantalla antes de aceptar.',
    },
    sources: LOWEST_FEE,
  },
  {
    id: 'tipping',
    group: 'money',
    title: { en: 'Tipping', es: 'Propinas' },
    body: {
      en: 'Restaurant bills already include a 10% service charge, besides the 18% sales tax (ITBIS). It is customary to leave about 10% more for the waiter. Taxi drivers don’t expect a tip.',
      es: 'La cuenta del restaurante ya incluye un 10% de servicio, además del 18% de impuesto (ITBIS). Se acostumbra dejar cerca de un 10% más para quien te atiende. Los taxistas no esperan propina.',
    },
    sources: [GODR_TIPS],
  },
  {
    id: 'power',
    group: 'money',
    title: { en: 'Plugs and power cuts', es: 'Enchufes y apagones' },
    body: {
      en: 'Electricity is 110 volts, and devices from the United States and Canada plug straight in. From Europe, bring an adapter and a converter. Outside the big resorts there can be power cuts and surges, so protect your electronics.',
      es: 'La electricidad es de 110 voltios, y los aparatos de Estados Unidos y Canadá se enchufan sin adaptador. Si vienes de Europa, trae adaptador y convertidor. Fuera de los grandes resorts puede haber apagones y subidas de voltaje, así que protege tus aparatos.',
    },
    sources: [GODR_TIPS],
  },
  {
    id: 'phone',
    group: 'money',
    title: { en: 'Phone and internet', es: 'Teléfono e internet' },
    body: {
      en: 'With an unlocked phone and your passport you can buy a local SIM card at a Claro or Altice store. Cafés, restaurants and hotels have Wi-Fi, though it is not always fast.',
      es: 'Con un teléfono desbloqueado y tu pasaporte puedes comprar una tarjeta SIM local en una tienda de Claro o Altice. Los cafés, restaurantes y hoteles tienen wifi, aunque no siempre es rápido.',
    },
    sources: [GODR_TIPS],
  },

  {
    id: 'water',
    group: 'health',
    title: { en: 'Drink bottled water', es: 'Toma agua embotellada' },
    body: {
      en: 'Don’t drink the tap water. Bottled water and refill jugs are cheap and easy to find.',
      es: 'No tomes agua del grifo. El agua embotellada y los botellones son baratos y fáciles de encontrar.',
    },
    sources: [HOSTELWORLD, MILEHACKER, GODR_TIPS, UK_HEALTH],
  },
  {
    id: 'sun',
    group: 'health',
    title: { en: 'Sunscreen and repellent', es: 'Protector solar y repelente' },
    body: {
      en: 'Use high-SPF sunscreen and insect repellent every day.',
      es: 'Usa protector solar de factor alto y repelente de insectos todos los días.',
    },
    sources: [MILEHACKER],
  },
  {
    id: 'sea',
    group: 'health',
    title: { en: 'Swim with care', es: 'Báñate con cuidado' },
    body: {
      en: 'Many Dominican beaches have few or no lifeguards. Ask locals where it is safe to swim, stay in the swimming areas and respect the warning flags.',
      es: 'Muchas playas dominicanas tienen pocos salvavidas o ninguno. Pregunta a la gente del lugar dónde es seguro bañarse, quédate en las zonas de baño y respeta las banderas de aviso.',
    },
    sources: [CANADA, UK_SAFETY],
  },
  {
    id: 'vaccines',
    group: 'health',
    title: { en: 'Vaccines and mosquitoes', es: 'Vacunas y mosquitos' },
    body: {
      en: 'Before you travel, ask your doctor whether your routine vaccines are up to date. Mosquitoes can carry dengue, so avoid their bites. For Puerto Plata province the CDC, the US health agency, does not recommend malaria medicine.',
      es: 'Antes de viajar, pregunta a tu médico si tienes al día las vacunas de rutina. Los mosquitos pueden transmitir dengue, así que evita sus picaduras. Para la provincia de Puerto Plata, los CDC, la agencia de salud de Estados Unidos, no recomiendan medicina contra la malaria.',
    },
    link: { url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/dominican-republic', label: { en: 'CDC advice for travelers', es: 'Consejos de los CDC (en inglés)' } },
    sources: [CDC, UK_HEALTH],
  },

  {
    id: 'emergency',
    group: 'safety',
    title: { en: 'In an emergency, dial 911', es: 'En una emergencia, marca el 911' },
    body: {
      en: 'It is the number for the police, an ambulance or the fire department, and it covers Cabarete. The tourist police, POLITUR, assist visitors and help them file a report.',
      es: 'Es el número de la policía, la ambulancia y los bomberos, y cubre Cabarete. La policía de turismo, POLITUR, atiende a los visitantes y les ayuda a poner una denuncia.',
    },
    sources: [GODR_TIPS, PRESIDENCY_911, CANADA, POLITUR],
  },
  {
    id: 'night',
    group: 'safety',
    title: { en: 'Getting back at night', es: 'Volver de noche' },
    body: {
      en: 'The beach is unlit at night. Walk back along the main road and in a group, or take a registered taxi.',
      es: 'La playa no tiene luz de noche. Vuelve por la carretera principal y en grupo, o toma un taxi registrado.',
    },
    sources: [HOSTELWORLD, MILEHACKER],
  },
  {
    id: 'belongings',
    group: 'safety',
    title: { en: 'Keep an eye on your things', es: 'Cuida tus cosas' },
    body: {
      en: 'Don’t leave your belongings alone on the sand. Keep your passport and valuables in the hotel safe, and carry a copy of the passport.',
      es: 'No dejes tus cosas solas en la arena. Guarda el pasaporte y lo de valor en la caja fuerte del hotel, y lleva contigo una copia del pasaporte.',
    },
    sources: [HOSTELWORLD, GODR_TIPS, UK_SAFETY],
  },
  {
    id: 'motorbikes',
    group: 'safety',
    title: { en: 'On a motorbike, ask for a helmet', es: 'En moto, pide casco' },
    body: {
      en: 'The country has a high death rate from motorbike and scooter accidents, and motoconchos rarely carry a helmet for you. Ask for one, and if there is none, take a taxi.',
      es: 'El país tiene una tasa alta de muertes en accidentes de moto, y los motoconchos casi nunca llevan un casco para ti. Pídelo, y si no hay, toma un taxi.',
    },
    sources: [UK_SAFETY, MILEHACKER],
  },
];

/** Pages the user will recommend. Empty: the block stays hidden. */
export const USEFUL_SITES = [];
