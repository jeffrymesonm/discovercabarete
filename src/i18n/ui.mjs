/**
 * ui.mjs — Interface strings of the site in English and Spanish: navigation, the booking label,
 * and each page's title, description, heading and quick answer (the 2–3 sentences under the
 * heading that answer the search, for Google and AI assistants).
 *
 * Quick answers repeat only facts that are in src/data/ with their sources.
 */

export const UI = {
  en: {
    'nav.home': 'Home',
    'nav.eat': 'Eat',
    'nav.dance': 'Dance',
    'nav.activities': 'Activities',
    'nav.excursions': 'Excursions',
    'nav.events': 'Events',
    'nav.getting-around': 'Getting around',
    'nav.tips': 'Tips',
    'nav.cta': 'Excursions',
    'nav.skip': 'Skip to content',
    'nav.main': 'Main menu',
    'nav.language': 'Language',
    'nav.homeLabel': 'Discover Cabarete, back to the home page',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'lang.en': 'English',
    'lang.es': 'Español',
    'footer.nav': 'Footer',
    'footer.note': 'A visitor’s guide to Cabarete, Dominican Republic.',
    'booking.soon': 'Booking opens soon',

    'next.title': 'Keep exploring',
    'link.dance': 'Where to dance tonight',
    'link.excursions': 'Plan an excursion',
    'link.gettingAround': 'Getting back at night',
    'link.tips': 'Tips for your trip',
    'link.activities': 'Things to do',
    'link.eat': 'Where to eat',
    'eat.listTitle': 'The top 5',
    'dance.weekTitle': 'Dance nights, Tuesday to Friday',
    'dance.venuesTitle': 'The places',
    'dance.and': 'and',
    'activities.bookTitle': 'Book an activity',
    'activities.bookText': 'These are the activities you will be able to book here. Booking opens soon.',
    'activities.discoverTitle': 'Discover on your own',
    'activities.seeDance': 'See the dance nights',
    'excursions.listTitle': 'Four excursions',
    'excursions.from': 'from',
    'excursions.group': 'Group',
    'excursions.perPerson': 'Price per person',
    'excursions.boat': 'Boat',
    'excursions.wholeBoat': 'Whole boat',
    'excursions.people': 'People included',
    'excursions.extra': 'Each extra person',
    'excursions.note': 'Prices in US dollars.',
    'events.weekly': 'Every week',
    'events.yearly': 'Every year',
    'events.official': 'Official site',
    'events.seeDance': 'See the dance nights',
    'transport.title': 'Ways to get around',
    'tips.title': 'Before you go',
    'tips.sites': 'Useful websites',
    'notFound.title': 'Page not found | Discover Cabarete',
    'notFound.h1': 'This page is not here',
    'notFound.text': 'The page you are looking for does not exist or has moved.',

    'page.home.title': 'Discover Cabarete — Where to eat, dance and explore in Cabarete',
    'page.home.description': 'A guide to Cabarete, Dominican Republic, for visitors: where to eat, where to dance each night, things to do, excursions, events and how to get around.',
    'page.home.h1': 'Discover Cabarete',
    'page.home.lead': 'Where to eat, where to dance each night and what to do in Cabarete, on the north coast of the Dominican Republic.',

    'page.eat.title': 'Where to eat in Cabarete: 5 top restaurants | Discover Cabarete',
    'page.eat.description': 'Five restaurants in Cabarete that local food guides keep naming, from seafood on the beach to wood-fired pizza and breakfast on the main street.',
    'page.eat.h1': 'Where to eat in Cabarete',
    'page.eat.lead': 'Five restaurants that Cabarete’s food guides keep naming: seafood on the sand, a breakfast spot on the main street, Mexican, Mediterranean and wood-fired pizza.',

    'page.dance.title': 'Where to dance in Cabarete, night by night | Discover Cabarete',
    'page.dance.description': 'Dance nights in Cabarete from Tuesday to Friday: Ojo Club on Tuesday, Novus Beach on Wednesday and Thursday, Ultra Infinity Hotel on Friday.',
    'page.dance.h1': 'Where to dance in Cabarete',
    'page.dance.lead': 'There is a dance night from Tuesday to Friday: Ojo Club on Tuesday, Novus Beach on Wednesday and Thursday, and Ultra Infinity Hotel on Friday.',

    'page.activities.title': 'Things to do in Cabarete | Discover Cabarete',
    'page.activities.description': 'Kitesurfing at Kite Beach, surfing at Playa Encuentro, the caves of El Choco, and activities to book: Dominican cooking, a neighborhood tour, Laguna Dudú and whale watching.',
    'page.activities.h1': 'Things to do in Cabarete',
    'page.activities.lead': 'Cabarete is a world-renowned kitesurfing town. Learn to kite at Kite Beach, surf at Playa Encuentro, swim in the caves of El Choco, or book a Dominican cooking class, a neighborhood tour, a day at Laguna Dudú and Playa Grande, or whale watching.',

    'page.excursions.title': 'Excursions from Cabarete: Punta Rusia, City Tour, horseback and catamaran | Discover Cabarete',
    'page.excursions.description': 'Four excursions from Cabarete with prices: Puerto Plata City Tour, Punta Rusia and Cayo Arena, horseback riding on the beach and a private catamaran from Sosúa.',
    'page.excursions.h1': 'Excursions from Cabarete',
    'page.excursions.lead': 'Four day trips from Cabarete: the Puerto Plata City Tour, Punta Rusia and the Cayo Arena sandbar, horseback riding on the beach and a private catamaran. Three of them pick you up at your hotel; the catamaran leaves from Sosúa beach.',

    'page.events.title': 'Events in Cabarete | Discover Cabarete',
    'page.events.description': 'What happens in Cabarete: dance nights every week from Tuesday to Friday, and Master of the Ocean, the water-sports festival.',
    'page.events.h1': 'Events in Cabarete',
    'page.events.lead': 'Every week there are dance nights from Tuesday to Friday, and every year Cabarete hosts Master of the Ocean, a water-sports festival held in September in 2025 and 2026.',

    'page.getting-around.title': 'Getting around Cabarete: taxi, motoconcho and guagua | Discover Cabarete',
    'page.getting-around.description': 'How to get around Cabarete: taxis, motoconchos (motorbike taxis) and guaguas (shared minivans) on the coast road.',
    'page.getting-around.h1': 'Getting around Cabarete',
    'page.getting-around.lead': 'Cabarete is a walkable town. For longer rides there are taxis, motoconchos (motorbike taxis) and guaguas (shared minivans) along the coast road. Agree on the fare before you ride.',

    'page.tips.title': 'Tips for your trip to Cabarete | Discover Cabarete',
    'page.tips.description': 'Practical tips for visitors to Cabarete: cash, water, sun, getting back at night and the best time to come.',
    'page.tips.h1': 'Tips for your trip',
    'page.tips.lead': 'A few practical things to know before you go: carry pesos in small bills, drink bottled water, use sunscreen, and get back at night along the main road or by registered taxi.',
  },

  es: {
    'nav.home': 'Inicio',
    'nav.eat': 'Comer',
    'nav.dance': 'Bailar',
    'nav.activities': 'Actividades',
    'nav.excursions': 'Excursiones',
    'nav.events': 'Eventos',
    'nav.getting-around': 'Transporte',
    'nav.tips': 'Consejos',
    'nav.cta': 'Excursiones',
    'nav.skip': 'Saltar al contenido',
    'nav.main': 'Menú principal',
    'nav.language': 'Idioma',
    'nav.homeLabel': 'Discover Cabarete, volver al inicio',
    'menu.open': 'Abrir menú',
    'menu.close': 'Cerrar menú',
    'lang.en': 'English',
    'lang.es': 'Español',
    'footer.nav': 'Pie de página',
    'footer.note': 'Una guía de Cabarete, República Dominicana, para quien la visita.',
    'booking.soon': 'Reservas muy pronto',

    'next.title': 'Sigue explorando',
    'link.dance': 'Dónde bailar esta noche',
    'link.excursions': 'Planea una excursión',
    'link.gettingAround': 'Cómo volver de noche',
    'link.tips': 'Consejos para tu viaje',
    'link.activities': 'Qué hacer',
    'link.eat': 'Dónde comer',
    'eat.listTitle': 'Los 5 destacados',
    'dance.weekTitle': 'Noches de baile, de martes a viernes',
    'dance.venuesTitle': 'Los lugares',
    'dance.and': 'y',
    'activities.bookTitle': 'Reserva una actividad',
    'activities.bookText': 'Estas son las actividades que podrás reservar aquí. Las reservas abren muy pronto.',
    'activities.discoverTitle': 'Descubre por tu cuenta',
    'activities.seeDance': 'Ver las noches de baile',
    'excursions.listTitle': 'Cuatro excursiones',
    'excursions.from': 'desde',
    'excursions.group': 'Grupo',
    'excursions.perPerson': 'Precio por persona',
    'excursions.boat': 'Barco',
    'excursions.wholeBoat': 'Barco entero',
    'excursions.people': 'Personas incluidas',
    'excursions.extra': 'Cada persona extra',
    'excursions.note': 'Precios en dólares estadounidenses.',
    'events.weekly': 'Cada semana',
    'events.yearly': 'Cada año',
    'events.official': 'Sitio oficial',
    'events.seeDance': 'Ver las noches de baile',
    'transport.title': 'Formas de moverte',
    'tips.title': 'Antes de ir',
    'tips.sites': 'Páginas útiles',
    'notFound.title': 'Página no encontrada | Discover Cabarete',
    'notFound.h1': 'Esta página no está aquí',
    'notFound.text': 'La página que buscas no existe o cambió de lugar.',

    'page.home.title': 'Discover Cabarete — Dónde comer, bailar y qué hacer en Cabarete',
    'page.home.description': 'Una guía de Cabarete, República Dominicana, para visitantes: dónde comer, dónde bailar cada noche, qué hacer, excursiones, eventos y cómo moverse.',
    'page.home.h1': 'Discover Cabarete',
    'page.home.lead': 'Dónde comer, dónde bailar cada noche y qué hacer en Cabarete, en la costa norte de la República Dominicana.',

    'page.eat.title': 'Dónde comer en Cabarete: 5 restaurantes destacados | Discover Cabarete',
    'page.eat.description': 'Cinco restaurantes de Cabarete que las guías gastronómicas locales repiten, de mariscos en la playa a pizza al horno de leña y desayunos en la calle principal.',
    'page.eat.h1': 'Dónde comer en Cabarete',
    'page.eat.lead': 'Cinco restaurantes que las guías gastronómicas de Cabarete repiten: mariscos sobre la arena, desayunos en la calle principal, comida mexicana, mediterránea y pizza al horno de leña.',

    'page.dance.title': 'Dónde bailar en Cabarete, noche por noche | Discover Cabarete',
    'page.dance.description': 'Noches de baile en Cabarete de martes a viernes: Ojo Club el martes, Novus Beach el miércoles y el jueves, Ultra Infinity Hotel el viernes.',
    'page.dance.h1': 'Dónde bailar en Cabarete',
    'page.dance.lead': 'Hay noche de baile de martes a viernes: Ojo Club el martes, Novus Beach el miércoles y el jueves, y Ultra Infinity Hotel el viernes.',

    'page.activities.title': 'Qué hacer en Cabarete | Discover Cabarete',
    'page.activities.description': 'Kitesurf en Kite Beach, surf en Playa Encuentro, las cuevas de El Choco y actividades para reservar: cocina dominicana, tour por el barrio, Laguna Dudú y avistamiento de ballenas.',
    'page.activities.h1': 'Qué hacer en Cabarete',
    'page.activities.lead': 'Cabarete es un pueblo de kitesurf famoso en todo el mundo. Aprende kite en Kite Beach, surfea en Playa Encuentro, nada en las cuevas de El Choco o reserva una clase de cocina dominicana, un tour por el barrio, un día en la Laguna Dudú y Playa Grande o el avistamiento de ballenas.',

    'page.excursions.title': 'Excursiones desde Cabarete: Punta Rusia, City Tour, cabalgata y catamarán | Discover Cabarete',
    'page.excursions.description': 'Cuatro excursiones desde Cabarete con precios: City Tour por Puerto Plata, Punta Rusia y Cayo Arena, cabalgata por la playa y catamarán privado desde Sosúa.',
    'page.excursions.h1': 'Excursiones desde Cabarete',
    'page.excursions.lead': 'Cuatro paseos de un día desde Cabarete: el City Tour por Puerto Plata, Punta Rusia y el banco de arena de Cayo Arena, una cabalgata por la playa y un catamarán privado. Tres te recogen en tu hotel; el catamarán sale de la playa de Sosúa.',

    'page.events.title': 'Eventos en Cabarete | Discover Cabarete',
    'page.events.description': 'Lo que pasa en Cabarete: noches de baile cada semana de martes a viernes y Master of the Ocean, el festival de deportes acuáticos.',
    'page.events.h1': 'Eventos en Cabarete',
    'page.events.lead': 'Cada semana hay noches de baile de martes a viernes, y cada año Cabarete recibe Master of the Ocean, un festival de deportes acuáticos que se celebró en septiembre en 2025 y 2026.',

    'page.getting-around.title': 'Cómo moverse por Cabarete: taxi, motoconcho y guagua | Discover Cabarete',
    'page.getting-around.description': 'Cómo moverse por Cabarete: taxis, motoconchos y guaguas (minibuses compartidos) por la carretera de la costa.',
    'page.getting-around.h1': 'Cómo moverse por Cabarete',
    'page.getting-around.lead': 'Cabarete se recorre a pie. Para trayectos más largos hay taxis, motoconchos y guaguas (minibuses compartidos) por la carretera de la costa. Acuerda el precio antes de subir.',

    'page.tips.title': 'Consejos para tu viaje a Cabarete | Discover Cabarete',
    'page.tips.description': 'Consejos prácticos para visitar Cabarete: efectivo, agua, sol, cómo volver de noche y la mejor época para venir.',
    'page.tips.h1': 'Consejos para tu viaje',
    'page.tips.lead': 'Unas cuantas cosas prácticas antes de ir: lleva pesos en billetes pequeños, toma agua embotellada, usa protector solar y vuelve de noche por la carretera principal o en un taxi registrado.',
  },
};

/**
 * One interface string.
 * @param {string} key - Key such as "nav.eat" or "page.eat.h1".
 * @param {string} lang - Language code.
 * @returns {string} The string.
 * @throws {Error} When the key is missing in that language.
 */
export function ui(key, lang) {
  const value = UI[lang] && UI[lang][key];
  if (typeof value !== 'string' || value.trim() === '') throw new Error(`Missing UI string ${lang}.${key}`);
  return value;
}
