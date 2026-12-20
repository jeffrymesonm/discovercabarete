/**
 * components.mjs — Small HTML pieces shared by the pages.
 */
import { esc, attr } from '../tools/lib/html.mjs';
import { imageSize } from '../tools/lib/image-size.mjs';
import { media } from './data/media.mjs';
import { rootPrefix, relativeHref } from './site.mjs';
import { t } from './text.mjs';
import { ui } from './i18n/ui.mjs';
import { DAY_NAMES } from './data/dance.mjs';

/**
 * The phase-1 booking label. The only place it is written: phase 2 replaces this function.
 * @param {string} lang - Language code.
 * @returns {string} A button-shaped <span> (no link, no focus).
 */
export function bookingSoon(lang) {
  return `<span class="btn btn--soon">${esc(ui('booking.soon', lang))}</span>`;
}

/**
 * A price in US dollars, the Dominican way (comma for thousands, point for cents), in both languages.
 * @param {number} usd - Amount.
 * @returns {string} E.g. "US$12", "US$123.95", "US$1,000".
 */
export function formatUsd(usd) {
  const [whole, cents] = usd.toFixed(2).split('.');
  return `US$${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${cents === '00' ? '' : `.${cents}`}`;
}

/**
 * An <img> of a site photo, with its alt text from MEDIA and its real size.
 * @param {{file: string, lang: string, prefix: string, className?: string, loading?: 'lazy'|'eager',
 *   decorative?: boolean, sizes?: string}} options - decorative: empty alt (the photo adds nothing to read).
 * @returns {string} The tag.
 */
export function img({ file, lang, prefix, className, loading = 'lazy', decorative = false }) {
  const entry = media(file);
  const { width, height } = imageSize(file);
  const alt = decorative ? '' : t(entry.shows, lang);
  const cls = className ? ` class="${attr(className)}"` : '';
  const fetch = loading === 'eager' ? ' fetchpriority="high"' : '';
  return `<img${cls} src="${attr(prefix + file)}" width="${width}" height="${height}" alt="${attr(alt)}" loading="${loading}" decoding="async"${fetch}>`;
}

/**
 * "Photo: <place>" for a photo taken somewhere else than what it illustrates (MEDIA.place).
 * @param {string} file - Photo path from the site root.
 * @param {string} lang - Language code.
 * @param {string} [tag] - Element to use ("p", or "span" inside a link).
 * @returns {string} The note, or "" when the photo shows what it illustrates.
 */
export function photoNote(file, lang, tag = 'p') {
  const entry = media(file);
  return entry.place ? `<${tag} class="photo-note">${esc(ui('photo.label', lang))}: ${esc(t(entry.place, lang))}</${tag}>` : '';
}

/**
 * Header of an inner page: the handwritten <h1>, the quick answer and the page photo.
 * @param {{pageId: string, lang: string}} options
 * @returns {string} Markup.
 */
export function pageHero({ pageId, lang }) {
  const prefix = rootPrefix(pageId, lang);
  return `<header class="page-hero container">
      <div class="page-hero__head">
        <h1 class="page-hero__title display" data-words>${esc(ui(`page.${pageId}.h1`, lang))}</h1>
        <p class="page-hero__lead">${esc(ui(`page.${pageId}.lead`, lang))}</p>
      </div>
      <figure class="page-hero__media card" data-reveal>
        <div class="page-hero__frame" data-zoom>
          ${img({ file: `assets/img/pages/${pageId}.webp`, lang, prefix, loading: 'eager' })}
        </div>${photoNote(`assets/img/pages/${pageId}.webp`, lang, 'figcaption')}
      </figure>
    </header>`;
}

/**
 * "Keep exploring": links to the next useful pages, closing every inner page.
 * @param {string} pageId - Current page.
 * @param {string} lang - Language code.
 * @param {Array<{page: string, key: string}>} items - Target page and its link text key.
 * @returns {string} Markup.
 */
export function nextLinks(pageId, lang, items) {
  const links = items.map(({ page, key }, i) => `<li><a class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" href="${attr(relativeHref(pageId, lang, page, lang))}">${esc(ui(key, lang))}</a></li>`).join('\n        ');
  return `<nav class="next container" aria-labelledby="next-title">
      <h2 class="next__title display" id="next-title">${esc(ui('next.title', lang))}</h2>
      <ul class="next__links">
        ${links}
      </ul>
    </nav>`;
}

/**
 * Weekdays written as a phrase: "Wednesday and Thursday" / "Miércoles y jueves" (Spanish writes
 * day names in lower case inside a sentence).
 * @param {number[]} days - Weekdays, 0 = Sunday.
 * @param {string} lang - Language code.
 * @returns {string} The phrase.
 */
export function dayList(days, lang) {
  const names = days.map((d, i) => (lang === 'es' && i > 0 ? DAY_NAMES[lang][d].toLowerCase() : DAY_NAMES[lang][d]));
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} ${ui('dance.and', lang)} ${names[names.length - 1]}` : names[0];
}
