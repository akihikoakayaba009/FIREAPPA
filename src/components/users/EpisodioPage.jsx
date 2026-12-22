import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Player, BigPlayButton, ControlBar } from "video-react";
import UserHeader from "../users/Header";
import { API_URL } from "../../api";
import "video-react/dist/video-react.css";
import "../../css/Player.css"; // Importando o CSS externo

export default function EpisodioPage() {
  const { id } = useParams();
  const [episodio, setEpisodio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEpisodio = async () => {
      try {
        const res = await fetch(`${API_URL}/episodios/${id}`);
        if (!res.ok) throw new Error("Episódio não encontrado");
        const data = await res.json();
        setEpisodio(data);
      } catch (err) {
        console.error("Erro ao carregar episódio:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEpisodio();
  }, [id]);

  if (loading)
    return <p className="text-white text-center mt-10">Carregando...</p>;
  if (!episodio)
    return <p className="text-white text-center mt-10">Episódio não encontrado</p>;

  const videoUrl = `${API_URL}${episodio.videoUrl}`;
  const thumbUrl = episodio.thumb ? `${API_URL}${episodio.thumb}` : null;

  return (
    <div><UserHeader />
    <div className="episodio-page">
      

      <h1 className="episodio-title">{episodio.titulo}</h1>

      <div className="episodio-player-wrapper">
        <Player playsInline poster={thumbUrl} src={videoUrl}>
          <BigPlayButton position="center" />
          <ControlBar autoHide={true} />
        </Player>
      </div>

      <p className="episodio-description">{episodio.descricao}</p>
    </div>
    </div>
  );
}
