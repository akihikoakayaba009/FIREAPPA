import { useState } from "react";
import { API_URL } from "../../api";

export default function AddSerie() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [thumb, setThumb] = useState("");

  const salvar = async () => {
    await fetch(`${API_URL}/series`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo, descricao, thumb })
    });
    alert("Série adicionada!");
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="mb-2">➕ Adicionar Série</h2>
      <input className="w-full mb-2 p-2 rounded text-black" placeholder="Título" value={titulo} onChange={e => setTitulo(e.target.value)} />
      <textarea className="w-full mb-2 p-2 rounded text-black" placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} />
      <input className="w-full mb-2 p-2 rounded text-black" placeholder="Thumbnail" value={thumb} onChange={e => setThumb(e.target.value)} />
      <button onClick={salvar} className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500">Salvar</button>
    </div>
  );
}
