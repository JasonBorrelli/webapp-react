import { useEffect } from "react"
import { useState } from "react";
import { backendAPI } from "../libs/var.js"
import { gameImages } from "../libs/gameImages.js"
import "../style/GamesPage.css";
import { ArrowRight } from "lucide-react";
import Loader from "../components/ui/loader.jsx";
import { Link } from "react-router-dom";



export default function GamesPage() { 
  const [games, setGames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      async function fetchGames() {

        setIsLoading(true);
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        const response = await fetch(`${backendAPI}games`);
        const data = await response.json();
        setGames(data) 
        setIsLoading(false)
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
              <span className="game-card-category">{game.category.name}</span>
              <h2 className="game-card-title">{game.name}</h2>
              <p className="game-card-price">
                {game.price === 0 ? "Gratis" : `${game.price.toFixed(2)} €`}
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
    </section>
  )};