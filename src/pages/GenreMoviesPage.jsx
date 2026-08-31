import {
  useParams,
  useSearchParams,
} from "react-router-dom";

import CatalogPage from "../components/CatalogPage";

function GenreMoviesPage() {
  const { id } =
    useParams();

  const [
    searchParams,
  ] =
    useSearchParams();

  const name =
    searchParams.get(
      "name"
    ) || "Genre";

  return (
    <CatalogPage
      type="movie"
      title={name}
      subtitle={`Discover movies from the ${name} genre.`}
      defaultGenreId={id}
    />
  );
}

export default GenreMoviesPage;