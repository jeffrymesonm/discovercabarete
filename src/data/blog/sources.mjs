/**
 * sources.mjs — The pages the blog posts cite, with the name printed in each post's list of sources.
 * Read 2026-12-22, except those of the articles about what to do, read 2026-12-27, and those of the
 * Italian cooking class, 2026-12-29.
 */

const checked = '2026-12-22';
const later = '2026-12-27';
const latest = '2026-12-29';

export const SRC = {
  acento: { url: 'https://acento.com.do/opinion/la-colonia-esclava-de-zephaniah-kingsley-9195613.html', name: { en: 'Acento: the slave colony of Zephaniah Kingsley (in Spanish)', es: 'Acento: la colonia esclava de Zephaniah Kingsley' }, checked },
  wikipediaKoka: { url: 'https://en.wikipedia.org/wiki/Mayorasgo_de_Koka', name: { en: 'Wikipedia: Mayorasgo de Koka', es: 'Wikipedia: Mayorasgo de Koka (en inglés)' }, checked },
  wikipediaKingsley: { url: 'https://en.wikipedia.org/wiki/Zephaniah_Kingsley', name: { en: 'Wikipedia: Zephaniah Kingsley', es: 'Wikipedia: Zephaniah Kingsley (en inglés)' }, checked },
  wikipediaCabarete: { url: 'https://en.wikipedia.org/wiki/Cabarete', name: { en: 'Wikipedia: Cabarete', es: 'Wikipedia: Cabarete (en inglés)' }, checked },
  dr1: { url: 'https://dr1.com/travel/puertoplata/playa_dorada_2006/25.html', name: { en: 'DR1: windsurfing and surfing in Cabarete, 2006', es: 'DR1: windsurf y surf en Cabarete, 2006 (en inglés)' }, checked },
  cabareteDr: { url: 'https://cabaretedr.com/cabarete/history/', name: { en: 'CabareteDR: history of surf, windsurf and kitesurf', es: 'CabareteDR: historia del surf, el windsurf y el kitesurf (en inglés)' }, checked },
  time: { url: 'https://time.com/archive/6647045/diversions-go-fly-a-kiteboard/', name: { en: 'Time: “Go Fly a Kiteboard”, 2004', es: 'Time: “Go Fly a Kiteboard”, 2004 (en inglés)' }, checked },
  godrWind: { url: 'https://www.godominicanrepublic.com/blog/post/why-cabarete-is-the-surf-and-wind-city', name: { en: 'Go Dominican Republic: why Cabarete is the surf and wind city', es: 'Go Dominican Republic: por qué Cabarete es la ciudad del surf y el viento (en inglés)' }, checked },
  surfMagazin: { url: 'https://www.surf-magazin.de/en/spots-and-areas/international/overseas/windsurfing-and-wing-surfing-in-the-dominican-republic-cabarete-2-0-paradise-reinvents-itself/', name: { en: 'Surf Magazin: Cabarete 2.0', es: 'Surf Magazin: Cabarete 2.0 (en inglés)' }, checked },
  wikipediaChoco: { url: 'https://es.wikipedia.org/wiki/Monumento_Natural_Lagunas_Cabarete_y_Goleta', name: { en: 'Wikipedia: Lagunas Cabarete y Goleta Natural Monument (in Spanish)', es: 'Wikipedia: Monumento Natural Lagunas Cabarete y Goleta' }, checked },
  birding: { url: 'https://caribbeanbirdingtrail.org/sites/dominican-republic/north-coast/el-choco-national-park-cabarete/', name: { en: 'Caribbean Birding Trail: El Choco National Park', es: 'Caribbean Birding Trail: Parque Nacional El Choco (en inglés)' }, checked },
  extreme: { url: 'https://extremehotels.com/hiking-caving-el-choco-national-park/', name: { en: 'eXtreme Hotel: hiking and caving in El Choco', es: 'eXtreme Hotel: senderos y cuevas en El Choco (en inglés)' }, checked },
  unescoMerengue: { url: 'https://ich.unesco.org/en/RL/music-and-dance-of-the-merengue-in-the-dominican-republic-01162', name: { en: 'UNESCO: music and dance of the merengue', es: 'UNESCO: la música y el baile del merengue (en inglés)' }, checked },
  unescoBachata: { url: 'https://ich.unesco.org/en/RL/music-and-dance-of-dominican-bachata-01514', name: { en: 'UNESCO: music and dance of Dominican bachata', es: 'UNESCO: la música y el baile de la bachata dominicana (en inglés)' }, checked },
  godrSamana: { url: 'https://www.godominicanrepublic.com/destinations/samana', name: { en: 'Go Dominican Republic: Samaná', es: 'Go Dominican Republic: Samaná (en inglés)' }, checked },
  wikivoyageCabarete: { url: 'https://en.wikivoyage.org/wiki/Cabarete', name: { en: 'Wikivoyage: Cabarete', es: 'Wikivoyage: Cabarete (en inglés)' }, checked },
  wikivoyageSosua: { url: 'https://en.wikivoyage.org/wiki/Sosua', name: { en: 'Wikivoyage: Sosúa', es: 'Wikivoyage: Sosúa (en inglés)' }, checked },
  wikivoyageTerrenas: { url: 'https://en.wikivoyage.org/wiki/Las_Terrenas', name: { en: 'Wikivoyage: Las Terrenas', es: 'Wikivoyage: Las Terrenas (en inglés)' }, checked },
  cabareteCom: { url: 'https://cabarete.com/do-you-want-to-know-the-best-route-when-traveling-to-the-amazing-terrenas-from-cabarete/', name: { en: 'Cabarete.com: by guagua to Las Terrenas, 2024', es: 'Cabarete.com: en guagua a Las Terrenas, 2024 (en inglés)' }, checked },
  cabareteMove: { url: 'https://cabarete.com/move-around-cabarete/', name: { en: 'Cabarete.com: how to move around', es: 'Cabarete.com: cómo moverse (en inglés)' }, checked },
  keloke: { url: 'https://keloke-samana.com/informaciones-utiles/transportes/', name: { en: 'Keloke Samaná: transport in Las Terrenas (in Spanish)', es: 'Keloke Samaná: transporte de Las Terrenas' }, checked },
  condos: { url: 'https://cabaretecondos.com/blog/cabarete-public-transportation-guide', name: { en: 'Cabarete Condos: public transportation guide', es: 'Cabarete Condos: guía del transporte público (en inglés)' }, checked },
  osm: { url: 'https://www.openstreetmap.org/directions', name: { en: 'OpenStreetMap: road distances and driving times', es: 'OpenStreetMap: distancias por carretera y tiempos de manejo' }, checked },
  user: { by: 'user', checked: '2026-12-20' },
  exploras27: { url: 'https://www.exploras.do/blog/27-charcos-de-damajagua-waterfalls-guide', name: { en: 'Exploras: guide to the 27 waterfalls of Damajagua, 2026', es: 'Exploras: guía de los 27 Charcos de Damajagua, 2026 (en inglés)' }, checked: later },
  godr27: { url: 'https://www.godominicanrepublic.com/things-to-do/27-charcos-de-damajagua', name: { en: 'Go Dominican Republic: 27 Charcos de Damajagua', es: 'Go Dominican Republic: 27 Charcos de Damajagua (en inglés)' }, checked: later },
  saltos: { url: 'https://saltosdeladamajagua.com/', name: { en: 'Saltos de la Damajagua: routes, ages and hours', es: 'Saltos de la Damajagua: rutas, edades y horarios' }, checked: later },
  explorasPuertoPlata: { url: 'https://www.exploras.do/things-to-do/puerto-plata', name: { en: 'Exploras: things to do in Puerto Plata, 2026', es: 'Exploras: qué hacer en Puerto Plata, 2026 (en inglés)' }, checked: later },
  explorasCableCar: { url: 'https://www.exploras.do/blog/teleferico-puerto-plata-cable-car-closed-isabel-de-torres', name: { en: 'Exploras: the Puerto Plata cable car, closed since 2024', es: 'Exploras: el teleférico de Puerto Plata, cerrado desde 2024 (en inglés)' }, checked: later },
  diarioLibre: { url: 'https://www.diariolibre.com/politica/gobierno/2026/10/03/inician-trabajos-para-modernizar-teleferico-de-puerto-plata/3677880', name: { en: 'Diario Libre: works begin on the Puerto Plata cable car, October 2026 (in Spanish)', es: 'Diario Libre: inician los trabajos del teleférico de Puerto Plata, octubre de 2026' }, checked: later },
  amberMuseum: { url: 'https://www.ambermuseum.com/', name: { en: 'Amber Museum: opening hours', es: 'Museo del Ámbar: horario (en inglés)' }, checked: later },
  wikivoyagePuertoPlata: { url: 'https://en.wikivoyage.org/wiki/Puerto_Plata', name: { en: 'Wikivoyage: Puerto Plata', es: 'Wikivoyage: Puerto Plata (en inglés)' }, checked: later },
  lagunaSov: { url: 'https://lagunasov.do/', name: { en: 'Laguna SOV: water park and hours', es: 'Laguna SOV: parque acuático y horario (en inglés)' }, checked: later },
  oceanWorld: { url: 'https://www.godominicanrepublic.com/things-to-do/ocean-world-adventure-park', name: { en: 'Go Dominican Republic: Ocean World', es: 'Go Dominican Republic: Ocean World (en inglés)' }, checked: later },
  caleton: { url: 'https://lagunagrigri.com/attractions/playa-caleton/', name: { en: 'Laguna Gri-Gri: Playa Caletón', es: 'Laguna Gri-Gri: Playa Caletón (en inglés)' }, checked: later },
  godrGriGri: { url: 'https://www.godominicanrepublic.com/things-to-do/laguna-gri-gri', name: { en: 'Go Dominican Republic: Laguna Gri-Gri', es: 'Go Dominican Republic: Laguna Gri-Gri (en inglés)' }, checked: later },
  godrGrande: { url: 'https://www.godominicanrepublic.com/things-to-do/playa-grande', name: { en: 'Go Dominican Republic: Playa Grande', es: 'Go Dominican Republic: Playa Grande (en inglés)' }, checked: later },
  godrCabareteBeach: { url: 'https://www.godominicanrepublic.com/things-to-do/playa-cabarete', name: { en: 'Go Dominican Republic: Playa Cabarete', es: 'Go Dominican Republic: Playa Cabarete (en inglés)' }, checked: later },
  cabareteDrBeach: { url: 'https://cabaretedr.com/cabarete/beach/', name: { en: 'CabareteDR: the beaches of Cabarete', es: 'CabareteDR: las playas de Cabarete (en inglés)' }, checked: later },
  drrBeaches: { url: 'https://drrevealed.com/blog/beaches/best-beaches-near-cabarete-ultimate-2026-guide-to-dominican-coast', name: { en: 'DR Revealed: beaches near Cabarete, 2026', es: 'DR Revealed: playas cerca de Cabarete, 2026 (en inglés)' }, checked: later },
  dominicanAbroad: { url: 'https://www.dominicanabroad.com/things-to-do-in-cabarete-travel/', name: { en: 'Dominican Abroad: things to do in Cabarete', es: 'Dominican Abroad: qué hacer en Cabarete (en inglés)' }, checked: later },
  explorasSosua: { url: 'https://www.exploras.do/blog/sosua-beach-guide', name: { en: 'Exploras: Sosúa Beach guide, 2026', es: 'Exploras: guía de las playas de Sosúa, 2026 (en inglés)' }, checked: later },
  monkeyJungle: { url: 'https://monkeysindominicanrepublic.com/guides/sosua-dominican-republic-guide/', name: { en: 'Monkeys in Dominican Republic: Monkey Jungle, near Sosúa', es: 'Monkeys in Dominican Republic: Monkey Jungle, cerca de Sosúa (en inglés)' }, checked: later },
  cabareteKids: { url: 'https://cabarete.com/cabaretes-top-activities-for-kids/', name: { en: 'Cabarete.com: activities for children', es: 'Cabarete.com: actividades para niños (en inglés)' }, checked: later },
  naturaMarket: { url: 'https://naturacabana.com/natura-market-cabarete/', name: { en: 'Natura Cabana: the monthly market', es: 'Natura Cabana: el mercado mensual (en inglés)' }, checked: later },
  casaPadura: { url: 'https://www.instagram.com/casapaduracabarete/', name: { en: 'Instagram: Casa Padura', es: 'Instagram: Casa Padura' }, checked: latest },
  casaPaduraDecember: { url: 'https://www.instagram.com/p/DhgnaIPh2pf/', name: { en: 'Instagram: Paolina Wehbe at the pasta class, December 2026 (in Spanish)', es: 'Instagram: Paolina Wehbe en la clase de pasta, diciembre de 2026' }, checked: latest },
  casaPaduraNovember: { url: 'https://www.instagram.com/p/DfSkGvUAagn/', name: { en: 'Instagram: Lola Lasry at the pasta class, November 2026 (in Spanish)', es: 'Instagram: Lola Lasry en la clase de pasta, noviembre de 2026' }, checked: latest },
};
