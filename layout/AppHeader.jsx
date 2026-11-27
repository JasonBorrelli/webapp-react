import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'Games',
    path: '/games'
  },
  {
    label: 'About',
    path: '/about'
  },

]

export default function AppHeader() {
  return (
    <header className="bg-blue px-4 py-2 mb-4 d-flex justify-content-between align-items-center">
      <Link to="/">My project</Link>
      <ul className="d-flex justify-content-between list-unstyled gap-3 align-items-center m-3">
        {navLinks.map(item => (
         <li key={item.label}>
            <Link className="text-dark" to={item.path}>{item.label}</Link>
         </li> 
        ))}
      </ul>
      <button className="btn btn-info rounded-3 px-2 text-dark d-flex align-items-center gap-2"> <Plus size={20}/> Aggiungi Gioco </button>
    </header>
  )
}
