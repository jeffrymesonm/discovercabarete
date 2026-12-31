/**
 * index.mjs — The blog: every post, in the order the blog page lists them.
 *
 * A post is one file of this folder with one object:
 * - `id`; `slug`, the last part of its address, in each language; `published`, YYYY-MM-DD;
 * - `photo`: header photo, listed in media.mjs; `photoTop` when what matters is near its top edge, so
 *   the wide frame of a computer does not cut it;
 * - `title` (search results, up to 60 characters), `description` (100 to 160), `h1` and `topic`;
 * - `answer`: the short answer at the top, two to four sentences that stand on their own: what
 *   search engines and AI assistants quote;
 * - `sections`: each with an `id` (its anchor), a `heading` and a `body` of blocks: {p}, {list},
 *   {steps}, {table: {caption, head, rows}}, {photo} (with `tall` when it is upright) or {video,
 *   poster}, an upright video without sound. Texts take **bold** and links (see rich-text.mjs);
 * - `faqs`: questions with a plain answer, printed at the end and in the FAQPage JSON-LD;
 * - `pages`: pages of the guide that link to the post; `next`: the page buttons that close it;
 * - `sources`: where its facts come from, each with the name printed at the end of the post.
 *
 * Nothing is invented: a fact no source gives is left out, and prices wait for the user, as in the
 * rest of the guide (so far, only those of the Italian cooking class and of the horse ranch). No post imports the site map or the interface strings, which read this file.
 */
import { post as history } from './history.mjs';
import { post as kitesurfing } from './kitesurfing.mjs';
import { post as elChoco } from './el-choco.mjs';
import { post as merengueBachata } from './merengue-bachata.mjs';
import { post as samana } from './samana.mjs';
import { post as transport } from './transport.mjs';
import { post as beaches } from './beaches.mjs';
import { post as withKids } from './with-kids.mjs';
import { post as rainyDays } from './rainy-days.mjs';
import { post as threeDays } from './three-days.mjs';
import { post as damajagua } from './damajagua.mjs';
import { post as italianCooking } from './italian-cooking.mjs';
import { post as surfing } from './surfing.mjs';
import { post as kitesurfGuide } from './kitesurf-guide.mjs';
import { post as horseRanch } from './horse-ranch.mjs';

/** Every post, in the order the blog page shows them. */
export const POSTS = [threeDays, beaches, damajagua, surfing, kitesurfGuide, horseRanch, italianCooking, withKids, rainyDays, history, samana, transport, kitesurfing, elChoco, merengueBachata];

/**
 * Page id of a post.
 * @param {string} postId - Post id.
 * @returns {string} E.g. "blog/history".
 */
export function postPageId(postId) {
  return `blog/${postId}`;
}

/**
 * The post a page shows.
 * @param {string} pageId - Page id.
 * @returns {object|undefined} The post, or undefined for any other page.
 */
export function postOf(pageId) {
  return POSTS.find((post) => postPageId(post.id) === pageId);
}

/**
 * The posts a page of the guide links to.
 * @param {string} pageId - Page id.
 * @returns {object[]} Posts, in the order of the blog.
 */
export function postsFor(pageId) {
  return POSTS.filter((post) => post.pages.includes(pageId));
}
