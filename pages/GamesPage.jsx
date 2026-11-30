import { useEffect } from "react"
import { useState } from "react";
import { backendAPI } from "../libs/var.js"
import { gameImages } from "../libs/gameImages.js"
import "../style/GamesPage.css";
import { ArrowRight } from "lucide-react";
import Loader from "../components/ui/loader.jsx";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";
import { Link } from "react-router-dom";

function formatPrice(price) {
  if (price === 0) return "Gratis";
  return typeof price === "number" ? `${price.toFixed(2)} €` : `${price}`;
}

export default function GamesPage() { 
  const [games, setGames] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

    useEffect(() => {
      async function fetchGames() {
        try {
          setIsLoading(true);

          // await new Promise(resolve => setTimeout(resolve, 2000));

          setError(null);

          const response = await fetch(`${backendAPI}games`);
          if (!response.ok) {
            const err = new Error(`Errore ${response.status}`);
            err.status = response.status;
            throw err;
          }
          const data = await response.json();
          setGames(data);
        } catch (err) {
          setError({
            status: err.status ?? null,
            message: err.message || "Impossibile caricare i giochi.",
          });
        } finally {
          setIsLoading(false);
        }
      }

      fetchGames();
  }, []);

  return (

    <section className="container">
      <div className="games-header">
        <h1 className="games-header-title">Games</h1>
        <span className="games-header-subtitle">Esplora la nostra collezione di giochi</span>
      </div>
     {isLoading && <Loader />}
      {!isLoading && error && (
        <ErrorMessage status={error.status} message={error.message} />
      )}
      {!isLoading && !error && (
        <div className="game-cards container">
          {games.map(game => (
            <div key={game.id} className="game-card">
              {gameImages[game.id] && (
                <img
                  className="game-card-image"
                  src={gameImages[game.id]}
                  alt={`Copertina di ${game.name}`}
                />
              )}
              <div className="game-card-content">
                {game.category?.name && (
                  <span className="game-card-category">{game.category.name}</span>
                )}
                <h2 className="game-card-title">{game.name}</h2>
                <p className="game-card-price">
                  {formatPrice(game.price)}
                </p>
                <div className="card-details">
                  <Link to={`/games/${game.id}`}>
                    Dettagli 
                    <ArrowRight size={16} />
                  </Link>  
                </div>
              </div> 
            </div>
          ))}
        </div>
      )}
    </section>
  )};