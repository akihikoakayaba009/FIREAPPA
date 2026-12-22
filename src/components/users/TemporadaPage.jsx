import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { API_URL } from "../../api";
import "../../css/Temporada.css"
import UserHeader from "../users/Header";




export default function TemporadaPage() {
  const { id } = useParams();
  const [episodios, setEpisodios] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/temporadas/${id}/episodios`).then(res => res.json()).then(setEpisodios);
  }, [id]);

  return (
      <div>
          {/* Header de usuário */}
          <UserHeader />
    
    <div className="container">
      <h1 className="home-title">Episódios</h1>
      <div className="grid">
        {episodios.map((ep) => (
          <Link key={ep.id} to={`/episodio/${ep.id}`} className="bg-gray-800 p-3 rounded-lg hover:bg-gray-700">
            <img src={ep.thumb || "https://via.placeholder.com/200x120.png?text=Ep"} alt={ep.titulo} className="card-thumb" />
            <h2 className="card-title">{ep.titulo}</h2>
          </Link>
        ))}
      </div>
    </div>
    </div>
  );
}
