import { Link } from "react-router-dom";
import { Gamepad2 } from "lucide-react";
import "../style/AppHeader.css";

export default function AppFooter() {
  return (
    <footer className="gamepulse-header d-flex justify-content-between text-align-center ">
      <div className="gamepulse-header-container">
        {/* Brand / Logo */}
        <Link to="/" className="gamepulse-brand" aria-label="GamePulse Home">
          <div className="gamepulse-logo-icon">
            <Gamepad2 size={22} />
          </div>
          <div className="gamepulse-brand-text">
            <span className="gamepulse-brand-title">GamePulse</span>
            <span className="gamepulse-brand-subtitle">Catalogo</span>
          </div>
           <span className="gamepulse-create"> create by Jason {new Date().getFullYear()} </span>
        </Link>  
       </div>
      
    </footer>
)}

 
  