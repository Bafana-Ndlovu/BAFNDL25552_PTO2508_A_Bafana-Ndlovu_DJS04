/**
 * @file src/utils/genres.js
 * Helpers for translating the API's numeric genre ids into displayable
 * `{id, title}` pairs, using the static genre list bundled in `data.js`.
 *
 * The lookup is built once at module load and reused — Map gives O(1)
 * lookups, which matters when a show with several genres renders many times.
 */
import { genres } from "../data.js";

/**
 * Lookup of `genre id → title`, built once at module load from the static
 * genre list. Importers get the same Map instance every time.
 *
 * @type {Map<number, string>}
 */
export const genreMap = new Map(genres.map((g) => [g.id, g.title]));

/**
 * Genres as `{id, title}` pairs, sorted A→Z by title, ready to populate the
 * filter dropdown. Built once at module load. Sorting here (rather than in the
 * component) keeps the dropdown order stable and the component dumb.
 *
 * @type {{id: number, title: string}[]}
 */
export const genreOptions = genres
  .map((g) => ({ id: g.id, title: g.title }))
  .sort((a, b) => a.title.localeCompare(b.title));

/**
 * Resolve an array of genre ids to `{id, title}` pairs.
 * Unknown ids are filtered out silently so a single bad id can't break the
 * card render. Keeping the id alongside the title lets consumers use it as a
 * React key — safer than keying on the title text, which could repeat.
 *
 * @param {number[]} ids
 * @returns {{id: number, title: string}[]}
 */
export function resolveGenres(ids) {
  // Defensive: the API has occasionally returned `null` here instead of [].
  if (!Array.isArray(ids)) return [];
  return ids
    .map((id) => ({ id, title: genreMap.get(id) }))
    // Drop anything where the id wasn't in our static map.
    .filter((g) => typeof g.title === "string" && g.title.length > 0);
}
