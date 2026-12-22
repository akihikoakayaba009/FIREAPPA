import { useState } from "react";
import AddSerie from "./AddSerie";
import AddTemporada from "./AddTemporada";
import AddEpisodio from "./AddEpisodio";
import '../../css/Admin.css';

export default function Admin() {
  const [activeTab, setActiveTab] = useState("serie");

  return (
    <div className="admin-container">
      <h1 className="admin-title">Painel do Criador</h1>

      <div className="admin-tabs">
        <button className={`tab-button ${activeTab === 'serie' ? 'active tab-blue' : ''}`} onClick={() => setActiveTab('serie')}>Série</button>
        <button className={`tab-button ${activeTab === 'temporada' ? 'active tab-green' : ''}`} onClick={() => setActiveTab('temporada')}>Temporada</button>
        <button className={`tab-button ${activeTab === 'episodio' ? 'active tab-purple' : ''}`} onClick={() => setActiveTab('episodio')}>Episódio</button>
      </div>

      <div className="admin-content">
        {activeTab === 'serie' && <AddSerie />}
        {activeTab === 'temporada' && <AddTemporada />}
        {activeTab === 'episodio' && <AddEpisodio />}
      </div>
    </div>
  );
}
