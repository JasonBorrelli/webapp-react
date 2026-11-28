import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import "../style/notFound.css";

export default function NotFound() {
  return (
    <div className="gamepulse-404-container">
      <section className="gamepulse-404-card">
        <div className="gamepulse-404-icon-wrapper">
          <Compass size={32} aria-hidden="true" />
        </div>

        <div className="gamepulse-404-header">
          <span className="gamepulse-404-badge">Errore 404</span>
          <h1 className="gamepulse-404-title">Pagina non trovata</h1>
        </div>

        <p className="gamepulse-404-description">
          La rotta che stai cercando non esiste nel catalogo GamePulse oppure il
          contenuto è stato spostato.
        </p>

        <div className="gamepulse-404-actions">
          <Link
            to="/"
            className="gamepulse-btn-primary"
          >
            Torna alla Homepage
          </Link>
          <Link
            to="/games"
            className="gamepulse-btn-secondary"
          >
            Esplora i giochi
          </Link>
        </div>
      </section>
    </div>
  );
}
