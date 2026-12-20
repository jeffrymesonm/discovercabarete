/**
 * schema.mjs — JSON-LD nodes of the pages (schema.org). Built from src/data/, so they never say
 * more than the pages. Excursions name no provider: the operator is not named in phase 1.
 */
import { absoluteUrl } from './seo.mjs';
import { BRAND, pagePath } from '../../src/site.mjs';
import { ui } from '../../src/i18n/ui.mjs';
import { t } from '../../src/text.mjs';
import { RESTAURANTS } from '../../src/data/restaurants.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { EVENTS } from '../../src/data/events.mjs';

const CONTEXT = 'https://schema.org';

/**
 * Home → page breadcrumb (just Home on the home page).
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {object} BreadcrumbList.
 */
export function breadcrumbNode(pageId, lang) {
  const trail = pageId === 'home' ? ['home'] : ['home', pageId];
  return {
    '@context': CONTEXT, '@type': 'BreadcrumbList',
    itemListElement: trail.map((id, i) => ({ '@type': 'ListItem', position: i + 1, name: ui(`nav.${id}`, lang), item: absoluteUrl(pagePath(id, lang)) })),
  };
}

/**
 * The site itself.
 * @param {string} lang - Language code.
 * @returns {object} WebSite.
 */
export function websiteNode(lang) {
  return { '@context': CONTEXT, '@type': 'WebSite', name: BRAND, url: absoluteUrl(pagePath('home', lang)), inLanguage: lang, description: ui('page.home.description', lang) };
}

/**
 * The top 5 restaurants.
 * @param {string} lang - Language code.
 * @returns {object} ItemList of Restaurant.
 */
export function restaurantListNode(lang) {
  return {
    '@context': CONTEXT, '@type': 'ItemList', name: ui('page.eat.h1', lang),
    itemListElement: RESTAURANTS.map((r, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': 'Restaurant', name: r.name, servesCuisine: t(r.cuisine, lang), description: t(r.why, lang), address: { '@type': 'PostalAddress', addressLocality: 'Cabarete', addressCountry: 'DO' } },
    })),
  };
}

/**
 * The four excursions with their price range in US dollars.
 * @param {string} lang - Language code.
 * @returns {object} ItemList of TouristTrip.
 */
export function excursionListNode(lang) {
  return {
    '@context': CONTEXT, '@type': 'ItemList', name: ui('page.excursions.h1', lang),
    itemListElement: EXCURSIONS.map((e, i) => {
      const all = e.boats ? e.boats.map((b) => b.usd) : e.prices.map((p) => p.usd);
      return {
        '@type': 'ListItem', position: i + 1,
        item: {
          '@type': 'TouristTrip', name: t(e.name, lang), description: t(e.summary, lang), image: absoluteUrl(`/${e.photo.src}`),
          offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: Math.min(...all), highPrice: Math.max(...all) },
        },
      };
    }),
  };
}

/**
 * Events with published dates (none until a source publishes them).
 * @param {string} lang - Language code.
 * @returns {object[]} Event nodes.
 */
export function eventNodes(lang) {
  return EVENTS.filter((e) => e.dates).map((e) => ({
    '@context': CONTEXT, '@type': 'Event', name: t(e.name, lang), description: t(e.body, lang), startDate: e.dates.start, endDate: e.dates.end,
    location: { '@type': 'Place', name: 'Cabarete', address: { '@type': 'PostalAddress', addressLocality: 'Cabarete', addressCountry: 'DO' } },
    ...(e.link ? { url: e.link } : {}),
  }));
}
