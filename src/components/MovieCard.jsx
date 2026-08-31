import {
  useNavigate,
} from "react-router-dom";

import {
  Play,
  Star,
} from "lucide-react";

import {
  IMAGE_URL,
} from "../lib/tmdb";

function MovieCard({
  item,
  type = "movie",
}) {
  const navigate =
    useNavigate();

  const isSeries =
    type === "tv" ||
    type === "series";

  const title =
    item.title ||
    item.name ||
    "Untitled";

  const date =
    item.release_date ||
    item.first_air_date;

  const openDetail =
    () => {
      navigate(
        isSeries
          ? `/series/${item.id}`
          : `/movie/${item.id}`
      );
    };

  return (
    <article
      className="movie-card"
      onClick={
        openDetail
      }
    >

      <div className="poster-wrapper">

        {item.poster_path ? (
          <img
            src={`${IMAGE_URL}${item.poster_path}`}
            alt={title}
            loading="lazy"
          />
        ) : (
          <div className="no-poster">
            No Image
          </div>
        )}

        <div className="poster-dark-overlay" />

        <div className="poster-play">
          <Play
            size={22}
            fill="currentColor"
          />
        </div>

        <span className="movie-rating">
          <Star
            size={12}
            fill="currentColor"
          />

          {item.vote_average
            ? item.vote_average.toFixed(
                1
              )
            : "N/A"}
        </span>

      </div>

      <div className="movie-information">

        <h3>
          {title}
        </h3>

        <div>

          <span>
            {date?.slice(
              0,
              4
            ) || "N/A"}
          </span>

          <span>
            {isSeries
              ? "Series"
              : "Movie"}
          </span>

        </div>

      </div>

    </article>
  );
}

export default MovieCard;