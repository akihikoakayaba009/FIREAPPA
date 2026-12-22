import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../../api";
import '../../css/Home.css';

export default function Home() {
  const [series, setSeries] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/series`).then(res => res.json()).then(setSeries);
  }, []);

  return (
    <div className="home-container">
      <h1 className="home-title">🎬 Minhas Animações</h1>
      <div className="series-grid">
        {series.map((serie) => (
          <Link key={serie.id} to={`/serie/${serie.id}`} className="series-card">
            <img src={serie.thumb || "https://via.placeholder.com/300x180.png?text=Serie"} alt={serie.titulo} className="series-thumb" />
            <p className="series-title">{serie.titulo}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}