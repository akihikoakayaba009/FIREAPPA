import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { API_URL } from "../api";

export default function EpisodioPage() {
  const { id } = useParams();
  const [episodio, setEpisodio] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/episodio/${id}`).then(res => res.json()).then(setEpisodio);
  }, [id]);

  if (!episodio) return <p className="text-white">Carregando...</p>;

  return (
    <div className="p-6 text-white bg-gray-900 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">{episodio.titulo}</h1>
      <video className="w-full max-w-3xl mx-auto mb-6 rounded-lg" controls preload="auto">
        <source src={episodio.videoUrl} type="video/mp4" />
      </video>
      <p>{episodio.descricao}</p>
    </div>
  );
}
