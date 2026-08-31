import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  Search,
  Star,
  Play,
  X,
} from "lucide-react";

import "../App.css";
import "./SearchPage.css";

const API_URL =
  "https://api.themoviedb.org/3";

const IMAGE_URL =
  "https://image.tmdb.org/t/p/w500";

const BACKDROP_URL =
  "https://image.tmdb.org/t/p/original";

function SearchPage() {
  const navigate =
    useNavigate();

  const [query, setQuery] =
    useState("");

  const [results, setResults] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [searched, setSearched] =
    useState(false);

  const [featured, setFeatured] =
    useState(null);

  const token =
    import.meta.env.VITE_TMDB_TOKEN;

  useEffect(() => {
    const getFeatured =
      async () => {
        try {
          const response =
            await fetch(
              `${API_URL}/trending/movie/day?language=id-ID`,
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                  accept:
                    "application/json",
                },
              }
            );

          const data =
            await response.json();

          if (
            data.results &&
            data.results.length >
              0
          ) {
            setFeatured(
              data.results[0]
            );
          }
        } catch (error) {
          console.error(
            error
          );
        }
      };

    getFeatured();
  }, [token]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSearched(false);

      return;
    }

    const delay =
      setTimeout(() => {
        searchContent();
      }, 450);

    return () =>
      clearTimeout(delay);
  }, [query]);

  const searchContent =
    async () => {
      try {
        setLoading(true);

        const response =
          await fetch(
            `${API_URL}/search/multi?query=${encodeURIComponent(
              query
            )}&include_adult=false&language=id-ID&page=1`,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,

                accept:
                  "application/json",
              },
            }
          );

        const data =
          await response.json();

        const filtered =
          (data.results || [])
            .filter(
              (item) =>
                item.media_type ===
                  "movie" ||
                item.media_type ===
                  "tv"
            )
            .filter(
              (item) =>
                item.poster_path
            );

        setResults(filtered);
        setSearched(true);
      } catch (error) {
        console.error(
          error
        );
      } finally {
        setLoading(false);
      }
    };

  const openResult = (
    item
  ) => {
    if (
      item.media_type ===
      "tv"
    ) {
      navigate(
        `/series/${item.id}`
      );

      return;
    }

    navigate(
      `/movie/${item.id}`
    );
  };

  return (
    <div className="search-page">

      <div
        className="search-background"
        style={{
          backgroundImage:
            featured?.backdrop_path
              ? `
                linear-gradient(
                  to bottom,
                  rgba(8,8,8,.55),
                  rgba(8,8,8,.92) 55%,
                  #080808 100%
                ),
                linear-gradient(
                  to right,
                  rgba(8,8,8,.85),
                  rgba(8,8,8,.25)
                ),
                url(${BACKDROP_URL}${featured.backdrop_path})
              `
              : "none",
        }}
      />

      <header className="search-header">

        <button
          className="search-back"
          onClick={() =>
            navigate(-1)
          }
        >
          <ArrowLeft
            size={19}
          />
        </button>

        <div
          className="logo"
          onClick={() =>
            navigate("/")
          }
        >
          MOV<span>IX</span>
        </div>

        <div className="search-header-spacer" />

      </header>

      <main className="search-main">

        <section className="search-hero">

          <p className="search-eyebrow">
            DISCOVER
          </p>

          <h1>
            Find your next
            <span>
              {" "}
              favorite.
            </span>
          </h1>

          <p className="search-subtitle">
            Film dan series
            terbaik dalam satu
            pencarian.
          </p>

          <div className="search-box">

            <Search
              size={25}
            />

            <input
              type="text"
              placeholder="Search movies, series..."
              value={query}
              onChange={(e) =>
                setQuery(
                  e.target.value
                )
              }
              autoFocus
            />

            {query && (
              <button
                className="search-clear"
                onClick={() =>
                  setQuery("")
                }
              >
                <X
                  size={18}
                />
              </button>
            )}

          </div>

          {!query && (
            <div className="search-suggestions">

              <span>
                Try:
              </span>

              <button
                onClick={() =>
                  setQuery(
                    "Avengers"
                  )
                }
              >
                Avengers
              </button>

              <button
                onClick={() =>
                  setQuery(
                    "Batman"
                  )
                }
              >
                Batman
              </button>

              <button
                onClick={() =>
                  setQuery(
                    "One Piece"
                  )
                }
              >
                One Piece
              </button>

              <button
                onClick={() =>
                  setQuery(
                    "Wednesday"
                  )
                }
              >
                Wednesday
              </button>

            </div>
          )}

        </section>

        {loading && (
          <div className="search-loading-modern">

            <div className="search-loader" />

            <span>
              Searching...
            </span>

          </div>
        )}

        {!loading &&
          searched &&
          results.length ===
            0 && (
            <div className="search-empty-modern">

              <Search
                size={35}
              />

              <h2>
                Nothing found
              </h2>

              <p>
                Coba judul lain
                atau periksa
                penulisannya.
              </p>

            </div>
          )}

        {!loading &&
          results.length >
            0 && (
            <section className="search-results-modern">

              <div className="result-top">

                <div>

                  <p className="result-label">
                    SEARCH RESULTS
                  </p>

                  <h2>
                    Results for
                    <span>
                      {" "}
                      “{query}”
                    </span>
                  </h2>

                </div>

                <p className="result-count">
                  {
                    results.length
                  }{" "}
                  titles
                </p>

              </div>

              <div className="search-grid">

                {results.map(
                  (
                    item
                  ) => {
                    const title =
                      item.title ||
                      item.name;

                    const date =
                      item.release_date ||
                      item.first_air_date;

                    return (
                      <article
                        key={`${item.media_type}-${item.id}`}
                        className="search-card"
                        onClick={() =>
                          openResult(
                            item
                          )
                        }
                      >

                        <div className="search-poster">

                          <img
                            src={`${IMAGE_URL}${item.poster_path}`}
                            alt={
                              title
                            }
                          />

                          <div className="search-card-gradient" />

                          <div className="search-card-play">
                            <Play
                              size={
                                22
                              }
                              fill="currentColor"
                            />
                          </div>

                          <span className="search-badge">
                            {item.media_type ===
                            "tv"
                              ? "SERIES"
                              : "MOVIE"}
                          </span>

                          <span className="search-rating">
                            <Star
                              size={
                                12
                              }
                              fill="currentColor"
                            />

                            {item.vote_average?.toFixed(
                              1
                            )}
                          </span>

                        </div>

                        <div className="search-card-info">

                          <h3>
                            {
                              title
                            }
                          </h3>

                          <div>

                            <span>
                              {date?.slice(
                                0,
                                4
                              ) ||
                                "N/A"}
                            </span>

                            <span className="dot">
                              •
                            </span>

                            <span>
                              {item.media_type ===
                              "tv"
                                ? "TV Series"
                                : "Movie"}
                            </span>

                          </div>

                        </div>

                      </article>
                    );
                  }
                )}

              </div>

            </section>
          )}

      </main>

    </div>
  );
}

export default SearchPage;