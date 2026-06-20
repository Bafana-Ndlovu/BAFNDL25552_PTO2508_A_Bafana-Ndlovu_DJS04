/**
 * @file src/components/EmptyState.jsx
 * Shown when there are no podcasts to display. Two situations use it:
 *   1. The API returned an empty list (nothing to browse at all).
 *   2. The current search/genre filter matched nothing.
 *
 * The parent picks the message, and for case (2) passes an `onClear` handler
 * so the user can reset the filters and get back to a populated grid in one
 * click — much friendlier than leaving them on a dead end.
 *
 * @param {object} props
 * @param {string} [props.message]   What to tell the user. Defaults to the generic empty message.
 * @param {() => void} [props.onClear]  Optional reset handler; renders a "Clear filters" button when provided.
 */
export default function EmptyState({
  message = "No podcasts to show right now.",
  onClear,
}) {
  return (
    <div className="status" role="status">
      <p className="status__text">{message}</p>
      {/* Only offered when the empty state is caused by filters the user can undo. */}
      {onClear && (
        <button type="button" className="status__retry" onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  );
}
