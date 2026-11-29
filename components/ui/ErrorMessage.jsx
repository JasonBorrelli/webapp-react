
import { Compass } from "lucide-react";
import "../../style/errorMessage.css"

export default function ErrorMessage() {
  return (
    <div className="error-message-container">
      <section className="error-message-card">
         <div className="error-message-icon-wrapper">
            <Compass size={32} aria-hidden="true" />
            </div>

            <div className="error-message-header">
            <span className="error-message-badge">Errore 404</span>
            <h1 className="error-message-title">Gioco non trovato</h1>
            </div>

            <p className="error-message-description">
            Il gioco che stai cercando non esiste nel catalogo GamePulse oppure il
            contenuto è stato spostato.
            </p>
       </section>
    </div>        
  )

}
