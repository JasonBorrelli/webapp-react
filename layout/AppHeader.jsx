import { Link, NavLink } from "react-router-dom";
import { Gamepad2, Plus } from "lucide-react";
import "../style/AppHeader.css";

const navLinks = [
  {
    label: "Homepage",
    path: "/",
  },
  {
    label: "Games",
    path: "/games",
  },
  {
    label: "About",
    path: "/about",
  },
];

export default function AppHeader() {
  return (
    <header className="gamepulse-header">
      <div className="gamepulse-header-container">
        {/* Brand / Logo */}
        <Link to="/" className="gamepulse-brand" aria-label="GamePulse Home">
          <div className="gamepulse-logo-icon">
            <Gamepad2 size={22} />
          </div>
          <div className="gamepulse-brand-text">
            <span className="gamepulse-brand-title">GamePulse</span>
            <span className="gamepulse-brand-subtitle">Catalogo</span>
          </div>
        </Link>

        {/* Navigation */}
        <nav aria-label="Navigazione principale">
          <ul className="gamepulse-nav">
            {navLinks.map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `gamepulse-nav-link ${isActive ? "active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Button */}
        <div className="gamepulse-action">
          <Link
            to="/games/new"
            className="gamepulse-add-btn"
            data-component-id="button-with-icon"
            data-component-type="button"
            data-component-variant="with-icon"
          >
            <Plus size={18} aria-hidden="true" />
            <span>Aggiungi gioco</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
