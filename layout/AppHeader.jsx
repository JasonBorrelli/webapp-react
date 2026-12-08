import { Link, NavLink } from "react-router-dom";
import { Gamepad2 } from "lucide-react";
import "../style/AppHeader.css";
import "../style/log.css";
import { useAuth0 } from "@auth0/auth0-react";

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

const {isAuthenticated, logout} = useAuth0()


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
        <div>
          {isAuthenticated && (
          <li>
              <button className="login-btn-primary" onClick={logout}> Logout </button>
          </li>
          )}
        </div>
      </div>
    </header>
  );
}
