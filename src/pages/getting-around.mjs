/**
 * getting-around.mjs — /getting-around/: taxi, motoconcho and guagua in general terms. No prices
 * until the user sends them (each entry's price stays null and nothing is shown for it).
 */
import { esc } from '../../tools/lib/html.mjs';
import { breadcrumbNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { TRANSPORT } from '../data/transport.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const cards = TRANSPORT.map((m, i) => `<article class="info-card card" data-reveal style="--delay: ${i * 80}ms">
          <h3 class="info-card__title display">${esc(t(m.name, lang))}</h3>
          <p class="info-card__text">${esc(t(m.body, lang))}</p>
        </article>`).join('\n        ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'getting-around', lang })}

    <section class="block container" aria-labelledby="transport-ways">
      <h2 class="block__title display" id="transport-ways" data-words>${esc(ui('transport.title', lang))}</h2>
      <div class="info-grid">
        ${cards}
      </div>
    </section>

    ${nextLinks('getting-around', lang, [{ page: 'dance', key: 'link.dance' }, { page: 'tips', key: 'link.tips' }])}
  </main>`;
  return { title: ui('page.getting-around.title', lang), description: ui('page.getting-around.description', lang), main, jsonLd: [breadcrumbNode('getting-around', lang)], scripts: [] };
}
