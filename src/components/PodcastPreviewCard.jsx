/**
 * @file src/components/PodcastPreviewCard.jsx
 * A single podcast preview card — image, title, season count, genres, and a
 * relative "updated" timestamp.
 *
 * Stateless and presentational: the parent (PodcastGrid) does all the data
 * shaping (resolving genre ids → titles, etc.) and this component just
 * renders what it's given. Keeping it dumb makes it easier to reuse later
 * for related lists (favourites, search results, …).
 *
 * @param {object} props
 * @param {string} props.title                              Podcast title.
 * @param {string} [props.image]                            Cover image URL. Falls back to a placeholder.
 * @param {number} props.seasons                            Number of seasons.
 * @param {{id: number, title: string}[]} props.genres      Genres already resolved from ids.
 * @param {string} props.updated                            ISO 8601 string of the last-updated date.
 */
import { formatShowDate } from "../utils/formatDate.js";

// `#` and `%` so the string is valid inside a `data:` URI.
const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect fill='%23e2e8f0' width='200' height='200'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%2364748b'>No image</text></svg>";

export default function PodcastPreviewCard({
  title,
  image,
  seasons,
  genres,
  updated,
}) {
  // Pre-compute the display strings so the JSX below stays readable.
  const formattedDate = formatShowDate(updated);
  // Tiny pluralisation: "1 season" vs "3 seasons".
  const seasonLabel = seasons === 1 ? "1 season" : `${seasons} seasons`;

  return (
    <article className="card">
      <div className="card__media">
        <img
          className="card__image"
          src={image || PLACEHOLDER_IMAGE}
          alt={`Cover art for ${title}`}
          loading="lazy" // browser defers off-screen images until they're needed
        />
      </div>
      <div className="card__body">
        <h2 className="card__title">{title}</h2>
        <p className="card__seasons">{seasonLabel}</p>
        {/* Only show the genre list if the show actually has genres. */}
        {genres.length > 0 && (
          <ul className="card__genres" aria-label="Genres">
            {genres.map((g) => (
              // Using `g.id` as the key (not the title) — ids are guaranteed unique.
              <li key={g.id} className="card__genre">
                {g.title}
              </li>
            ))}
          </ul>
        )}
        {/* `formattedDate` is "" when the date was missing/invalid — skip the row then. */}
        {formattedDate && (
          <p className="card__updated">
            <span className="card__updated-label">Updated</span> {formattedDate}
          </p>
        )}
      </div>
    </article>
  );
}
