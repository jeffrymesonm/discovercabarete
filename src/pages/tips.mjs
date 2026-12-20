/**
 * tips.mjs — /tips/: general practical tips. The "Useful websites" block appears only once the
 * user has sent pages to recommend (USEFUL_SITES).
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { breadcrumbNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { TIPS, USEFUL_SITES } from '../data/tips.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const tips = TIPS.map((tip, i) => `<li class="info-card card" data-reveal style="--delay: ${(i % 3) * 80}ms">
          <h3 class="info-card__title display">${esc(t(tip.title, lang))}</h3>
          <p class="info-card__text">${esc(t(tip.body, lang))}</p>
        </li>`).join('\n        ');
  const sites = USEFUL_SITES.length ? `

    <section class="block container" aria-labelledby="tips-sites">
      <h2 class="block__title display" id="tips-sites" data-words>${esc(ui('tips.sites', lang))}</h2>
      <ul class="info-grid">
        ${USEFUL_SITES.map((s) => `<li class="info-card card"><h3 class="info-card__title display"><a href="${attr(s.url)}" rel="noopener">${esc(t(s.name, lang))}</a></h3><p class="info-card__text">${esc(t(s.body, lang))}</p></li>`).join('\n        ')}
      </ul>
    </section>` : '';
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'tips', lang })}

    <section class="block container" aria-labelledby="tips-list">
      <h2 class="block__title display" id="tips-list" data-words>${esc(ui('tips.title', lang))}</h2>
      <ul class="info-grid">
        ${tips}
      </ul>
    </section>${sites}

    ${nextLinks('tips', lang, [{ page: 'getting-around', key: 'link.gettingAround' }, { page: 'excursions', key: 'link.excursions' }])}
  </main>`;
  return { title: ui('page.tips.title', lang), description: ui('page.tips.description', lang), main, jsonLd: [breadcrumbNode('tips', lang)], scripts: [] };
}
