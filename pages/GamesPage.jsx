import { useEffect } from "react"
import { useState } from "react";
import { backendAPI } from "../libs/var.js"
import "../style/GamesPage.css";
import { ArrowRight } from "lucide-react";
import Loader from "../components/ui/loader.jsx";
import ErrorMessage from "../components/ui/ErrorMessage.jsx";
import { Link } from "react-router-dom";

import placeholder from "../src/assets/img-placeholder.jpg"
import { Plus } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";

function formatPrice(price) {
  if (price === 0) return "Gratis";
  return typeof price === "number" ? `${price.toFixed(2)} €` : `${price}`;
}

export default function GamesPage() { 

  const {isAuthenticated} = useAuth0()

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
        {/* Action Button */}
        {isAuthenticated && (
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
        </div>)}
      </div>
     {isLoading && <Loader />}
      {!isLoading && error && (
        <ErrorMessage status={error.status} message={error.message} />
      )}
      
      {!isLoading && !error && (
        
        <div className="game-cards container">
          
          {games.map(game => (
           <div key={game.id} className="game-card">
              <img className="game-card-image" src={game.image ? backendAPI + game.image : placeholder} 
                  alt={game.name} 
              />

              <div className="game-card-content">
                <h2 className="game-card-title">{game.name}</h2>
                <p className="game-card-price">{formatPrice(game.price)}</p>

                <div className="game-card-footer">
                  {game.category?.name ? (
                    <span className="game-card-category">{game.category.name}</span>
                  ) : (
                    <span />
                  )}
                  <Link to={`/games/${game.id}`} className="card-details">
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