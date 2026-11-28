import { useEffect } from "react"
import { useState } from "react";
import { backendAPI } from "../libs/var.js"
import { gameImages } from "../libs/gameImages.js"
import "../style/GamesPage.css";




export default function GamesPage() { 
  const [games, setGames] = useState([]);

    useEffect(() => {
      async function fetchGames() {
        const response = await fetch(`${backendAPI}/games`);
        const data = await response.json();
        setGames(data) 
      }

      fetchGames();
  }, []);

  return (
  <div className="game-cards container">
    {games.map(game => (
      <article key={game.id} className="game-card">
        {gameImages[game.id] ? (
          <img
            className="game-card-image"
            src={gameImages[game.id]}
            alt={`Copertina di ${game.name}`}
          />
        )
        : (
          <div className="game-card-image-placeholder">
            {game.name}
          </div>
        )}
        <div className="game-card-content">
          <span className="game-card-category">{game.category?.name}</span>
          <h2 className="game-card-title">{game.name}</h2>
          <p className="game-card-price">
            {game.price === 0 ? "Gratis" : `${game.price.toFixed(2)} €`}
          </p>
        </div> 
      </article>
    ))}
  </div>
)};