import { useState, useEffect } from "react";
import { API_URL } from "../../api";

export default function AddTemporada() {
  const [series, setSeries] = useState([]);
  const [serieId, setSerieId] = useState("");
  const [titulo, setTitulo] = useState("");

  // Buscar séries do banco ao carregar o componente
  useEffect(() => {
    fetch(`${API_URL}/series`)
      .then(res => res.json())
      .then(data => setSeries(data))
      .catch(err => console.error("Erro ao buscar séries:", err));
  }, []);

  const salvar = async () => {
    if (!serieId) return alert("Selecione uma série");
    if (!titulo) return alert("Digite o título da temporada");

    try {
      await fetch(`${API_URL}/temporadas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serie_id: serieId, titulo })
      });
      alert("✅ Temporada adicionada!");
      setSerieId("");
      setTitulo("");
    } catch (err) {
      console.error(err);
      alert("❌ Erro ao adicionar temporada");
    }
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-white">
      <h2 className="mb-2 text-lg font-semibold">➕ Adicionar Temporada</h2>

      <div className="mb-2">
        <label className="block mb-1 text-sm">Selecione a Série</label>
        <select
          className="w-full p-2 rounded text-black"
          value={serieId}
          onChange={e => setSerieId(e.target.value)}
        >
          <option value="">Selecione uma série</option>
          {series.map(s => (
            <option key={s.id} value={s.id}>
              {s.titulo}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-2">
        <label className="block mb-1 text-sm">Título da Temporada</label>
        <input
          className="w-full p-2 rounded text-black"
          placeholder="Título da Temporada"
          value={titulo}
          onChange={e => setTitulo(e.target.value)}
        />
      </div>

      <button
        onClick={salvar}
        className="bg-green-600 px-4 py-2 rounded hover:bg-green-500"
      >
        Salvar
      </button>
    </div>
  );
}
