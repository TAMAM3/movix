import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import MoviesPage from "./pages/MoviesPage";
import SeriesPage from "./pages/SeriesPage";
import GenrePage from "./pages/GenrePage";
import GenreMoviesPage from "./pages/GenreMoviesPage";
import SearchPage from "./pages/SearchPage";
import MovieDetail from "./pages/MovieDetail";
import SeriesDetail from "./pages/SeriesDetail";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/movies"
          element={
            <MoviesPage />
          }
        />

        <Route
          path="/series"
          element={
            <SeriesPage />
          }
        />

        <Route
          path="/genres"
          element={
            <GenrePage />
          }
        />

        <Route
          path="/genre/:id"
          element={
            <GenreMoviesPage />
          }
        />

        <Route
          path="/search"
          element={
            <SearchPage />
          }
        />

        <Route
          path="/movie/:id"
          element={
            <MovieDetail />
          }
        />

        <Route
          path="/series/:id"
          element={
            <SeriesDetail />
          }
        />

        <Route
          path="*"
          element={
            <NotFound />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;