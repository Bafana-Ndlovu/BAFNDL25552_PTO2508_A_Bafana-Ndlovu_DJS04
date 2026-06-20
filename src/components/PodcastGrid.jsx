/**
 * @file src/components/PodcastGrid.jsx
 * Renders the responsive grid of podcast preview cards.
 *
 * This component is the glue between the raw API shape and the dumb
 * presentational card. It resolves each show's genre ids to {id, title}
 * pairs via the static genre map before handing them down, so the card
 * stays decoupled from the API and from `data.js`.
 *
 * Layout is handled entirely by CSS Grid (see `.grid` in styles.css).
 *
 * @param {object} props
 * @param {Array<object>} props.shows  Raw show objects from the API.
 */
import PodcastPreviewCard from "./PodcastPreviewCard.jsx";
import { resolveGenres } from "../utils/genres.js";

export default function PodcastGrid({ shows }) {
  return (
    // role="list" is a defensive hint — Safari + VoiceOver used to drop the
    // implicit list role when `list-style: none` was applied. Cheap to keep.
    <ul className="grid" role="list">
      {shows.map((show) => (
        // `show.id` from the API is unique and stable — perfect React key.
        <li key={show.id} className="grid__item">
          <PodcastPreviewCard
            title={show.title}
            image={show.image}
            seasons={show.seasons}
            genres={resolveGenres(show.genres)}
            updated={show.updated}
          />
        </li>
      ))}
    </ul>
  );
}
