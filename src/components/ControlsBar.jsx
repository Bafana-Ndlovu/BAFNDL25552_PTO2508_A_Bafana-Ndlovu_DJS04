/**
 * @file src/components/ControlsBar.jsx
 * Layout container that groups the three browsing controls — search, genre
 * filter, and sort — into one responsive toolbar above the grid.
 *
 * It owns no state itself; it just wires each child control to the matching
 * value and change handler passed down from `App`. Keeping the wiring in one
 * place makes the toolbar easy to rearrange and keeps `App`'s JSX readable.
 *
 * @param {object} props
 * @param {string} props.search                    Current search text.
 * @param {(next: string) => void} props.onSearchChange
 * @param {number|string} props.genre              Selected genre id / sentinel.
 * @param {{id: number, title: string}[]} props.genreOptions
 * @param {string} props.allGenresValue            Sentinel for "no genre filter".
 * @param {(next: string) => void} props.onGenreChange
 * @param {string} props.sort                       Active sort key.
 * @param {ReadonlyArray<{value: string, label: string}>} props.sortOptions
 * @param {(next: string) => void} props.onSortChange
 */
import SearchBar from "./SearchBar.jsx";
import GenreFilter from "./GenreFilter.jsx";
import SortSelect from "./SortSelect.jsx";

export default function ControlsBar({
  search,
  onSearchChange,
  genre,
  genreOptions,
  allGenresValue,
  onGenreChange,
  sort,
  sortOptions,
  onSortChange,
}) {
  return (
    <section className="controls" aria-label="Search, filter and sort">
      <SearchBar value={search} onChange={onSearchChange} />
      <GenreFilter
        value={genre}
        options={genreOptions}
        allValue={allGenresValue}
        onChange={onGenreChange}
      />
      <SortSelect value={sort} options={sortOptions} onChange={onSortChange} />
    </section>
  );
}
