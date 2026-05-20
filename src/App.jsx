import './App.css'
import Hero from './components/Hero'
import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AdvisorsPage from "./pages/AdvisorsPage";
import AdvisorDetailPage from "./pages/AdvisorDetailPage";
import FavoritesPage from "./pages/FavoritesPage";

function App() {
  return (
    <main className="app"> 
      <Hero/>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/advisors">Advisors</Link>
        <Link to="/favorites">Favorites</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/advisors" element={<AdvisorsPage />} />
        <Route path="/advisors/:advisorId" element={<AdvisorDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </main>
  );
}

export default App;