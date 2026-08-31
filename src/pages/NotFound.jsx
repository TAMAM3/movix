import {
  useNavigate,
} from "react-router-dom";

function NotFound() {
  const navigate =
    useNavigate();

  return (
    <main className="not-found-page">

      <p>
        404
      </p>

      <h1>
        Lost in the movies?
      </h1>

      <span>
        Halaman yang kamu cari
        tidak ditemukan.
      </span>

      <button
        className="primary-button"
        onClick={() =>
          navigate("/")
        }
      >
        Back Home
      </button>

    </main>
  );
}

export default NotFound;