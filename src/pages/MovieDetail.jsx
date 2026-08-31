import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  Calendar,
  Clock,
  Play,
  Star,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MovieCard from "../components/MovieCard";

import {
  BACKDROP_URL,
  IMAGE_URL,
  tmdbFetch,
} from "../lib/tmdb";

function MovieDetail() {
  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [movie, setMovie] =
    useState(null);

  const [cast, setCast] =
    useState([]);

  const [
    recommendations,
    setRecommendations,
  ] = useState([]);

  const [trailer, setTrailer] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  const loadMovie =
    async () => {
      try {
        setLoading(true);
        setError(false);

        const [
          movieData,
          creditsData,
          recommendationData,
          videosData,
        ] =
          await Promise.all([
            tmdbFetch(
              `/movie/${id}`,
              {
                language:
                  "id-ID",
              }
            ),

            tmdbFetch(
              `/movie/${id}/credits`,
              {
                language:
                  "id-ID",
              }
            ),

            tmdbFetch(
              `/movie/${id}/recommendations`,
              {
                language:
                  "id-ID",
                page: 1,
              }
            ),

            tmdbFetch(
              `/movie/${id}/videos`,
              {
                language:
                  "en-US",
              }
            ),
          ]);

        setMovie(
          movieData
        );

        setCast(
          creditsData.cast?.slice(
            0,
            8
          ) || []
        );

        setRecommendations(
          recommendationData.results?.slice(
            0,
            12
          ) || []
        );

        const videos =
          videosData.results ||
          [];

        const foundTrailer =
          videos.find(
            (video) =>
              video.site ===
                "YouTube" &&
              video.type ===
                "Trailer" &&
              video.official
          ) ||
          videos.find(
            (video) =>
              video.site ===
                "YouTube" &&
              video.type ===
                "Trailer"
          );

        setTrailer(
          foundTrailer ||
            null
        );
      } catch (error) {
        console.error(
          "Gagal memuat movie:",
          error
        );

        setError(true);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadMovie();
  }, [id]);

  const watchTrailer =
    () => {
      if (!trailer) {
        return;
      }

      window.open(
        `https://www.youtube.com/watch?v=${trailer.key}`,
        "_blank",
        "noopener,noreferrer"
      );
    };

  if (loading) {
    return (
      <div className="detail-full-loading">

        <div className="big-loader" />

        <p>
          Loading movie...
        </p>

      </div>
    );
  }

  if (
    error ||
    !movie
  ) {
    return (
      <div className="detail-full-loading">

        <h2>
          Movie not found
        </h2>

        <button
          className="primary-button"
          onClick={() =>
            navigate("/")
          }
        >
          Back Home
        </button>

      </div>
    );
  }

  const hours =
    movie.runtime
      ? Math.floor(
          movie.runtime /
            60
        )
      : 0;

  const minutes =
    movie.runtime
      ? movie.runtime %
        60
      : 0;

  return (
    <div className="page-shell">

      <Navbar />

      <section
        className="detail-hero"
        style={{
          backgroundImage:
            movie.backdrop_path
              ? `
                linear-gradient(
                  to right,
                  rgba(5,5,5,.98),
                  rgba(5,5,5,.67),
                  rgba(5,5,5,.25)
                ),
                linear-gradient(
                  to top,
                  #080808 0%,
                  transparent 65%
                ),
                url(${BACKDROP_URL}${movie.backdrop_path})
              `
              : `
                linear-gradient(
                  120deg,
                  #161616,
                  #080808
                )
              `,
        }}
      >

        <div className="detail-container">

          <div className="detail-poster">

            {movie.poster_path ? (
              <img
                src={`${IMAGE_URL}${movie.poster_path}`}
                alt={
                  movie.title
                }
              />
            ) : (
              <div className="no-poster">
                No Image
              </div>
            )}

          </div>

          <div className="detail-copy">

            <p className="eyebrow">
              MOVIE
            </p>

            <h1>
              {
                movie.title
              }
            </h1>

            {movie.tagline && (
              <p className="detail-tagline">
                “
                {
                  movie.tagline
                }
                ”
              </p>
            )}

            <div className="detail-meta">

              <span className="yellow">

                <Star
                  size={16}
                  fill="currentColor"
                />

                {movie.vote_average
                  ? movie.vote_average.toFixed(
                      1
                    )
                  : "N/A"}

              </span>

              <span>

                <Calendar
                  size={15}
                />

                {movie.release_date?.slice(
                  0,
                  4
                ) ||
                  "N/A"}

              </span>

              {movie.runtime >
                0 && (
                <span>

                  <Clock
                    size={15}
                  />

                  {hours}h{" "}
                  {minutes}m

                </span>
              )}

              <span className="quality-badge">
                HD
              </span>

            </div>

            <div className="genre-pills">

              {movie.genres?.map(
                (
                  genre
                ) => (
                  <span
                    key={
                      genre.id
                    }
                  >
                    {
                      genre.name
                    }
                  </span>
                )
              )}

            </div>

            <p className="detail-overview">
              {movie.overview ||
                "Deskripsi film belum tersedia."}
            </p>

            <div className="hero-actions">

              <button
                className="primary-button"
                onClick={
                  watchTrailer
                }
                disabled={
                  !trailer
                }
              >

                <Play
                  size={18}
                  fill="currentColor"
                />

                {trailer
                  ? "Watch Trailer"
                  : "Trailer Unavailable"}

              </button>

              <button
                className="secondary-button"
                onClick={() =>
                  navigate(-1)
                }
              >
                Back
              </button>

            </div>

          </div>

        </div>

      </section>

      <main className="detail-content-area">

        {cast.length >
          0 && (
          <section className="detail-section">

            <p className="eyebrow">
              CAST
            </p>

            <h2>
              Pemeran
            </h2>

            <div className="cast-grid">

              {cast.map(
                (
                  person
                ) => (
                  <article
                    className="cast-card"
                    key={
                      person.id
                    }
                  >

                    <div className="cast-photo">

                      {person.profile_path ? (
                        <img
                          src={`${IMAGE_URL}${person.profile_path}`}
                          alt={
                            person.name
                          }
                          loading="lazy"
                        />
                      ) : (
                        <span>
                          ?
                        </span>
                      )}

                    </div>

                    <h3>
                      {
                        person.name
                      }
                    </h3>

                    <p>
                      {
                        person.character
                      }
                    </p>

                  </article>
                )
              )}

            </div>

          </section>
        )}

        {recommendations.length >
          0 && (
          <section className="detail-section">

            <div className="section-heading">

              <div>

                <p className="eyebrow">
                  YOU MAY ALSO LIKE
                </p>

                <h2>
                  Recommended Movies
                </h2>

              </div>

            </div>

            <div className="movie-grid">

              {recommendations.map(
                (
                  item
                ) => (
                  <MovieCard
                    key={
                      item.id
                    }
                    item={
                      item
                    }
                    type="movie"
                  />
                )
              )}

            </div>

          </section>
        )}

      </main>

      <Footer />

    </div>
  );
}

export default MovieDetail;