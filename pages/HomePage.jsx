import { Link } from "react-router";
import Alert from "../components/ui/Alert";
import "../style/HomePage.css";
import { House } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";

export default function HomePage() {

const { isAuthenticated } = useAuth0()


  return (
    
    <div className="home-container">
      <section className="home-card">
          {isAuthenticated && <Alert className="home-logged" >Sei loggato</Alert>}
          <div className="home-icon-wrapper"><House size={40}/> </div>
            <div className="home-title">
              <h1>Welcome to our website</h1>
            </div>  
            <div> 
              <p>Esplora il nostro catalogo</p>
              <Link  className="home-btn-primary" to="/games"> Esplora</Link>
            </div> 
      </section>  
    </div>
      
    
  )
}
