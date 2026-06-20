/**
 * @file src/components/ResultsSummary.jsx
 * A one-line "Showing 1–8 of 42 podcasts" summary that sits between the
 * controls and the grid. It gives sighted users immediate feedback that their
 * search/filter actually changed the result set, and `aria-live` announces the
 * new count to screen-reader users after each change.
 *
 * @param {object} props
 * @param {number} props.start       1-based index of the first item on the page (0 if none).
 * @param {number} props.end         1-based index of the last item on the page.
 * @param {number} props.total       Total items across all pages (after filtering).
 * @param {boolean} props.isFiltered Whether any search/genre filter is active.
 * @param {() => void} props.onClear  Resets all controls; rendered as a button when filtered.
 */
export default function ResultsSummary({
  start,
  end,
  total,
  isFiltered,
  onClear,
}) {
  return (
    <div className="results-summary">
      {/* aria-live="polite" → the count is re-announced when it changes, but
          without interrupting the user mid-action. */}
      <p className="results-summary__text" aria-live="polite">
        {total === 0
          ? "No matching podcasts"
          : `Showing ${start}–${end} of ${total} podcast${total === 1 ? "" : "s"}`}
      </p>
      {/* Offer a quick escape hatch only when a filter is narrowing things. */}
      {isFiltered && (
        <button
          type="button"
          className="results-summary__clear"
          onClick={onClear}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
