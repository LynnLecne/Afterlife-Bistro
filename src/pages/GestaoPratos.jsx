import { useState, useEffect } from "react";

export default function GestaoPratos() {
  const [error, setError] = useState(null);
  const [sucesso, setSucesso] = useState(false);
  const [pratos, setPratos] = useState([]);
  const [pratoParaApagar, setPratoParaApagar] = useState(null);

  // buscar lista actual de pratos à API (GET)
  async function lerPratos() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pratos`);
      const data = await response.json();
      setPratos(data.pratos);
    } catch (err) {
      console.error("Erro ao carregar pratos:", err);
    }
  }

  useEffect(() => {
    lerPratos();
  }, []);

  // criar novo prato (POST)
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

      setSucesso(true);
      event.target.reset();
      lerPratos(); // actualiza o menu de seguida
    } catch (err) {
      setError(err.message);
    }
  }

  // apagar o prato selecionado (DELETE)
  async function confirmarApagarPrato(id) {
    if (!id) return;

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/pratos/${id}`,
      {
        method: "DELETE",
      }
    );

    if (response.ok) {
      setPratoParaApagar(null);
      lerPratos();
    }
  }

  return (
  <>
    <div>
      {/* modal para indicar a criação de um novo prato */}
      {sucesso && (
        <div className="modal-overlay">
          <div className="card modal-confirm">
            <h2 className="modal-titulo">🪲 Prato Criado! 🪲</h2>
            <p className="modal-texto">
              It's Showtime! A nova iguaria já está disponível no menu.
            </p>
            <button
              type="button"
              className="btn-showtime"
              onClick={() => setSucesso(false)}
            >
              Continuar
            </button>
          </div>
        </div>
      )}

      {/* modal para confirmar a remoção do prato */}
      {pratoParaApagar && (
        <div className="modal-overlay">
          <div className="card modal-confirm modal-perigo">
            <h2 className="modal-titulo">Banir Prato?</h2>
            <p className="modal-texto">
              Tens a certeza que queres remover <strong>{pratoParaApagar.name}</strong> do menu?
            </p>
            <div className="modal-acoes-centro">
              <button
                type="button"
                className="btn-showtime btn-confirm-apagar"
                onClick={() => confirmarApagarPrato(pratoParaApagar.id)}
              >
                Sim, Apagar
              </button>
              <button
                type="button"
                className="btn-fugir"
                onClick={() => setPratoParaApagar(null)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* form para adicionar pratos novos */}
      <div className="form-box form-box-largo">
        <h2>Adicionar Novo Prato</h2>

        {error && <p className="msg-erro">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label htmlFor="name">Nome do Prato</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Nasty tasty"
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
                className="sem-margem"
                required
              />
            </div>

            <div>
              <label htmlFor="description">Descrição</label>
              <textarea
                id="description"
                name="description"
                rows="4"
                placeholder="Breve descrição dos ingredientes..."
                className="textarea-vertical"
                required
              />

              <label htmlFor="image">Fotografia (Opcional)</label>
              <input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                className="sem-margem"
              />
            </div>
          </div>

          <div className="form-rodape-direita">
            <button type="submit" className="btn-showtime">
              + Adicionar ao Menu
            </button>
          </div>
        </form>
      </div>

      {/* lista de pratos do menu para apagar */}
      <div className="form-box form-box-largo secao-tabela">
        <h2>Pratos no Menu ({pratos.length})</h2>

        <div className="tabela-wrapper">
          <table className="tabela-pratos">
            <thead>
              <tr>
                <th>Prato</th>
                <th>Categoria</th>
                <th>Preço</th>
                <th>Acções</th>
              </tr>
            </thead>
            <tbody>
              {pratos.map((prato) => (
                <tr key={prato.id}>
                  <td className="col-nome">{prato.name}</td>
                  <td className="col-categoria">{prato.category}</td>
                  <td className="col-preco">
                    {Number(prato.price).toFixed(2)} €
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-apagar-tabela"
                      onClick={() =>
                        setPratoParaApagar({ id: prato.id, name: prato.name })
                      }
                    >
                      Apagar
                    </button>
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
