import { Link } from "react-router-dom";

const navLinks = [
  {
    label: 'Home',
    path: '/',
  },
  {
    label: 'About',
    path: '/about'
  },
  {
    label: 'Games',
    path: '/games'
  }

]

export default function AppHeader() {
  return (
    <header>
      <Link to="/">My project</Link>
      <ul>
        {navLinks.map(item => (
         <li key={item.label}>
            <Link to={item.path}>{item.label}</Link>
         </li> 
        ))}
      </ul>
    </header>
  ) 
}
