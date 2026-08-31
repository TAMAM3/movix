import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  tmdbFetch,
} from "../lib/tmdb";

function GenrePage() {
  const navigate =
    useNavigate();

  const [genres, setGenres] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const loadGenres =
    async () => {
      try {
        setLoading(true);
        setError("");

        const data =
          await tmdbFetch(
            "/genre/movie/list",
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
          "Gagal mengambil genre:",
          error
        );

        setError(
          "Genre gagal dimuat."
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadGenres();
  }, []);

  return (
    <div className="page-shell">

      <Navbar />

      <main className="genre-page">

        <section className="catalog-heading">

          <p>
            DISCOVER
          </p>

          <h1>
            Genres
          </h1>

          <span>
            Pilih genre film
            yang kamu suka.
          </span>

        </section>

        {error ? (
          <div className="error-state">

            <h2>
              Failed to load
            </h2>

            <p>
              {error}
            </p>

            <button
              onClick={
                loadGenres
              }
            >
              <RefreshCw
                size={17}
              />

              Retry
            </button>

          </div>
        ) : loading ? (
          <div className="genre-grid">

            {Array.from({
              length: 12,
            }).map(
              (
                _,
                index
              ) => (
                <div
                  className="genre-card genre-card-loading"
                  key={
                    index
                  }
                />
              )
            )}

          </div>
        ) : (
          <div className="genre-grid">

            {genres.map(
              (
                genre,
                index
              ) => (
                <button
                  key={
                    genre.id
                  }
                  className="genre-card"
                  onClick={() =>
                    navigate(
                      `/genre/${genre.id}?name=${encodeURIComponent(
                        genre.name
                      )}`
                    )
                  }
                >

                  <span className="genre-number">
                    {String(
                      index + 1
                    ).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <div>

                    <p>
                      GENRE
                    </p>

                    <h2>
                      {
                        genre.name
                      }
                    </h2>

                  </div>

                  <ChevronRight
                    size={24}
                  />

                </button>
              )
            )}

          </div>
        )}

      </main>

      <Footer />

    </div>
  );
}

export default GenrePage;