/**
 * @file src/App.jsx
 * Root component for the podcast explorer.
 *
 * Responsibilities:
 *   - Fetch the show list once on mount (and again when the user retries).
 *   - Own the browsing controls (search / genre / sort / page) via a reducer.
 *   - Derive the visible slice of shows by running them through one pipeline:
 *         search → filter (genre) → sort → paginate
 *   - Render the controls toolbar, a results summary, the grid (or an
 *     empty/error/loading state), and the pagination footer.
 *
 * State design (see also src/state/controlsReducer.js):
 *   - The fetched `shows` and the request `status` are plain `useState` — they
 *     describe the network, not the user's browsing choices.
 *   - All four browsing controls live in ONE reducer object so they stay in
 *     sync and so the "reset to page 1 when a filter changes" rule lives in a
 *     single place.
 *   - The displayed list is *derived* with `useMemo`, never stored. There is
 *     no way for the controls and the visible cards to disagree, because the
 *     cards are recomputed from the controls on every render.
 */
import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { fetchShows } from "./utils/api.js";
import { genreOptions } from "./utils/genres.js";
import {
  searchByTitle,
  filterByGenre,
  sortShows,
  paginate,
  SORT_OPTIONS,
  ALL_GENRES,
} from "./utils/filters.js";
import {
  controlsReducer,
  initialControls,
  ControlsAction,
} from "./state/controlsReducer.js";
import { useDebouncedValue } from "./hooks/useDebouncedValue.js";
import ControlsBar from "./components/ControlsBar.jsx";
import ResultsSummary from "./components/ResultsSummary.jsx";
import PodcastGrid from "./components/PodcastGrid.jsx";
import Pagination from "./components/Pagination.jsx";
import LoadingIndicator from "./components/LoadingIndicator.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import EmptyState from "./components/EmptyState.jsx";

export default function App() {
  // ---- Network state: describes the fetch, not the user's choices ----
  const [shows, setShows] = useState([]); //   raw array of shows from the API
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "ready"
  const [error, setError] = useState(""); //   human-readable error text
  const [reloadKey, setReloadKey] = useState(0); // bump to re-run the fetch (retry)

  // ---- Browsing controls: one reducer object keeps them all in sync ----
  const [controls, dispatch] = useReducer(controlsReducer, initialControls);
  const { search, genre, sort, page, pageSize } = controls;

  // The text input updates `search` on every keystroke (so it feels instant),
  // but filtering reads this debounced copy so we don't re-run the pipeline on
  // every character. 250 ms is short enough to still feel "live".
  const debouncedSearch = useDebouncedValue(search, 250);

  // ---- Fetch the shows once on mount (re-run on retry) ----
  useEffect(() => {
    // Cancel a stale request if the effect re-runs (retry) or we unmount, so a
    // late response can't overwrite newer state.
    const controller = new AbortController();
    let cancelled = false;

    async function load() {
      setStatus("loading");
      setError("");
      try {
        const showsData = await fetchShows(controller.signal);
        if (cancelled) return;
        setShows(showsData);
        setStatus("ready");
      } catch (err) {
        if (cancelled || err.name === "AbortError") return;
        setError(err.message || "Something went wrong while loading podcasts.");
        setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [reloadKey]);

  // ---- Derive the visible list: search → filter → sort → paginate ----
  // Split into two memos: the expensive search/filter/sort only re-runs when
  // the data or those controls change, while pagination (cheap) re-runs when
  // the page changes too.
  const processed = useMemo(() => {
    const searched = searchByTitle(shows, debouncedSearch);
    const filtered = filterByGenre(searched, genre);
    return sortShows(filtered, sort);
  }, [shows, debouncedSearch, genre, sort]);

  const pageData = useMemo(
    () => paginate(processed, page, pageSize),
    [processed, page, pageSize],
  );

  // ---- Stable handlers (dispatch is stable, so these never change) ----
  const handleSearchChange = useCallback(
    (value) => dispatch({ type: ControlsAction.SET_SEARCH, payload: value }),
    [],
  );
  const handleGenreChange = useCallback(
    (value) => dispatch({ type: ControlsAction.SET_GENRE, payload: value }),
    [],
  );
  const handleSortChange = useCallback(
    (value) => dispatch({ type: ControlsAction.SET_SORT, payload: value }),
    [],
  );
  const handlePageChange = useCallback((nextPage) => {
    dispatch({ type: ControlsAction.SET_PAGE, payload: nextPage });
    // Jump back to the top so the new page starts at the first card, not
    // wherever the old page's scroll position happened to land.
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const handleReset = useCallback(
    () => dispatch({ type: ControlsAction.RESET }),
    [],
  );
  const handleRetry = useCallback(() => setReloadKey((k) => k + 1), []);

  // A filter is "active" when the user has searched or picked a genre — used
  // to decide whether to offer a "Clear filters" affordance.
  const isFiltered = debouncedSearch.trim() !== "" || genre !== ALL_GENRES;

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-inner">
          <div className="app__brand">
            <span className="app__logo" role="img" aria-label="Microphone">
              🎙️
            </span>
            <h1 className="app__title">Podcast App</h1>
          </div>
        </div>
      </header>

      <main className="app__main">
        {status === "loading" && <LoadingIndicator />}

        {status === "error" && (
          <ErrorMessage message={error} onRetry={handleRetry} />
        )}

        {/* The whole browsing UI only appears once the fetch succeeded. The
            controls stay mounted across searches/sorts/pages, so their state
            (and focus) is never thrown away. */}
        {status === "ready" && (
          <>
            <ControlsBar
              search={search}
              onSearchChange={handleSearchChange}
              genre={genre}
              genreOptions={genreOptions}
              allGenresValue={ALL_GENRES}
              onGenreChange={handleGenreChange}
              sort={sort}
              sortOptions={SORT_OPTIONS}
              onSortChange={handleSortChange}
            />

            {/* Only surface the summary/clear row while a search or filter is
                active — the default view stays clean, like the reference. */}
            {isFiltered && (
              <ResultsSummary
                start={pageData.start}
                end={pageData.end}
                total={pageData.totalItems}
                isFiltered={isFiltered}
                onClear={handleReset}
              />
            )}

            {/* Three mutually-exclusive outcomes once ready:
                1. The API genuinely returned nothing.
                2. A filter matched nothing (offer a reset).
                3. We have results → grid + pagination. */}
            {shows.length === 0 ? (
              <EmptyState />
            ) : pageData.totalItems === 0 ? (
              <EmptyState
                message="No podcasts match your search and filters."
                onClear={handleReset}
              />
            ) : (
              <>
                <PodcastGrid shows={pageData.items} />
                <Pagination
                  page={pageData.page}
                  totalPages={pageData.totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </>
        )}
      </main>

      <footer className="app__footer">
        <p>Podcast App</p>
      </footer>
    </div>
  );
}
