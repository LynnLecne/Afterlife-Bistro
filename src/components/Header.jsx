import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import ShowtimeModal from "./ShowtimeModal";

export default function Header() {
  const [clicks, setclicks] = useState(0);
  const [mostrarModal, setMostrarModal] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleDontSayIt() {
    const contador = clicks + 1;

    if (contador < 3) {
      setclicks(contador);
    } else {
      setclicks(0);
      setMostrarModal(true);
    }
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
  <> 
    <header>
      <h1>AFTERLIFE BISTRO</h1>
      <p>"Food so good, it's to die for"</p>

      <div>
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
      </div>

      {/* no 3º click mostra o Modal e ao fechar o Modal coloca o SetMostrarModal como falso */}
      {mostrarModal && <ShowtimeModal onClose={() => setMostrarModal(false)} />}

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
        {(user?.role === "consumidor" || user?.role === "gestor") && (
          <Link to="/consumidor">Ver Menu</Link>
        )}
        {(user?.role === "cozinha" || user?.role === "gestor") && (
          <Link to="/cozinha">Cozinha</Link>
        )}

        {user && (
          <button type="button" onClick={handleLogout} className="btn-logout">
            Sair ({user.name})
          </button>
        )}
      </nav>
    </header>
  </>
  );
}
