// =====================
// FILE: src/components/User/Header.jsx
// =====================
import { Link } from "react-router-dom";
import '../../css/UserHeader.css';

export default function UserHeader() {
  return (
    <header className="user-header">
      <div className="user-header-container">
        <h1 className="user-header-title">🎬 Meu Site de Animações</h1>
        <nav className="user-header-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/series" className="nav-link">Séries</Link>
          <Link to="/temporadas" className="nav-link">Temporadas</Link>
          <Link to="/episodios" className="nav-link">Episódios</Link>
        </nav>
      </div>
    </header>
  );
}
