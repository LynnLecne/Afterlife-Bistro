import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import PratoCard from "../components/PratoCard";

export default function Consumidor() {
  const { user } = useAuth();
  const [pratos, setPratos] = useState([]);
  const [carrinho, setCarrinho] = useState([]);
  const [minhasEncomendasActivas, setMinhasEncomendasActivas] = useState([]);
  const [mostrarModalSucesso, setMostrarModalSucesso] = useState(false);
  const [ultimaSenha, setUltimaSenha] = useState("");

  async function lerEncomendasActivas() {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/encomendas`);
    const data = await response.json();

    const activas = data.encomendas.filter(
      (enc) => enc.cliente === user.name && enc.estado !== "entregue",
    );
    setMinhasEncomendasActivas(activas);
  }

  useEffect(() => {
    async function carregarPratos() {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pratos`);
      const data = await response.json();
      setPratos(data.pratos);
    }

    carregarPratos();
    if (user) {
      lerEncomendasActivas();
    }
  }, [user]);

  function adicionarAoPedido(prato) {
    setCarrinho([...carrinho, prato]);
  }

  // o underscore no filter serve para ignorar o primeiro parâmetro, neste caso, o próprio objecto prato
  function removerDoPedido(indexRemover) {
    const novaLista = carrinho.filter((_, index) => index !== indexRemover);
    setCarrinho(novaLista);
  }

  const totalPedido = carrinho.reduce(
    (soma, item) => soma + Number(item.price),
    0,
  );

  async function finalizarEncomenda() {
    if (carrinho.length === 0) {
      alert("Escolhe pelo menos um prato antes de pedir!");
      return;
    }

    const novaEncomenda = {
      id: "enc" + Date.now(),
      cliente: user.name,
      items: carrinho.map((item) => item.name),
      estado: "pendente",
    };

    const response = await fetch(`${import.meta.env.VITE_API_URL}/encomendas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novaEncomenda),
    });

    if (response.ok) {
      const data = await response.json();
      setUltimaSenha(data.senha);
      setCarrinho([]);
      lerEncomendasActivas();
      setMostrarModalSucesso(true);
    }
  }

  const entradas = pratos.filter((prato) => prato.category === "entradas");
  const principais = pratos.filter((prato) => prato.category === "prato principal");
  const sobremesas = pratos.filter((prato) => prato.category === "sobremesas");

  return (
  <>
    <div>
      {mostrarModalSucesso && (
        <div className="modal-overlay">
          <div className="card modal-showtime modal-confirmado">
            <h2 className="modal-titulo-sm">🪲 Encomenda com sucesso! 🪲</h2>
            <p className="modal-texto">
              O teu pedido já seguiu para a cozinha do Bob. Podes acompanhar o
              estado no topo da página!
            </p>
            <p className="modal-senha">🎫 Senha Nº {ultimaSenha}</p>
            <button
              type="button"
              className="btn-showtime"
              onClick={() => setMostrarModalSucesso(false)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* Ticket com Número da encomenda */}
      {minhasEncomendasActivas.map((encomenda) => (
        <div key={encomenda.id} className="card bilhete-ativo">
          <h2>Pedido Ativo na Cozinha!</h2>
          <p>
            Estado atual: <strong className="bilhete-estado">{encomenda.estado}</strong>
          </p>
          <div className="bilhete-itens-box">
            <strong>Itens:</strong>
            <ul className="bilhete-lista">
              {encomenda.items.map((item, index) => (
                <li key={index}>🪦 {item}</li>
              ))}
            </ul>
          </div>

          <p className="bilhete-senha">
            🎫 Senha Nº {encomenda.senha || "9,998,383,750,000"}
          </p>
          <p className="bilhete-nota">(Agora a ser atendido: Nº 3)</p>
        </div>
      ))}

      <div className="menu-layout">
        <div>
          <h2 className="menu-titulo-topo">Entradas</h2>
          <div className="grid">
            {entradas.map((prato) => (
              <PratoCard
                key={prato.id}
                prato={prato}
                onAdicionar={adicionarAoPedido}
              />
            ))}
          </div>

          <h2>Prato Principal</h2>
          <div className="grid">
            {principais.map((prato) => (
              <PratoCard
                key={prato.id}
                prato={prato}
                onAdicionar={adicionarAoPedido}
              />
            ))}
          </div>

          <h2>Sobremesas</h2>
          <div className="grid">
            {sobremesas.map((prato) => (
              <PratoCard
                key={prato.id}
                prato={prato}
                onAdicionar={adicionarAoPedido}
              />
            ))}
          </div>
        </div>

        {/* carrinho sempre visível (sticky) */}
        <aside className="carrinho-sticky">
          <h2>Novo Pedido ({user?.name})</h2>

          {carrinho.length === 0 ? (
            <p className="carrinho-vazio">
              Ainda não selecionaste nenhum item do menu.
            </p>
          ) : (
            <>
              <ul className="carrinho-lista">
                {carrinho.map((item, index) => (
                  <li key={index} className="carrinho-item">
                    <span>
                      {item.name} - <strong>{Number(item.price).toFixed(2)} €</strong>
                    </span>
                    <button
                      type="button"
                      className="btn-remover-item"
                      onClick={() => removerDoPedido(index)}
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>

              <p className="carrinho-total">
                Total: <strong>{totalPedido.toFixed(2)} €</strong>
              </p>

              <button
                type="button"
                className="btn-showtime btn-largura-total"
                onClick={finalizarEncomenda}
              >
                Confirmar Encomenda
              </button>
            </>
          )}
        </aside>
      </div>
    </div>
  </>
  );
}
