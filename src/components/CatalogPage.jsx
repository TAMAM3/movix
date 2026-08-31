import {
  useEffect,
  useState,
} from "react";

import {
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import Navbar from "./Navbar";
import Footer from "./Footer";
import MovieCard from "./MovieCard";
import LoadingSkeleton from "./LoadingSkeleton";

import {
  tmdbFetch,
} from "../lib/tmdb";

function getToday() {
  return new Date()
    .toISOString()
    .slice(0, 10);
}

function getPastDate(
  days
) {
  const date =
    new Date();

  date.setDate(
    date.getDate() -
      days
  );

  return date
    .toISOString()
    .slice(0, 10);
}

function CatalogPage({
  type = "movie",
  title,
  subtitle,
  defaultGenreId = "",
}) {
  const isSeries =
    type === "tv";

  const categories =
    isSeries
      ? [
          {
            id: "popular",
            name: "Popular",
          },
          {
            id: "top_rated",
            name: "Top Rated",
          },
          {
            id: "airing_today",
            name: "Airing Today",
          },
          {
            id: "on_the_air",
            name: "On The Air",
          },
        ]
      : [
          {
            id: "popular",
            name: "Popular",
          },
          {
            id: "top_rated",
            name: "Top Rated",
          },
          {
            id: "now_playing",
            name: "Now Playing",
          },
          {
            id: "upcoming",
            name: "Upcoming",
          },
        ];

  const [items, setItems] =
    useState([]);

  const [genres, setGenres] =
    useState([]);

  const [
    category,
    setCategory,
  ] = useState("popular");

  const [genre, setGenre] =
    useState(
      String(
        defaultGenreId ||
          ""
      )
    );

  const [year, setYear] =
    useState("");

  const [sort, setSort] =
    useState("default");

  const [page, setPage] =
    useState(1);

  const [
    totalPages,
    setTotalPages,
  ] = useState(1);

  const [loading, setLoading] =
    useState(true);

  const [
    loadingMore,
    setLoadingMore,
  ] = useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    setGenre(
      String(
        defaultGenreId ||
          ""
      )
    );
  }, [defaultGenreId]);

  useEffect(() => {
    const getGenres =
      async () => {
        try {
          const data =
            await tmdbFetch(
              `/genre/${
                isSeries
                  ? "tv"
                  : "movie"
              }/list`,
              {
                language:
                  "id-ID",
              }
            );

          setGenres(
            data.genres || []
          );
        } catch (error) {
          console.error(
            error
          );
        }
      };

    getGenres();
  }, [isSeries]);

  const getDiscoverParams =
    (pageNumber) => {
      const params = {
        language:
          "id-ID",
        page:
          pageNumber,
        include_adult:
          "false",
      };

      if (genre) {
        params.with_genres =
          genre;
      }

      if (year) {
        if (isSeries) {
          params.first_air_date_year =
            year;
        } else {
          params.primary_release_year =
            year;
        }
      }

      if (
        sort !==
        "default"
      ) {
        params.sort_by =
          sort;
      } else if (
        category ===
        "top_rated"
      ) {
        params.sort_by =
          "vote_average.desc";

        params["vote_count.gte"] =
          200;
      } else {
        params.sort_by =
          "popularity.desc";
      }

      const today =
        getToday();

      if (!isSeries) {
        if (
          category ===
          "now_playing"
        ) {
          params[
            "primary_release_date.gte"
          ] =
            getPastDate(
              60
            );

          params[
            "primary_release_date.lte"
          ] =
            today;
        }

        if (
          category ===
          "upcoming"
        ) {
          params[
            "primary_release_date.gte"
          ] =
            today;
        }
      } else {
        if (
          category ===
          "airing_today"
        ) {
          params[
            "air_date.gte"
          ] =
            today;

          params[
            "air_date.lte"
          ] =
            today;
        }

        if (
          category ===
          "on_the_air"
        ) {
          params[
            "air_date.gte"
          ] =
            today;
        }
      }

      return params;
    };

  const fetchItems =
    async (
      pageNumber = 1,
      append = false
    ) => {
      try {
        setError("");

        if (append) {
          setLoadingMore(
            true
          );
        } else {
          setLoading(true);
        }

        const data =
          await tmdbFetch(
            `/discover/${
              isSeries
                ? "tv"
                : "movie"
            }`,
            getDiscoverParams(
              pageNumber
            )
          );

        const newItems =
          data.results || [];

        setTotalPages(
          Math.min(
            data.total_pages ||
              1,
            500
          )
        );

        if (append) {
          setItems(
            (
              current
            ) => {
              const combined = [
                ...current,
                ...newItems,
              ];

              return combined.filter(
                (
                  item,
                  index,
                  array
                ) =>
                  array.findIndex(
                    (found) =>
                      found.id ===
                      item.id
                  ) === index
              );
            }
          );
        } else {
          setItems(
            newItems
          );
        }
      } catch (error) {
        console.error(
          error
        );

        setError(
          "Gagal memuat katalog."
        );
      } finally {
        setLoading(false);
        setLoadingMore(
          false
        );
      }
    };

  useEffect(() => {
    setPage(1);
    fetchItems(1);
  }, [
    category,
    genre,
    year,
    sort,
    isSeries,
  ]);

  const loadMore =
    async () => {
      if (
        loadingMore ||
        page >= totalPages
      ) {
        return;
      }

      const nextPage =
        page + 1;

      await fetchItems(
        nextPage,
        true
      );

      setPage(
        nextPage
      );
    };

  const currentYear =
    new Date().getFullYear();

  const years =
    Array.from(
      {
        length: 30,
      },
      (
        _,
        index
      ) =>
        currentYear -
        index
    );

  return (
    <div className="page-shell">

      <Navbar />

      <main className="catalog-page">

        <section className="catalog-heading">

          <p>
            EXPLORE
          </p>

          <h1>
            {title}
          </h1>

          <span>
            {subtitle}
          </span>

        </section>

        <section className="catalog-controls">

          <div className="category-tabs">

            {categories.map(
              (
                item
              ) => (
                <button
                  key={
                    item.id
                  }
                  className={
                    category ===
                    item.id
                      ? "category-tab active"
                      : "category-tab"
                  }
                  onClick={() =>
                    setCategory(
                      item.id
                    )
                  }
                >
                  {
                    item.name
                  }
                </button>
              )
            )}

          </div>

          <div className="filter-row">

            <label>

              <span>
                Genre
              </span>

              <select
                value={
                  genre
                }
                onChange={(e) =>
                  setGenre(
                    e.target
                      .value
                  )
                }
              >

                <option value="">
                  All Genres
                </option>

                {genres.map(
                  (
                    item
                  ) => (
                    <option
                      value={
                        item.id
                      }
                      key={
                        item.id
                      }
                    >
                      {
                        item.name
                      }
                    </option>
                  )
                )}

              </select>

            </label>

            <label>

              <span>
                Year
              </span>

              <select
                value={
                  year
                }
                onChange={(e) =>
                  setYear(
                    e.target
                      .value
                  )
                }
              >

                <option value="">
                  All Years
                </option>

                {years.map(
                  (
                    item
                  ) => (
                    <option
                      value={
                        item
                      }
                      key={
                        item
                      }
                    >
                      {
                        item
                      }
                    </option>
                  )
                )}

              </select>

            </label>

            <label>

              <span>
                Sort
              </span>

              <select
                value={
                  sort
                }
                onChange={(e) =>
                  setSort(
                    e.target
                      .value
                  )
                }
              >

                <option value="default">
                  Default
                </option>

                <option value="popularity.desc">
                  Most Popular
                </option>

                <option value="vote_average.desc">
                  Highest Rated
                </option>

                <option
                  value={
                    isSeries
                      ? "first_air_date.desc"
                      : "primary_release_date.desc"
                  }
                >
                  Newest
                </option>

              </select>

            </label>

          </div>

        </section>

        {error ? (
          <div className="error-state">

            <h2>
              Something went
              wrong
            </h2>

            <p>
              {error}
            </p>

            <button
              onClick={() =>
                fetchItems(1)
              }
            >
              <RefreshCw
                size={17}
              />

              Retry
            </button>

          </div>
        ) : loading ? (
          <LoadingSkeleton
            count={18}
          />
        ) : (
          <>

            {items.length >
            0 ? (
              <div className="movie-grid catalog-grid">

                {items.map(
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
                      type={
                        isSeries
                          ? "tv"
                          : "movie"
                      }
                    />
                  )
                )}

              </div>
            ) : (
              <div className="empty-state">

                <h2>
                  No titles found
                </h2>

                <p>
                  Coba ubah filter
                  yang dipilih.
                </p>

              </div>
            )}

            {page <
              totalPages &&
              items.length >
                0 && (
                <div className="load-more-area">

                  <button
                    className="primary-outline-button"
                    onClick={
                      loadMore
                    }
                    disabled={
                      loadingMore
                    }
                  >

                    {loadingMore ? (
                      <>
                        <LoaderCircle
                          className="spin"
                          size={
                            18
                          }
                        />

                        Loading...
                      </>
                    ) : (
                      "Load More"
                    )}

                  </button>

                  <span>
                    {
                      items.length
                    }{" "}
                    titles loaded
                  </span>

                </div>
              )}

          </>
        )}

      </main>

      <Footer />

    </div>
  );
}

export default CatalogPage;