
import { ArrowLeft,} from "lucide-react";

import "../style/NewGamePage.css";
import GameForm from "../components/feature/GameForm.jsx";
import { Link,} from "react-router-dom";



export default function NewGamePage() {
  

  return (
    <main className="new-game-container">
     
      <div>

        <Link to="/games" className="new-game-back">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Torna al catalogo Games</span>
          </Link>
        <section className="new-game-card">
          <header className="new-game-header">
            <h1 className="new-game-title">Aggiungi nuovo gioco</h1>
            <p className="new-game-description">
              Compila i campi principali per inserire un nuovo titolo nel catalogo GamePulse.
            </p>
          </header>
          
          <GameForm />
        </section>
      </div>

     
    </main>
  );
}
