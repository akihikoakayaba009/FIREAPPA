import { useState, useEffect } from "react";
import { API_URL } from "../../api";

export default function AddEpisodio() {
  const [series, setSeries] = useState([]);
  const [selectedSerie, setSelectedSerie] = useState("");
  const [temporadas, setTemporadas] = useState([]);
  const [selectedTemporada, setSelectedTemporada] = useState("");

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [thumbFile, setThumbFile] = useState(null);

  // Buscar séries
  useEffect(() => {
    fetch(`${API_URL}/series`)
      .then(res => res.json())
      .then(setSeries)
      .catch(console.error);
  }, []);

  // Buscar temporadas
  useEffect(() => {
    if (!selectedSerie) {
      setTemporadas([]);
      setSelectedTemporada("");
      return;
    }
    fetch(`${API_URL}/series/${selectedSerie}/temporadas`)
      .then(res => res.json())
      .then(setTemporadas)
      .catch(console.error);
  }, [selectedSerie]);

  const salvar = async () => {
    if (!selectedSerie || !selectedTemporada)
      return alert("Selecione série e temporada");
    if (!titulo || !videoFile)
      return alert("Título e vídeo são obrigatórios");

    const formData = new FormData();
    formData.append("temporada_id", selectedTemporada);
    formData.append("titulo", titulo);
    formData.append("descricao", descricao);
    formData.append("video", videoFile);
    if (thumbFile) formData.append("thumb", thumbFile);

    try {
      const res = await fetch(`${API_URL}/episodios/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Erro ao enviar episódio");
      alert("✅ Episódio adicionado com sucesso!");
      setTitulo("");
      setDescricao("");
      setVideoFile(null);
      setThumbFile(null);
    } catch (err) {
      console.error(err);
      alert("❌ Erro ao salvar episódio");
    }
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-white">
      <h2 className="text-xl font-semibold mb-4">🎬 Adicionar Episódio</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 text-sm">Série</label>
          <select
            className="w-full p-2 rounded text-black"
            value={selectedSerie}
            onChange={(e) => setSelectedSerie(e.target.value)}
          >
            <option value="">Selecione a série</option>
            {series.map((s) => (
              <option key={s.id} value={s.id}>{s.titulo}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 text-sm">Temporada</label>
          <select
            className="w-full p-2 rounded text-black"
            value={selectedTemporada}
            onChange={(e) => setSelectedTemporada(e.target.value)}
          >
            <option value="">Selecione a temporada</option>
            {temporadas.map((t) => (
              <option key={t.id} value={t.id}>{t.titulo}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 text-sm">Título do episódio</label>
          <input
            className="w-full p-2 rounded text-black"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Título"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm">Arquivo de vídeo</label>
          <input
            type="file"
            accept="video/*"
            className="w-full p-2 bg-white rounded"
            onChange={(e) => setVideoFile(e.target.files[0])}
          />
          {videoFile && <p className="text-green-400 mt-1">{videoFile.name}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block mb-1 text-sm">Descrição</label>
          <textarea
            className="w-full p-2 rounded text-black"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descrição"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block mb-1 text-sm">Thumbnail</label>
          <input
            type="file"
            accept="image/*"
            className="w-full p-2 bg-white rounded"
            onChange={(e) => setThumbFile(e.target.files[0])}
          />
          {thumbFile && <p className="text-green-400 mt-1">{thumbFile.name}</p>}
        </div>
      </div>

      <button
        onClick={salvar}
        className="mt-4 bg-purple-600 px-4 py-2 rounded hover:bg-purple-500"
      >
        Salvar
      </button>
    </div>
  );
}
