import { useState, useEffect } from "react";

export default function Cozinha() {
  const [encomendas, setEncomendas] = useState([]);

  // para guardar os IDs dos pedidos entregues há menos de 2.5 segundos
  const [acabadosDeEntregar, setAcabadosDeEntregar] = useState([]);

  // buscar todas as encomendas da API (GET)
  async function lerEncomendas() {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/encomendas`);
    const data = await response.json();
    setEncomendas(data.encomendas);
  }

  useEffect(() => {
    lerEncomendas();
  }, []);

  // actualizar o estado da encomenda na API (PUT)
  async function actualizarEstado(id, novoEstado) {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/encomendas/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ estado: novoEstado }),
    });

    if (response.ok) {
      // Se passou a entregue, mantém visível durante 2.5 segundos
      if (novoEstado === "entregue") {
        setAcabadosDeEntregar((prev) => [...prev, id]);

        setTimeout(() => {
          setAcabadosDeEntregar((prev) => prev.filter((item) => item !== id));
        }, 2500);
      }

      lerEncomendas();
    }
  }

  // converte o estado para uma classe CSS limpa (badges)
  function classeEstado(estado) {
    if (estado === "entregue") return "estado-entregue";
    if (estado === "em confecção") return "estado-confeccao";
    return "estado-pendente";
  }

  // mostra os pedidos pendentes e os que acabaram de ser entregues (durante 2.5s)
  const pedidosVisiveis = encomendas.filter(
    (encomenda) => encomenda.estado !== "entregue" || acabadosDeEntregar.includes(encomenda.id)
  );

  return (
  <>
    <div>
      <h2>Cozinha do Bob - Pedidos Ativos</h2>

      {pedidosVisiveis.length === 0 ? (
        <p>Nenhum pedido pendente na cozinha. Tudo calmo no Além!</p>
      ) : (
        <div className="grid">
          {pedidosVisiveis.map((encomenda) => (
            <div
              key={encomenda.id}
              className={`card card-pedido ${classeEstado(encomenda.estado)}`}
            >
              <h3>Cliente: {encomenda.cliente}</h3>

              <p className="pedido-estado-linha">
                <strong>Estado:</strong>{" "}
                <span className="estado-badge">{encomenda.estado}</span>
              </p>

              <ul className="pedido-itens">
                {encomenda.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <div className="pedido-acoes">
                <button
                  type="button"
                  className="btn-showtime"
                  onClick={() => actualizarEstado(encomenda.id, "em confecção")}
                  disabled={
                    encomenda.estado === "em confecção" || encomenda.estado === "entregue"
                  }
                >
                  It's Showtime! (Em confecção)
                </button>

                <button
                  type="button"
                  className="btn-showtime btn-entregar"
                  onClick={() => actualizarEstado(encomenda.id, "entregue")}
                  disabled={encomenda.estado === "entregue"}
                >
                  {encomenda.estado === "entregue"
                    ? "A enviar para o Mundo dos Vivos..."
                    : "Enviado para o Mundo dos Vivos! (Entregue)"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </>
  );
}
