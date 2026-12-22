import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { API_URL } from "../../api";
import '../../css/Serie.css';
import UserHeader from "../users/Header";

export default function SeriePage() {
  const { id } = useParams();
  const [temporadas, setTemporadas] = useState([]);
  const [serie, setSerie] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/series`).then(res => res.json()).then(series => {
      setSerie(series.find(s => s.id === parseInt(id)));
    });
    fetch(`${API_URL}/series/${id}/temporadas`).then(res => res.json()).then(setTemporadas);
  }, [id]);

  if (!serie) return <p className="text-white">Carregando...</p>;

  return (
    <div>
      {/* Header de usuário */}
      <UserHeader />

      {/* Conteúdo da página */}
      <div className="container">
        {/* Grid com informações da série */}
        <div className="serie-grid">
          <div className="serie-card">
            <img 
              src={serie.thumb || "https://via.placeholder.com/200x120.png?text=Ep"} 
              alt={serie.titulo} 
              className="serie-thumb" 
            />
            <h1 className="serie-title">{serie.titulo}</h1>
            <p className="serie-desc">{serie.descricao}</p>
          </div>
        </div>

        {/* Temporadas */}
        <h2 className="text-2xl font-semibold mt-6 mb-2">Temporadas</h2>
        <div className="temporadas-grid">
          {temporadas.map((temp) => (
            <Link key={temp.id} to={`/temporada/${temp.id}`} className="card">
              <p className="card-title">{temp.titulo}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
