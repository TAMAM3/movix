import {
  useNavigate,
} from "react-router-dom";

function Footer() {
  const navigate =
    useNavigate();

  return (
    <footer className="site-footer">

      <div className="footer-top">

        <div>

          <button
            className="brand-logo footer-logo"
            onClick={() =>
              navigate("/")
            }
          >
            MOV<span>IX</span>
          </button>

          <p>
            Discover movies,
            series and official
            trailers.
          </p>

        </div>

        <div className="footer-links">

          <button
            onClick={() =>
              navigate(
                "/movies"
              )
            }
          >
            Movies
          </button>

          <button
            onClick={() =>
              navigate(
                "/series"
              )
            }
          >
            Series
          </button>

          <button
            onClick={() =>
              navigate(
                "/genres"
              )
            }
          >
            Genre
          </button>

          <button
            onClick={() =>
              navigate(
                "/search"
              )
            }
          >
            Search
          </button>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} MOVIX.
        </p>

        <p>
          Movie information
          provided by TMDB.
        </p>

      </div>

    </footer>
  );
}

export default Footer;