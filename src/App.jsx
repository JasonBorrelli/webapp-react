import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from "../pages/HomePage"
import AboutPage from "../pages/AboutPage"
import GamesPage from "../pages/GamesPage"
import AppLayout from "../layout/AppLayout"
import NotFound from "../pages/NotFound"
import SingleGamePage from "../pages/SingleGamePage"
import NewGamePage from "../pages/NewGamePage"
  
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />}/>
          <Route path="/about" element={<AboutPage />}/>
          <Route path="/games" element={<GamesPage />}/>
          <Route path="/games/:id" element={<SingleGamePage />}/>
          <Route path="/games/new" element={<NewGamePage />}/>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
