import {
  useState,
} from "react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  Menu,
  Search,
  X,
} from "lucide-react";

function Navbar() {
  const navigate =
    useNavigate();

  const [
    menuOpen,
    setMenuOpen,
  ] = useState(false);

  const goTo =
    (path) => {
      navigate(path);
      setMenuOpen(false);
    };

  return (
    <header className="site-navbar">

      <button
        className="brand-logo"
        onClick={() =>
          goTo("/")
        }
      >
        MOV<span>IX</span>
      </button>

      <nav
        className={`desktop-navigation ${
          menuOpen
            ? "navigation-open"
            : ""
        }`}
      >

        <NavLink
          to="/"
          end
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/movies"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Movies
        </NavLink>

        <NavLink
          to="/series"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Series
        </NavLink>

        <NavLink
          to="/genres"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Genre
        </NavLink>

      </nav>

      <div className="navbar-controls">

        <button
          className="navbar-icon-button"
          onClick={() =>
            goTo("/search")
          }
          aria-label="Search"
        >
          <Search size={20} />
        </button>

        <button
          className="navbar-icon-button mobile-menu-toggle"
          onClick={() =>
            setMenuOpen(
              !menuOpen
            )
          }
          aria-label="Menu"
        >
          {menuOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>

      </div>

    </header>
  );
}

export default Navbar;