import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import ShowtimeModal from "./ShowtimeModal";

export default function Header() {
  const [clicks, setClicks] = useState(0);
  const [mostrarModal, setMostrarModal] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleDontSayIt() {
    const contador = clicks + 1;

    if (contador < 3) {
      setClicks(contador);
    } else {
      setClicks(0);
      setMostrarModal(true);
    }
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <header className="header-compacto">
        <div className="header-brand">
          <h1>AFTERLIFE BISTRO</h1>
          <p>"Food so good, it's to die for"</p>
        </div>

        <nav className="nav-links">
          {!user && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/registo">Registo</Link>
            </>
          )}

          {user?.role === "gestor" && (
            <>
              <Link to="/gestor/users">Gestão Users</Link>
              <Link to="/gestor/pratos">Gestão Pratos</Link>
            </>
          )}
          {(user?.role === "cozinha" || user?.role === "gestor") && (
            <Link to="/cozinha">Cozinha</Link>
          )}
          {(user?.role === "consumidor" || user?.role === "gestor") && (
            <Link to="/consumidor">Ver Menu</Link>
          )}

          {user && (
            <button type="button" onClick={handleLogout} className="btn-logout">
              Sair ({user.name})
            </button>
          )}
        </nav>

        <button
          type="button"
          onClick={handleDontSayIt}
          className="letreiro-betelgeuse"
          title="Don't say it!"
        >
          <span className="letreiro-setas">▼ ▼ ▼</span>
          <span className="letreiro-titulo">★ BETELGEUSE ★</span>
          <span className="letreiro-setas">▼ ▼ ▼</span>
          <span className="letreiro-contador">
            DON'T SAY IT 3 TIMES ({clicks}/3)
          </span>
        </button>
      </header>

      {mostrarModal && <ShowtimeModal onClose={() => setMostrarModal(false)} />}
    </>
  );
}
