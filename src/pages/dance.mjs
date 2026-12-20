/**
 * dance.mjs — /dance/: the week's dance nights (Tuesday to Friday only; other days have no fixed
 * night in the guide and are not shown) and what each place is.
 */
import { esc } from '../../tools/lib/html.mjs';
import { breadcrumbNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { VENUES, NIGHTS, DAY_NAMES } from '../data/dance.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const venue = (id) => VENUES.find((v) => v.id === id);
  const nights = NIGHTS.map((n, i) => `<li class="night card" data-reveal style="--delay: ${i * 80}ms">
          <p class="night__day display">${esc(DAY_NAMES[lang][n.day])}</p>
          <p class="night__venue">${esc(venue(n.venue).name)}</p>
        </li>`).join('\n        ');
  const places = VENUES.map((v, i) => {
    const days = NIGHTS.filter((n) => n.venue === v.id).map((n) => DAY_NAMES[lang][n.day]);
    const when = days.length > 1 ? `${days.slice(0, -1).join(', ')} ${ui('dance.and', lang)} ${days[days.length - 1]}` : days[0];
    return `<article class="info-card card" data-reveal style="--delay: ${i * 80}ms">
          <h3 class="info-card__title display">${esc(v.name)}</h3>
          <p class="info-card__meta">${esc(when)}</p>
          <p class="info-card__text">${esc(t(v.description, lang))}</p>
        </article>`;
  }).join('\n        ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'dance', lang })}

    <section class="block container" aria-labelledby="dance-week">
      <h2 class="block__title display" id="dance-week" data-words>${esc(ui('dance.weekTitle', lang))}</h2>
      <ol class="nights">
        ${nights}
      </ol>
    </section>

    <section class="block container" aria-labelledby="dance-places">
      <h2 class="block__title display" id="dance-places" data-words>${esc(ui('dance.venuesTitle', lang))}</h2>
      <div class="info-grid">
        ${places}
      </div>
    </section>

    ${nextLinks('dance', lang, [{ page: 'getting-around', key: 'link.gettingAround' }, { page: 'eat', key: 'link.eat' }])}
  </main>`;
  return { title: ui('page.dance.title', lang), description: ui('page.dance.description', lang), main, jsonLd: [breadcrumbNode('dance', lang)], scripts: [] };
}
