/**
 * @file src/components/LoadingIndicator.jsx
 * Pure presentational component shown while the initial fetch is in flight.
 * Takes no props — there is nothing to vary.
 *
 * Accessibility notes:
 *   - role="status" + aria-live="polite" tells screen readers to announce the
 *     text without interrupting whatever the user is currently hearing.
 *   - aria-hidden on the spinner hides the decorative animation from
 *     assistive tech — the text already conveys the meaning.
 */
export default function LoadingIndicator() {
  return (
    <div className="status" role="status" aria-live="polite">
      <div className="status__spinner" aria-hidden="true" />
      <p className="status__text">Loading podcasts…</p>
    </div>
  );
}
