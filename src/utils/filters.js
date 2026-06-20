/**
 * @file src/utils/filters.js
 * Pure, framework-free helpers that turn the raw show list into what the
 * screen actually displays. The data flows through them in a fixed order:
 *
 *     search  →  filter (genre)  →  sort  →  paginate
 *
 * Every function here is pure: same input → same output, no mutation, no
 * React. That keeps the logic trivial to reason about and to unit-test, and
 * it lets `App` derive the visible list with a single `useMemo`.
 */

/**
 * The sort options offered in the UI. Kept here (next to the sorting logic)
 * so the dropdown and the comparator can never drift out of sync — both read
 * from this one list.
 *
 * @type {ReadonlyArray<{value: string, label: string}>}
 */
export const SORT_OPTIONS = Object.freeze([
  { value: "newest", label: "Newest" },
  { value: "title-asc", label: "Title A–Z" },
  { value: "title-desc", label: "Title Z–A" },
]);

/**
 * Default number of cards shown per page. Chosen as a multiple of the widest
 * grid (5 columns) so a full page fills complete rows with no empty gaps on
 * the last row — i.e. 10 = two full rows of five.
 */
export const PAGE_SIZE = 10;

/** Sentinel meaning "no genre filter applied" (the dropdown's default). */
export const ALL_GENRES = "all";

/**
 * Filter shows whose title contains the query as a substring
 * (case-insensitive). Matches *any part* of the title, not just the start,
 * so typing "war" finds "Hardcore History: War".
 *
 * @param {Array<object>} shows The list to narrow.
 * @param {string} query        Raw user input; whitespace and case are ignored.
 * @returns {Array<object>}      A new array — the input is never mutated.
 */
export function searchByTitle(shows, query) {
  const term = query.trim().toLowerCase();
  // Empty query is a no-op: return the list unchanged so callers don't have
  // to special-case "the user hasn't typed anything yet".
  if (term === "") return shows;
  return shows.filter((show) => show.title.toLowerCase().includes(term));
}

/**
 * Keep only shows tagged with the given genre id.
 *
 * @param {Array<object>} shows         The list to narrow.
 * @param {number|string} genreId       A numeric genre id, or {@link ALL_GENRES}.
 * @returns {Array<object>}             A new array (or the same one when no filter).
 */
export function filterByGenre(shows, genreId) {
  // `ALL_GENRES` (or anything falsy) means "don't filter".
  if (genreId === ALL_GENRES || genreId == null) return shows;
  // The dropdown hands us a string value; coerce so "3" matches the API's 3.
  const id = Number(genreId);
  return shows.filter(
    (show) => Array.isArray(show.genres) && show.genres.includes(id),
  );
}

/**
 * Return a sorted copy of `shows` for the given sort key.
 *
 * - `"newest"`     → most recently updated first (descending `updated` date).
 * - `"title-asc"`  → A→Z, using locale-aware comparison.
 * - `"title-desc"` → Z→A.
 *
 * Uses `slice()` first so the original array is never reordered in place —
 * mutating shared state is a classic source of "why did the list change?"
 * bugs in React.
 *
 * @param {Array<object>} shows The list to sort.
 * @param {string} sortKey      One of {@link SORT_OPTIONS}'s `value`s.
 * @returns {Array<object>}     A new, sorted array.
 */
export function sortShows(shows, sortKey) {
  const copy = shows.slice();
  switch (sortKey) {
    case "title-asc":
      // `localeCompare` handles accents/case better than `<` on raw strings.
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case "title-desc":
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    case "newest":
    default:
      // `new Date(...)` parses the ISO string; newer (larger) dates come first.
      return copy.sort(
        (a, b) => new Date(b.updated) - new Date(a.updated),
      );
  }
}

/**
 * Slice a list into a single page and report the paging metadata the UI needs.
 *
 * The requested `page` is clamped into the valid range, so a stale page number
 * (e.g. you were on page 5, then a search left only 2 pages) can never produce
 * an empty slice — it falls back to the last real page.
 *
 * @param {Array<object>} items The full, already-filtered/sorted list.
 * @param {number} page          1-based page number requested by the UI.
 * @param {number} [pageSize]    Items per page; defaults to {@link PAGE_SIZE}.
 * @returns {{
 *   items: Array<object>,
 *   page: number,
 *   totalPages: number,
 *   totalItems: number,
 *   start: number,
 *   end: number
 * }} 
 */
export function paginate(items, page, pageSize = PAGE_SIZE) {
  const totalItems = items.length;
  // At least 1 page even when empty, so the UI has something coherent to show.
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  // Clamp the requested page into [1, totalPages].
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageItems = items.slice(startIndex, startIndex + pageSize);
  return {
    items: pageItems,
    page: safePage,
    totalPages,
    totalItems,
    // 1-based, inclusive bounds for a "Showing 1–8 of 42" style summary.
    start: totalItems === 0 ? 0 : startIndex + 1,
    end: startIndex + pageItems.length,
  };
}
