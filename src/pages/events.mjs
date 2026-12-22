/**
 * events.mjs — /events/: weekly dance nights and the yearly Master of the Ocean festival, with a
 * link to its official site. Dates appear only when a source publishes them.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { eventNodes } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks, faqSection, postsSection } from '../components.mjs';
import { relativeHref } from '../site.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { EVENTS } from '../data/events.mjs';

/**
 * One event card.
 * @param {object} e - Event.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function card(e, lang) {
  const action = e.link
    ? `<a class="btn btn--secondary" href="${attr(e.link)}" rel="noopener">${esc(ui('events.official', lang))}</a>`
    : `<a class="btn btn--secondary" href="${attr(relativeHref('events', lang, e.page, lang))}">${esc(ui('events.seeDance', lang))}</a>`;
  return `<article class="info-card card" data-reveal>
          <h3 class="info-card__title display">${esc(t(e.name, lang))}</h3>
          <p class="info-card__meta">${esc(t(e.when, lang))}</p>
          <p class="info-card__text">${esc(t(e.body, lang))}</p>
          <div class="info-card__actions">${action}</div>
        </article>`;
}

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const weekly = EVENTS.filter((e) => e.page).map((e) => card(e, lang)).join('\n        ');
  const yearly = EVENTS.filter((e) => !e.page).map((e) => card(e, lang)).join('\n        ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'events', lang })}

    <section class="block container" aria-labelledby="events-weekly">
      <h2 class="block__title display" id="events-weekly" data-words>${esc(ui('events.weekly', lang))}</h2>
      <div class="info-grid info-grid--wide">
        ${weekly}
      </div>
    </section>

    <section class="block container" aria-labelledby="events-yearly">
      <h2 class="block__title display" id="events-yearly" data-words>${esc(ui('events.yearly', lang))}</h2>
      <div class="info-grid info-grid--wide">
        ${yearly}
      </div>
    </section>

    ${postsSection('events', lang)}

    ${faqSection('events', lang)}

    ${nextLinks('events', lang, [{ page: 'dance', key: 'link.dance' }, { page: 'activities', key: 'link.activities' }])}
  </main>`;
  return { title: ui('page.events.title', lang), description: ui('page.events.description', lang), main, jsonLd: eventNodes(lang), scripts: [] };
}
