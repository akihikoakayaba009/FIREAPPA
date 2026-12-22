import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/users/Home";
import SeriePage from "./components/users/SeriePage";
import TemporadaPage from "./components/users/TemporadaPage";
import EpisodioPage from "./components/users/EpisodioPage";
import Admin from "./components/Admin/Admin";


export default function App() {
return (
<Router>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/serie/:id" element={<SeriePage />} />
<Route path="/temporada/:id" element={<TemporadaPage />} />
<Route path="/episodio/:id" element={<EpisodioPage />} />
<Route path="/admin" element={<Admin />} />
</Routes>
</Router>
);
}