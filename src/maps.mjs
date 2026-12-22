/**
 * maps.mjs — Links to Google Maps, where a visitor finds the way to a place and also its hours,
 * phone and reviews. The guide links to them instead of copying them, because they change: a wrong
 * hour is worse than none. A link names the place ("Pomodoro Cabarete"), with no key and nothing
 * loaded from Google on the page. Each search was opened to check that it leads to the right place.
 */

/**
 * The Google Maps link of a search.
 * @param {string} query - What to look for: a place and its town, or a kind of place in a town.
 * @returns {string} Address, in the documented format (developers.google.com/maps/documentation/urls).
 * @throws {Error} Without a search, so no card ships with a map of nothing.
 */
export function mapUrl(query) {
  if (typeof query !== 'string' || !query.trim()) throw new Error('A map link needs what to search for');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
