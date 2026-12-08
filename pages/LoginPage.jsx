import { UserRoundShield } from 'lucide-react';
import '../style/log.css'
import { useAuth0 } from '@auth0/auth0-react';


export default function LoginPage() {
  const{loginWithRedirect} = useAuth0()


  return (
    <div className="login-container">
      <section className="login-card">
        <div className="login-icon-wrapper"> <UserRoundShield size={36} /> </div>

        <div className="login-header">
          <h1 className="login-title">Accedi come admin</h1>
        </div>
        <div>
         <button className="login-btn-primary" onClick={loginWithRedirect}>Accedi</button>
        </div>
      </section>
    </div>
  );
}