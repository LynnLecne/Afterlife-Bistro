import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function BackOffice() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="backoffice-layout">
      {/* Barra Superior Compacta de BackOffice */}
      <nav className="backoffice-nav">
        <div className="backoffice-brand">
          <span className="backoffice-logo">🪲</span>
          <div>
            <h1 className="backoffice-titulo">AFTERLIFE BACKOFFICE</h1>
            <span className="backoffice-subtitulo">
              Painel Operacional • {user?.role}
            </span>
          </div>
        </div>

        {/* Links de Operação */}
        <div className="nav-links backoffice-links">
          {user?.role === "gestor" && (
            <>
              <Link to="/gestor/pratos">Gestão Pratos</Link>
              <Link to="/gestor/users">Gestão Users</Link>
            </>
          )}

          {(user?.role === "cozinha" || user?.role === "gestor") && (
            <Link to="/cozinha">Cozinha</Link>
          )}

          {user?.role === "gestor" && (
            <Link to="/consumidor" className="link-vista-cliente">
              Vista Cliente (Menu)
            </Link>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="btn-logout"
          >
            Sair ({user?.name})
          </button>
        </div>
      </nav>

      {/* Conteúdo Principal do BackOffice */}
      <main className="backoffice-main">
        <Outlet />
      </main>

      {/* Rodapé Técnico Simples */}
      <footer className="backoffice-footer">
        Sistema de Gestão Interna • Afterlife Bistro
      </footer>
    </div>
  );
}
