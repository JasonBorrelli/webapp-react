import { useEffect } from "react"
import { useState } from "react";
import { backendAPI } from "../libs/var.js"

export default function GamesPage() { 
  const [games, setGames] = useState([]);

    useEffect(() => {
      async function fetchGames() {
        console.log("URL:", `${backendAPI}/games`);
        const response = await fetch(`${backendAPI}/games`);
        console.log("Status:", response.status);

        const data = await response.json();
        console.log(data);
        setGames(data) 
      }

      fetchGames();
  }, []);

  return (
  <div>
    {games.map(game => (
      <div key={game.id}>
        <h2>{game.name}</h2>
      </div>
    ))}
  </div>
)};