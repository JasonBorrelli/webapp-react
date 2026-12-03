import GameForm from "../components/feature/GameForm.jsx";
import { useParams } from "react-router"
import "../style/NewGamePage.css";
import { Link,} from "react-router-dom";
import { ArrowLeft } from "lucide-react";


export default function UpdatePage() {
  const { id } = useParams();
  return (
    <main className="new-game-container">
     
      <div>

        <Link to="/games" className="new-game-back">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Torna al catalogo Games</span>
          </Link>
        <section className="new-game-card">
          <header className="new-game-header">
            <h1 className="new-game-title">Modifica le informazioni </h1>
            <p className="new-game-description">
       Modifica le informazioni del gioco nel catalogo GamePulse.
            </p>
          </header>
          
          <GameForm updateId={id} />
        </section>
      </div>

     
    </main>

    
  )
}
