/**
 * @file src/components/SortSelect.jsx
 * Sort-order dropdown. Options come from `SORT_OPTIONS` in utils/filters.js,
 * the same list the comparator reads — so the labels shown here can never
 * drift from the sorts actually implemented.
 *
 * Controlled component: the active sort key lives in the parent's state.
 *
 * @param {object} props
 * @param {string} props.value   Active sort key.
 * @param {ReadonlyArray<{value: string, label: string}>} props.options  Sort choices.
 * @param {(next: string) => void} props.onChange  Called with the chosen key.
 */
export default function SortSelect({ value, options, onChange }) {
  return (
    <div className="control control--sort">
      <label className="control__label" htmlFor="sort-select">
        Sort
      </label>
      <select
        id="sort-select"
        className="control__select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
