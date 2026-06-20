/**
 * @file src/state/controlsReducer.js
 * Centralised state for every browsing control — search text, genre filter,
 * sort order, and current page — kept in a single object and updated through
 * one reducer.
 *
 * Why a reducer instead of four separate `useState`s?
 *   - **One source of truth.** Search, filter, sort, and page are read
 *     together on every render, so keeping them in one object means they can
 *     never be momentarily out of sync.
 *   - **Co-located rules.** The "changing a filter resets you to page 1" rule
 *     lives in exactly one place (here) instead of being re-implemented at
 *     each call site. Forget it once and pagination silently breaks.
 *
 * The reducer is pure (no side effects), so it is easy to test in isolation.
 */
import { ALL_GENRES, SORT_OPTIONS, PAGE_SIZE } from "../utils/filters.js";

/**
 * @typedef {object} ControlsState
 * @property {string} search   Current search text (raw, not debounced).
 * @property {number|string} genre  Selected genre id, or {@link ALL_GENRES}.
 * @property {string} sort     Active sort key (one of {@link SORT_OPTIONS}).
 * @property {number} page     1-based current page.
 * @property {number} pageSize Items per page.
 */

/**
 * The state every control starts in: no search, all genres, newest-first,
 * first page.
 *
 * @type {ControlsState}
 */
export const initialControls = {
  search: "",
  genre: ALL_GENRES,
  sort: SORT_OPTIONS[0].value, // "newest"
  page: 1,
  pageSize: PAGE_SIZE,
};

/**
 * Action type constants. Using named constants (rather than bare strings at
 * the dispatch sites) means a typo throws a clear error instead of silently
 * doing nothing.
 *
 * @readonly
 * @enum {string}
 */
export const ControlsAction = Object.freeze({
  SET_SEARCH: "SET_SEARCH",
  SET_GENRE: "SET_GENRE",
  SET_SORT: "SET_SORT",
  SET_PAGE: "SET_PAGE",
  RESET: "RESET",
});

/**
 * Reducer for the browsing controls.
 *
 * Note the shared rule: changing the **search**, **genre**, or **sort** snaps
 * `page` back to 1, because the page you were on probably doesn't exist in the
 * newly-filtered result set. Only `SET_PAGE` moves the page without touching
 * the other controls — that is what keeps every selection intact while you
 * navigate between pages.
 *
 * @param {ControlsState} state  Current state.
 * @param {{type: string, payload?: *}} action Dispatched action.
 * @returns {ControlsState}       The next state (always a new object).
 */
export function controlsReducer(state, action) {
  switch (action.type) {
    case ControlsAction.SET_SEARCH:
      return { ...state, search: action.payload, page: 1 };

    case ControlsAction.SET_GENRE:
      return { ...state, genre: action.payload, page: 1 };

    case ControlsAction.SET_SORT:
      return { ...state, sort: action.payload, page: 1 };

    case ControlsAction.SET_PAGE:
      // Deliberately does NOT reset anything else — search/filter/sort persist.
      return { ...state, page: action.payload };

    case ControlsAction.RESET:
      // Back to defaults, but keep the page size the app was configured with.
      return { ...initialControls, pageSize: state.pageSize };

    default:
      // An unknown action is a programming error — surface it loudly in dev.
      throw new Error(`Unknown controls action: ${action.type}`);
  }
}
