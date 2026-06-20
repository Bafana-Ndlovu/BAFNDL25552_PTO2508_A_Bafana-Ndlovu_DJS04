/**
 * @file src/utils/api.js
 * Thin wrapper around the Podcast API at https://podcast-api.netlify.app.
 *
 * Only the show list is fetched from the network — genre data is bundled
 * statically in `src/data.js`, so there's no need for the per-genre endpoint.
 *
 *   GET /shows  → array of show previews (id, title, image, seasons, genres, updated, …)
 *
 * Keeping the network code isolated here means components never touch
 * `fetch` directly — easier to test, easier to swap in a mock later.
 */

// Base URL kept as a module-level constant so it's defined once and easy to
// change (e.g. point at a staging API) without hunting through the code.
const BASE_URL = "https://podcast-api.netlify.app";

/**
 * Fetch the full list of podcast show previews.
 *
 * @param {AbortSignal} [signal] Optional signal so callers can cancel a stale request.
 * @returns {Promise<Array<object>>} Raw show objects from the API.
 * @throws {Error} When the response status is not 2xx.
 */
export async function fetchShows(signal) {
  // Passing the signal through means a caller-side abort propagates here and
  // makes `fetch` reject with an AbortError.
  const res = await fetch(`${BASE_URL}/shows`, { signal });
  // `fetch` only rejects on network failures — HTTP errors (404, 500…) come
  // back as a normal response with `ok: false`, so we throw manually.
  if (!res.ok) {
    throw new Error(`Failed to load shows (HTTP ${res.status})`);
  }
  return res.json();
}
