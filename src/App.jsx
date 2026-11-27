import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "../pages/HomePage"
import AboutPage from "../pages/AboutPage"
import GamesPage from "../pages/GamesPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/about" element={<AboutPage />}/>
        <Route path="/games" element={<GamesPage />}/>
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
