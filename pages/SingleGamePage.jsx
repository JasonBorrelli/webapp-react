import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { backendAPI } from "../libs/var.js";
import Loader from "../components/ui/loader.jsx";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";
import "../style/singleGamePage.css";
import DeleteGame from "../components/feature/DeleteGame.jsx";
import { Pen } from "lucide-react";
import placeholder from "../src/assets/img-placeholder.jpg"
import { useAuth0 } from "@auth0/auth0-react";






export default function SingleGamePage() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const {isAuthenticated} = useAuth0()

  useEffect(() => {
    async function fetchGame() {
      try {
        setIsLoading(true);

        // await new Promise(resolve => setTimeout(resolve, 2000));

        setError(null);
        setGame(null);
        const response = await fetch(`${backendAPI}games/${id}`);
        if (!response.ok) {
            const err = new Error(`Errore ${response.status}`);
            err.status = response.status;
            throw err;
        }
          const data = await response.json();
          setGame(data);
        
        } catch (err) {
            setError({
              status: err.status ?? null,
              message: err.status === 404 ? "" : (err.message || "Impossibile caricare il gioco."),
            });
        } finally {
            setIsLoading(false);
        } 
        }
    

         fetchGame();
  }, [id]);



  return (
    <main className="game-detail-container">
        {isLoading && <Loader />}

        

      {/* Back Navigation */}
      <div>
        <Link to="/games" className="game-detail-back">
          <ArrowLeft size={18}/>
          <span>Torna al catalogo Games</span>
        </Link>
      </div>

      {error && <ErrorMessage status={error.status} message={error.message} />}

      {game && (
        <section className="game-detail-card">
          {/* Cover Image */}
          
            <div className="game-detail-image-wrapper">
              <div className="game-detail-image">
                  <img
                    className="game-detail-image-main"
                   src={game.image ? backendAPI + game.image : placeholder}
                    alt={game.name}
                  />
              </div>
            </div>

          {/* Details Body */}
          <div className="game-detail-body">

            <div className="game-detail-header">
              <h1 className="game-detail-title">{game.name}</h1>

              {game.category?.name && (
                <div className="game-detail-chip">
                  <Gamepad2 size={15} aria-hidden="true" />
                  <span>{game.category.name}</span>
                </div>
              )}
            </div>

            {game.description && (
              <p className="game-detail-description">{game.description}</p>
            )}

            {/* Price Block */}
            <div className="game-detail-price-box">
                <div className="game-detail-price-info">
                  <span className="game-detail-price-label">Prezzo</span>
                  <span className="game-detail-price-value">
                    {game.price === 0
                      ? "Gratis"
                      : `${typeof game.price === "number" ? game.price.toFixed(2) : game.price} €`}
                  </span>
                </div>   
              </div>
            { isAuthenticated && (
            <div className="game-detail-buttons">
              <Link className="gamepulse-update-btn" to={`/update-game/${id}`} > Modifica Gioco <Pen size={18} /> </Link>
              <DeleteGame className="gamepulse-delete-btn" id={id}/>
            </div>
            )} 
          </div>
        </section>
      )}
    </main>
  );
}
