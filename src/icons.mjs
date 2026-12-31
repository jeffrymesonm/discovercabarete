/**
 * icons.mjs — The drawings that hold the place of the photos still to take (src/data/photos-needed.mjs):
 * a line of one width over a flat shape printed a little off register. Each is the inside of a
 * 96 × 96 <svg>; its colors come from .art in assets/css/styles.css.
 */
export const ICONS = {
  /** A windsurf board under sail. */
  sail: '<path class="art__wash" d="M52 12C76 30 82 52 70 70L46 68Z"/><path d="M49 8C73 26 79 48 67 67L40 64"/><path d="M49 8L38 80"/><path d="M43 46l30-1M46 28l19-1"/><path d="M12 78q34 10 70-2q-6 11-20 12H32Q18 88 12 78Z"/><path d="M4 92q6-4 12 0M80 92q6-4 12 0"/>',
  /** A couple dancing. */
  dancers: '<path class="art__wash" d="M63 50C75 58 87 70 90 84C78 91 62 90 53 82C58 71 61 61 63 50Z"/><circle cx="29" cy="23" r="6"/><circle cx="62" cy="27" r="6"/><path d="M29 34C27 42 28 50 31 57L21 85M31 57L41 85"/><path d="M29 35L39 26L46 10L52 28L60 38"/><path d="M60 38L59 48C71 56 83 68 86 82C74 89 58 88 49 80C54 69 57 59 59 48"/><path d="M28 42L41 50L58 46"/>',
  /** A pair of bongos. */
  bongos: '<path class="art__wash" d="M14 39L20 72C26 80 44 80 50 72L55 39Z"/><ellipse cx="32" cy="34" rx="21" ry="8"/><path d="M11 35L17 68C22 77 42 77 47 68L53 35"/><path d="M13 45C19 53 45 53 51 45"/><ellipse cx="71" cy="38" rx="16" ry="6"/><path d="M55 39L60 66C64 73 78 73 82 66L87 39"/><path d="M57 47C62 53 80 53 85 47"/><path d="M50 56h8"/><path d="M22 18l-4-8M35 16l1-9M68 24l1-8M80 26l4-7"/>',
  /** A horseshoe with its nails. */
  horseshoe: '<path class="art__wash" d="M27 88H41C31 66 30 34 51 34S71 66 61 88H75C89 62 88 16 51 16S13 62 27 88Z"/><path d="M23 84H37C27 62 26 30 47 30S67 62 57 84H71C85 58 84 12 47 12S9 58 23 84Z"/><path d="M20 62l5-2M19 48l6 0M23 34l5 3M33 24l3 5M61 24l-3 5M71 34l-5 3M75 48l-6 0M74 62l-5-2"/>',
  /** A palm tree by the water. */
  palm: '<path class="art__wash" d="M10 80C22 68 50 68 62 80Z"/><path d="M34 77C35 58 42 44 53 33M41 77C41 60 47 46 56 35"/><path d="M54 33C46 20 32 20 24 30C34 27 45 28 54 33ZM54 33C52 18 40 9 28 11C38 15 47 22 54 33ZM54 33C58 17 72 11 83 17C72 19 61 23 54 33ZM54 33C67 26 82 32 86 45C76 37 65 33 54 33ZM54 33C64 38 69 50 66 61C63 50 59 41 54 33Z"/><path d="M8 78C22 70 46 70 60 78"/><path d="M6 88q8-6 16 0t16 0t16 0t16 0t16 0"/>',
  /** A wooden house and a palm tree. */
  house: '<path class="art__wash" d="M16 44H64V84H16Z"/><path d="M6 44L37 18L68 44Z"/><path d="M13 44V82H61V44"/><path d="M31 82V58H44V82"/><path d="M18 54h8v11h-8zM49 54h8v11h-8z"/><path d="M32 37h10"/><path d="M80 82C77 66 77 54 80 41"/><path d="M80 41C74 32 67 32 62 36M80 41C78 29 72 24 65 23M80 41C83 30 88 27 93 28M80 41C87 37 92 41 93 48"/><path d="M4 82H92"/>',
  /** A minibus. */
  guagua: '<path class="art__wash" d="M12 70V38C12 32 16 28 22 28H68C78 28 86 40 90 54V70Z"/><path d="M8 66V34C8 28 12 24 18 24H64C74 24 82 36 87 50V66H8Z"/><path d="M16 33H30V46H16ZM37 33H51V46H37ZM58 33H65C70 34 75 40 77 46H58Z"/><path d="M8 55H56V66"/><path d="M20 24V16H48V24"/><circle class="art__fill" cx="25" cy="68" r="8"/><circle class="art__fill" cx="68" cy="68" r="8"/><path d="M4 82H92"/>',
};

/**
 * One drawing.
 * @param {string} name - Key of ICONS.
 * @returns {string} The <svg>.
 * @throws {Error} When there is no such drawing.
 */
export function iconSvg(name) {
  if (!ICONS[name]) throw new Error(`No icon ${name}`);
  return `<svg viewBox="0 0 96 96" focusable="false">${ICONS[name]}</svg>`;
}
