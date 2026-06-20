/**
 * @file src/components/Pagination.jsx
 * Page navigation: Previous / numbered pages / Next.
 *
 * Stateless — it receives the current page and total page count and reports
 * the page the user wants via `onPageChange`. The parent owns the page number
 * (in the controls reducer), so the active page survives searches, filters,
 * and sorts. Because changing a filter resets the page to 1 upstream, this
 * component never has to know about those other controls.
 *
 * For large page counts it shows a windowed range with "…" gaps rather than
 * every number, so the control stays compact.
 *
 * @param {object} props
 * @param {number} props.page        1-based current page.
 * @param {number} props.totalPages  Total number of pages (>= 1).
 * @param {(page: number) => void} props.onPageChange  Requests a page change.
 */
export default function Pagination({ page, totalPages, onPageChange }) {
  // Nothing to navigate when there's a single page — render nothing.
  if (totalPages <= 1) return null;

  const pages = buildPageList(page, totalPages);
  const isFirst = page <= 1;
  const isLast = page >= totalPages;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="pagination__btn"
        onClick={() => onPageChange(page - 1)}
        disabled={isFirst}
      >
        ‹ Prev
      </button>

      <ul className="pagination__list">
        {pages.map((entry, index) =>
          entry === "gap" ? (
            // A non-interactive ellipsis standing in for skipped pages.
            <li
              key={`gap-${index}`}
              className="pagination__gap"
              aria-hidden="true"
            >
              …
            </li>
          ) : (
            <li key={entry}>
              <button
                type="button"
                className={
                  "pagination__page" +
                  (entry === page ? " pagination__page--active" : "")
                }
                // aria-current tells assistive tech which page is showing.
                aria-current={entry === page ? "page" : undefined}
                onClick={() => onPageChange(entry)}
              >
                {entry}
              </button>
            </li>
          ),
        )}
      </ul>

      <button
        type="button"
        className="pagination__btn"
        onClick={() => onPageChange(page + 1)}
        disabled={isLast}
      >
        Next ›
      </button>
    </nav>
  );
}

/**
 * Build the list of page tokens to render: page numbers plus `"gap"` markers
 * where a run of pages is collapsed to an ellipsis. Always includes the first
 * and last page and a window around the current page.
 *
 * Example (current = 6, total = 12): `[1, "gap", 5, 6, 7, "gap", 12]`.
 *
 * @param {number} current     The active page.
 * @param {number} total       Total page count.
 * @param {number} [siblings]  How many pages to show either side of current.
 * @returns {Array<number|"gap">}
 */
function buildPageList(current, total, siblings = 1) {
  // Few enough pages? Just list them all — no gaps needed.
  const MAX_WITHOUT_GAPS = 7;
  if (total <= MAX_WITHOUT_GAPS) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  // The window of pages directly around the current one, clamped to range.
  const left = Math.max(2, current - siblings);
  const right = Math.min(total - 1, current + siblings);

  const list = [1]; // first page is always shown
  if (left > 2) list.push("gap"); // collapse the run after page 1
  for (let p = left; p <= right; p += 1) list.push(p);
  if (right < total - 1) list.push("gap"); // collapse the run before the last
  list.push(total); // last page is always shown
  return list;
}
