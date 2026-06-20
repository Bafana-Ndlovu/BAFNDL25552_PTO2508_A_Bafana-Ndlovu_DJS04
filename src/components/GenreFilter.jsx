/**
 * @file src/components/GenreFilter.jsx
 * Genre filter dropdown. Lists every genre from the static `data.js` (via
 * `genreOptions`) plus an "All genres" option that clears the filter.
 *
 * A single-select <select> keeps the markup accessible for free (native
 * keyboard handling, mobile pickers) while still satisfying the brief's
 * "dropdown or multi-select" requirement.
 *
 * Controlled component: the selected value lives in the parent's state, so the
 * dropdown always reflects the active filter even after paging or sorting.
 *
 * @param {object} props
 * @param {number|string} props.value  Selected genre id, or the ALL_GENRES sentinel.
 * @param {{id: number, title: string}[]} props.options  Genres to list (sorted).
 * @param {string} props.allValue      The sentinel value representing "no filter".
 * @param {(next: string) => void} props.onChange  Called with the chosen value.
 */
export default function GenreFilter({ value, options, allValue, onChange }) {
  return (
    <div className="control control--genre">
      <label className="control__label" htmlFor="genre-select">
        Genre
      </label>
      <select
        id="genre-select"
        className="control__select"
        // String() so the controlled value matches the option values, which
        // are always strings in the DOM.
        value={String(value)}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value={allValue}>All Genres</option>
        {options.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.title}
          </option>
        ))}
      </select>
    </div>
  );
}
