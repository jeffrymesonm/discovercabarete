/**
 * home.mjs — Placeholder until the real home page (plan Task 8): the brand as <h1> and the lead.
 */
import { esc } from '../../tools/lib/html.mjs';
import { breadcrumbNode, websiteNode } from '../../tools/lib/schema.mjs';
import { ui } from '../i18n/ui.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const main = `<main id="main" data-menu-inert>
    <section class="container"><h1 class="display">${esc(ui('page.home.h1', lang))}</h1><p>${esc(ui('page.home.lead', lang))}</p></section>
  </main>`;
  return { title: ui('page.home.title', lang), description: ui('page.home.description', lang), main, jsonLd: [websiteNode(lang), breadcrumbNode('home', lang)], scripts: [] };
}
