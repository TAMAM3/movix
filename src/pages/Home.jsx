import {
  useEffect,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import {
  Swiper,
  SwiperSlide,
} from "swiper/react";

import {
  Autoplay,
  Navigation,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MovieCard from "../components/MovieCard";
import LoadingSkeleton from "../components/LoadingSkeleton";

import {
  BACKDROP_URL,
  tmdbFetch,
} from "../lib/tmdb";

function Home() {
  const navigate =
    useNavigate();

  const [trending, setTrending] =
    useState([]);

  const [popular, setPopular] =
    useState([]);

  const [topRated, setTopRated] =
    useState([]);

  const [series, setSeries] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  const loadHome =
    async () => {
      try {
        setLoading(true);
        setError(false);

        const [
          trendingData,
          popularData,
          topRatedData,
          seriesData,
        ] =
          await Promise.all([
            tmdbFetch(
              "/trending/movie/week",
              {
                language:
                  "id-ID",
              }
            ),

            tmdbFetch(
              "/movie/popular",
              {
                language:
                  "id-ID",
                page: 1,
              }
            ),

            tmdbFetch(
              "/movie/top_rated",
              {
                language:
                  "id-ID",
                page: 1,
              }
            ),

            tmdbFetch(
              "/tv/popular",
              {
                language:
                  "id-ID",
                page: 1,
              }
            ),
          ]);

        setTrending(
          trendingData.results ||
            []
        );

        setPopular(
          popularData.results ||
            []
        );

        setTopRated(
          topRatedData.results ||
            []
        );

        setSeries(
          seriesData.results ||
            []
        );
      } catch (error) {
        console.error(
          "Gagal mengambil data Home:",
          error
        );

        setError(true);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadHome();
  }, []);

  return (
    <div className="page-shell">

      <Navbar />

      <section className="hero-section">

        {trending.length >
        0 ? (
          <Swiper
            modules={[
              Autoplay,
              Navigation,
            ]}
            slidesPerView={1}
            loop={
              trending.length >
              1
            }
            autoplay={{
              delay: 5500,
              disableOnInteraction:
                false,
            }}
            navigation={{
              prevEl:
                ".hero-prev",

              nextEl:
                ".hero-next",
            }}
            className="hero-swiper"
          >

            {trending
              .slice(0, 6)
              .map(
                (
                  movie,
                  index
                ) => (
                  <SwiperSlide
                    key={
                      movie.id
                    }
                  >

                    <div
                      className="hero"
                      style={{
                        backgroundImage:
                          movie.backdrop_path
                            ? `
                              linear-gradient(
                                to right,
                                rgba(5,5,5,.97),
                                rgba(5,5,5,.62),
                                rgba(5,5,5,.2)
                              ),
                              linear-gradient(
                                to top,
                                #080808 1%,
                                transparent 65%
                              ),
                              url(${BACKDROP_URL}${movie.backdrop_path})
                            `
                            : `
                              linear-gradient(
                                120deg,
                                #151515,
                                #080808
                              )
                            `,
                      }}
                    >

                      <div className="hero-content">

                        <p className="eyebrow">
                          #
                          {index +
                            1}{" "}
                          TRENDING
                          NOW
                        </p>

                        <h1>
                          {
                            movie.title
                          }
                        </h1>

                        <div className="hero-meta">

                          <span className="yellow">

                            <Star
                              size={
                                15
                              }
                              fill="currentColor"
                            />

                            {movie.vote_average
                              ? movie.vote_average.toFixed(
                                  1
                                )
                              : "N/A"}

                          </span>

                          <span>
                            {movie.release_date?.slice(
                              0,
                              4
                            ) ||
                              "N/A"}
                          </span>

                          <span className="quality-badge">
                            HD
                          </span>

                        </div>

                        <p className="hero-description">
                          {movie.overview ||
                            "Deskripsi film belum tersedia."}
                        </p>

                        <div className="hero-actions">

                          <button
                            className="primary-button"
                            onClick={() =>
                              navigate(
                                `/movie/${movie.id}`
                              )
                            }
                          >

                            <Play
                              size={
                                18
                              }
                              fill="currentColor"
                            />

                            View Movie

                          </button>

                          <button
                            className="secondary-button"
                            onClick={() =>
                              navigate(
                                `/movie/${movie.id}`
                              )
                            }
                          >
                            Details
                          </button>

                        </div>

                      </div>

                    </div>

                  </SwiperSlide>
                )
              )}

          </Swiper>
        ) : (
          <div className="hero hero-placeholder" />
        )}

        <div className="hero-navigation">

          <button
            className="hero-prev"
            aria-label="Previous movie"
          >
            <ChevronLeft
              size={20}
            />
          </button>

          <button
            className="hero-next"
            aria-label="Next movie"
          >
            <ChevronRight
              size={20}
            />
          </button>

        </div>

      </section>

      <main className="home-content">

        {error ? (
          <div className="error-state">

            <h2>
              Failed to load MOVIX
            </h2>

            <p>
              Gagal mengambil data
              film. Coba lagi.
            </p>

            <button
              onClick={
                loadHome
              }
            >
              Retry
            </button>

          </div>
        ) : loading ? (
          <LoadingSkeleton
            count={12}
          />
        ) : (
          <>

            <HomeSection
              label="WHAT PEOPLE WATCH"
              title="Trending Now"
              items={
                trending
              }
              onViewAll={() =>
                navigate(
                  "/movies"
                )
              }
            />

            <HomeSection
              label="POPULAR"
              title="Popular Movies"
              items={
                popular
              }
              onViewAll={() =>
                navigate(
                  "/movies"
                )
              }
            />

            <HomeSection
              label="BEST OF THE BEST"
              title="Top Rated"
              items={
                topRated
              }
              onViewAll={() =>
                navigate(
                  "/movies"
                )
              }
            />

            <HomeSection
              label="TV SERIES"
              title="Popular Series"
              items={
                series
              }
              type="tv"
              onViewAll={() =>
                navigate(
                  "/series"
                )
              }
            />

          </>
        )}

      </main>

      <Footer />

    </div>
  );
}

function HomeSection({
  label,
  title,
  items,
  type = "movie",
  onViewAll,
}) {
  return (
    <section className="home-section">

      <div className="section-heading">

        <div>

          <p className="eyebrow">
            {label}
          </p>

          <h2>
            {title}
          </h2>

        </div>

        <button
          className="view-all"
          onClick={
            onViewAll
          }
        >

          View All

          <ChevronRight
            size={15}
          />

        </button>

      </div>

      <div className="movie-grid">

        {items
          .slice(0, 12)
          .map(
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
                  type
                }
              />
            )
          )}

      </div>

    </section>
  );
}

export default Home;