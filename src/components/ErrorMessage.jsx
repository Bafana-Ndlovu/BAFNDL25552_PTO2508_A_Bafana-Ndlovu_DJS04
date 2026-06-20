/**
 * @file src/components/ErrorMessage.jsx
 * Renders an error state with a human-readable message and an optional retry
 * button. Used when the API fetch in App.jsx throws.
 *
 * role="alert" makes screen readers announce the message immediately, which
 * matches the urgency of a failed load.
 *
 * @param {object} props
 * @param {string} props.message Plain-language description of what went wrong.
 * @param {() => void} [props.onRetry] Optional handler — when provided, a retry button is shown.
 */
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status status--error" role="alert">
      <p className="status__text">{message}</p>
      {/* Render the button only when the parent passed a retry handler.
          That way this component is reusable for fatal errors too. */}
      {onRetry && (
        <button type="button" className="status__retry" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
