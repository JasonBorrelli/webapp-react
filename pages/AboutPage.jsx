import { Link } from "react-router-dom";
import {
  Database,
  Globe,
  GraduationCap,
  Server,
  ShieldCheck,
  Upload,
} from "lucide-react";
import "../style/AboutPage.css";

export default function AboutPage() {
  return (
    <div className="about-container">
      {/* Exam Project Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <div className="about-badge">
            <GraduationCap size={16} aria-hidden="true" />
            <span>Progetto d&apos;esame • Full-Stack Web App</span>
          </div>
          <h1 className="about-hero-title">
            GamePulse: un catalogo videogiochi nato come progetto d&apos;esame.
          </h1>
          <p className="about-hero-desc">
            Questa web app unisce una Single Page Application in React a
            un&apos;API REST in Node.js ed Express. L&apos;obiettivo è gestire un
            catalogo di videogiochi divisi per categoria con lettura pubblica e
            operazioni CRUD riservate all&apos;amministratore.
          </p>
        </div>

        <div className="about-hero-media">
          <div className="about-hero-image-frame">
            <img
              src="/about-hero.jpg"
              alt="Illustrazione del progetto GamePulse"
              className="about-hero-image"
            />
          </div>
        </div>
      </section>

      {/* Architecture: Frontend & Backend */}
      <section className="about-section">
        <div>
          <h2 className="about-section-title">Architettura del progetto</h2>
          <p className="about-section-subtitle">
            Frontend e backend separati comunicano tramite chiamate HTTP REST e
            token JWT.
          </p>
        </div>

        <div className="about-grid-2">
          <article className="about-card">
            <div className="about-card-header">
              <div className="about-card-title-group">
                <div className="about-icon-box">
                  <Globe size={20} aria-hidden="true" />
                </div>
                <h3 className="about-card-title">Frontend — React 19 &amp; Vite</h3>
              </div>
              <span className="about-mono-tag">SPA</span>
            </div>
            <p className="about-card-body">
              Applicazione a pagina singola con React Router 7, layout
              condiviso, chiamate fetch verso il backend, notifiche toast e
              autenticazione Auth0 per sbloccare creazione, modifica ed
              eliminazione.
            </p>
            <div className="about-pills">
              <span className="about-pill">React 19</span>
              <span className="about-pill">React Router 7</span>
              <span className="about-pill">Auth0</span>
            </div>
          </article>

          <article className="about-card">
            <div className="about-card-header">
              <div className="about-card-title-group">
                <div className="about-icon-box">
                  <Server size={20} aria-hidden="true" />
                </div>
                <h3 className="about-card-title">
                  Backend — Express 5 &amp; Prisma 7
                </h3>
              </div>
              <span className="about-mono-tag">REST API</span>
            </div>
            <p className="about-card-body">
              Server Node.js in ES Modules con router dedicati per giochi e
              categorie, database MariaDB/MySQL gestito tramite driver adapter
              Prisma, upload immagini con Multer e middleware JWT stateless.
            </p>
            <div className="about-pills">
              <span className="about-pill">Express 5</span>
              <span className="about-pill">Prisma 7</span>
              <span className="about-pill">MariaDB</span>
            </div>
          </article>
        </div>
      </section>

      {/* Key Exam Concepts */}
      <section className="about-section">
        <div>
          <h2 className="about-section-title">Scelte tecniche principali</h2>
          <p className="about-section-subtitle">
            Tre aspetti chiave su cui si basa il funzionamento
            dell&apos;applicazione.
          </p>
        </div>

        <div className="about-grid-3">
          <article className="about-card about-card--compact">
            <div className="about-icon-box">
              <Database size={20} aria-hidden="true" />
            </div>
            <h3 className="about-card-title">CRUD &amp; Relazione 1:N</h3>
            <p className="about-card-body">
              Ogni videogioco appartiene a una categoria univoca. Le rotte GET
              espongono lista e dettaglio, mentre POST, PATCH e DELETE
              gestiscono l&apos;intero ciclo di vita.
            </p>
          </article>

          <article className="about-card about-card--compact">
            <div className="about-icon-box">
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <h3 className="about-card-title">Sicurezza stateless</h3>
            <p className="about-card-body">
              La consultazione è pubblica, ma ogni scrittura invia un access
              token Bearer verificato lato API dai middleware checkJwt
              (identità) e isOwner (permessi).
            </p>
          </article>

          <article className="about-card about-card--compact">
            <div className="about-icon-box">
              <Upload size={20} aria-hidden="true" />
            </div>
            <h3 className="about-card-title">Copertine &amp; FormData</h3>
            <p className="about-card-body">
              Il form invia i dati in multipart/form-data con anteprima
              immediata; Multer salva i file su disco e il database conserva
              soltanto il percorso dell&apos;immagine.
            </p>
          </article>
        </div>
      </section>

      {/* Callout / Navigation */}
      <section className="about-callout">
        <div className="about-callout-text">
          <h2 className="about-callout-title">
            Vuoi vedere l&apos;app in azione?
          </h2>
          <p className="about-callout-desc">
            Consulta la lista completa dei videogiochi oppure torna alla
            schermata iniziale.
          </p>
        </div>
        <div className="about-callout-actions">
          <Link to="/" className="about-btn about-btn--secondary">
            Torna alla Homepage
          </Link>
          <Link to="/games" className="about-btn about-btn--primary">
            Vai al catalogo Games
          </Link>
        </div>
      </section>
    </div>
  );
}
