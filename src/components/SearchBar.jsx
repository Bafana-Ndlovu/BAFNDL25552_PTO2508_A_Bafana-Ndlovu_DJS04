/**
 * @file src/components/SearchBar.jsx
 * Controlled text input for searching podcasts by title.
 *
 * Presentational and fully controlled: the current text lives in the parent,
 * and every keystroke calls `onChange`. The parent debounces that value before
 * it reaches the filtering pipeline (see `useDebouncedValue`), so this
 * component stays simple and the typing experience stays instant.
 *
 * Wrapped in a <form> so pressing Enter is a no-op-safe "submit" (we filter
 * live, so there's nothing to do on submit except stop the page reloading) —
 * this satisfies users who expect to press Enter and keyboard-only flows.
 *
 * @param {object} props
 * @param {string} props.value            Current search text (from parent state).
 * @param {(next: string) => void} props.onChange Called with the new text on every keystroke.
 */
export default function SearchBar({ value, onChange }) {
  return (
    <form
      className="control control--search"
      role="search"
      // We filter as the user types, so a real submit would only cause a full
      // page reload. Prevent it and keep the typed value as-is.
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="control__label" htmlFor="search-input">
        Search
      </label>
      <div className="search">
        <input
          id="search-input"
          className="search__input"
          type="search"
          placeholder="Search podcasts…"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          // Native clear button on some browsers; autocomplete off keeps the
          // dropdown of past searches from covering results.
          autoComplete="off"
        />
        {/* Show a clear button only when there's something to clear. */}
        {value && (
          <button
            type="button"
            className="search__clear"
            aria-label="Clear search"
            onClick={() => onChange("")}
          >
            ×
          </button>
        )}
      </div>
    </form>
  );
}
