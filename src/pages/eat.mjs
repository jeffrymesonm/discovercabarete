/**
 * eat.mjs — /eat/: the top 5 restaurants, with the line that says where the ranking comes from.
 * Cards have no photos: there are no licensed photos of these restaurants.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { breadcrumbNode, restaurantListNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { RANKING, RESTAURANTS } from '../data/restaurants.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const cards = RESTAURANTS.map((r, i) => `<li class="info-card card" data-reveal style="--delay: ${i * 80}ms">
          <p class="info-card__rank display" aria-hidden="true">${i + 1}</p>
          <h3 class="info-card__title display">${esc(r.name)}</h3>
          <p class="info-card__meta">${esc(t(r.cuisine, lang))}</p>
          <p class="info-card__text">${esc(t(r.why, lang))}</p>
        </li>`).join('\n        ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'eat', lang })}

    <section class="block container" aria-labelledby="eat-list">
      <h2 class="block__title display" id="eat-list" data-words>${esc(ui('eat.listTitle', lang))}</h2>
      <ol class="info-grid info-grid--ranked">
        ${cards}
      </ol>
      <p class="source-note"><a href="${attr(RANKING.url)}" rel="noopener">${esc(t(RANKING.label, lang))}</a></p>
    </section>

    ${nextLinks('eat', lang, [{ page: 'dance', key: 'link.dance' }, { page: 'excursions', key: 'link.excursions' }])}
  </main>`;
  return {
    title: ui('page.eat.title', lang), description: ui('page.eat.description', lang), main,
    jsonLd: [breadcrumbNode('eat', lang), restaurantListNode(lang)], scripts: [],
  };
}
