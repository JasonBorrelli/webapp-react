import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { backendAPI } from "../libs/var.js";
import { gameImages } from "../libs/gameImages.js";
import Loader from "../components/ui/loader.jsx";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";
import "../style/singleGamePage.css";



export default function SingleGamePage() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchGame() {
      try {
        setIsLoading(true);
        setError('');
        setGame(null);
        const response = await fetch(`${backendAPI}games/${id}`);
        if (!response.ok) {
            throw new Error(`Errore ${response.status}`)
        }
          const data = await response.json();
          setGame(data);
        
        } catch (error) {
            setError(error.message)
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
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Torna al catalogo Games</span>
        </Link>

        {error !== "" && <ErrorMessage />}

      </div>

      {game && (
        <section className="game-detail-card">
          {/* Cover Image */}
          <div className="game-detail-image-wrapper">
            {gameImages[game.id] ? (
              <img
                src={gameImages[game.id]}
                alt={`Copertina di ${game.name}`}
                className="game-detail-image"
              />
            ) : (
              <div className="game-detail-image-placeholder">
                <Gamepad2 size={48} aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Details Body */}
          <div className="game-detail-body">
            {game.category?.name && (
              <div className="game-detail-chip">
                <Gamepad2 size={15} aria-hidden="true" />
                <span>{game.category.name}</span>
              </div>
            )}

            <h1 className="game-detail-title">{game.name}</h1>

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
              <span className="game-detail-availability">Disponibile</span>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
