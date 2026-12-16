import { useState, useEffect } from "react";

export default function Gestor() {
  const [error, setError] = useState(null);
  const [utilizadores, setUtilizadores] = useState([]);

  // ler os utilizadores registados (GET)
  async function lerUtilizadores() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users`);
      const data = await response.json();
      setUtilizadores(data.users);
    } catch (err) {
      console.error("Erro ao carregar utilizadores:", err);
    }
  }

  useEffect(() => {
    lerUtilizadores();
  }, []);

  // alterar o role de um utilizador (PUT)
  async function alterarRole(email, novoRole) {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/users/${email}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ role: novoRole }),
    });

    if (response.ok) {
      lerUtilizadores();
    }
  }

  // adicionar novo prato com upload de imagem (POST)
  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.target);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pratos`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Erro ao guardar o prato na API.");
      }

      alert("It's Showtime! Prato e imagem guardados no servidor.");
      event.target.reset();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
  <>
    <div>
      {/* criar prato */}
      <div className="form-box">
        <h2>Painel do Beetlejuice - Novo Prato</h2>
        <p className="subtitulo-secao">
          Adiciona uma nova iguaria macabra ao menu:
        </p>

        {error && <p className="msg-erro">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Nome do Prato</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Ex: Baratas Crocantes do Além"
            required
          />

          <label htmlFor="category">Categoria</label>
          <select id="category" name="category">
            <option value="entradas">Entradas</option>
            <option value="prato principal">Prato Principal</option>
            <option value="sobremesas">Sobremesas</option>
          </select>

          <label htmlFor="price">Preço (€)</label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            required
          />

          <label htmlFor="image">Imagem do Prato</label>
          <input
            id="image"
            name="image"
            type="file"
            accept="image/*"
            required
          />

          <button type="submit" className="btn-showtime">
            Adicionar ao Menu
          </button>
        </form>
      </div>

      {/* users e roles */}
      <div className="form-box form-box-largo secao-tabela">
        <h2>Almas Registadas & Permissões</h2>
        <p className="subtitulo-secao">
          Define o destino de cada alma registada no Afterlife Bistro:
        </p>

        <div className="tabela-wrapper">
          <table className="tabela-pratos">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Role Actual</th>
                <th>Alterar Role</th>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </>
  );
}
