import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import Modal from "../components/Modal";

export default function GestaoUsers() {
  const { user: userLogado } = useAuth();
  const [utilizadores, setUtilizadores] = useState([]);
  const [userParaApagar, setUserParaApagar] = useState(null);

  async function carregarUtilizadores() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users`);
      const data = await response.json();
      setUtilizadores(data.users);
    } catch (err) {
      console.error("Erro ao carregar utilizadores:", err);
    }
  }

  useEffect(() => {
    carregarUtilizadores();
  }, []);

  // para alterar o role dos utilizadores (PUT)
  async function alterarRole(email, novoRole) {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/users/${email}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ role: novoRole }),
    });

    if (response.ok) {
      carregarUtilizadores();
    }
  }

  // para apgar users
  async function confirmarApagarUser(emailParaApagar) {
    if (!emailParaApagar) return;

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/users/${emailParaApagar}`,
      {
        method: "DELETE",
      },
    );

    if (response.ok) {
      setUserParaApagar(null);
      carregarUtilizadores();
    }
  }

  return (
  <>
    <div className="form-box form-box-largo">
      <h2>Gestão de Utilizadores</h2>
      <p className="subtitulo-secao">
        Define o destino de cada alma ou bane-a para sempre do Afterlife Bistro:
      </p>

      {/* modal de confirmação antes de apagar */}
      {userParaApagar && (
        <Modal
          titulo="Banir Alma?"
          mensagem={`Tens a certeza que queres apagar a conta de ${userParaApagar.name}?`}
          textoConfirmar="Sim, Apagar"
          perigo
          onConfirmar={() => confirmarApagarUser(userParaApagar.email)}
          onCancelar={() => setUserParaApagar(null)}
        />
      )}

      <div className="tabela-wrapper">
        <table className="tabela-pratos">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Role Actual</th>
              <th>Alterar Role</th>
              <th>Acções</th>
            </tr>
          </thead>
          <tbody>
            {utilizadores.map((user) => (
              <tr key={user.email}>
                <td>{user.name}</td>
                <td className="col-email">{user.email}</td>
                <td className={`role-badge role-${user.role}`}>{user.role}</td>
                <td>
                  <select
                    className="select-role"
                    value={user.role}
                    onChange={(e) => alterarRole(user.email, e.target.value)}
                  >
                    <option value="consumidor">Consumidor</option>
                    <option value="cozinha">Cozinha</option>
                    <option value="gestor">Gestor</option>
                  </select>
                </td>
                <td>
                  {user.name !== userLogado?.name ? (
                    <button
                      type="button"
                      className="btn-apagar-tabela"
                      onClick={() => setUserParaApagar(user)}
                    >
                      Apagar
                    </button>
                  ) : (
                    <span className="tag-proprio">(Tu)</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </>
  );
}
