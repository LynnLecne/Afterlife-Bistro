import { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function ShowtimeModal({ onClose }) {
  const { user } = useAuth();
  const [confirmado, setConfirmado] = useState(false);
  const [senhaGerada, setSenhaGerada] = useState("");

  const pratoSecreto = {
    name: "Banquete de Baratas Crocantes",
    price: 999.99,
  };

  async function pedirPratoSecreto() {
    if (!user) {
      alert("Faz login primeiro para vender a tua alma ao Beetlejuice!");
      onClose();
      return;
    }

    const novaEncomenda = {
      id: "enc" + Date.now(),
      cliente: user.name,
      items: [pratoSecreto.name + " (Pago com a Alma 💀)"],
      estado: "pendente",
    };

    const response = await fetch(`${import.meta.env.VITE_API_URL}/encomendas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novaEncomenda),
    });

    if (response.ok) {
      const data = await response.json();
      setSenhaGerada(data.senha);
      setConfirmado(true);
    }
  }

  function fecharEAtualizar() {
    onClose();
    window.location.reload();
  }

  return (
  <>
    <div className="modal-overlay">
      <div className={`card modal-showtime ${confirmado ? "modal-confirmado" : ""}`}>
        {confirmado ? (
          <>
            <h2 className="modal-titulo">💀 Pacto Selado! 💀</h2>
            <p className="modal-texto">Pedido enviado para a cozinha! A tua alma pertence agora ao Além.</p>
            <p className="modal-senha">🎫 Senha Nº {senhaGerada}</p>

            <button
              type="button"
              className="btn-showtime"
              onClick={fecharEAtualizar}
            >
              Voltar ao Menu
            </button>
          </>
        ) : (
          <div className="form-grid modal-grid">
            <div>
              <img
                src={`${import.meta.env.VITE_API_URL}/beetlejuice-tray.png`}
                alt="Beetlejuice com bandeja"
                className="modal-img"
                onError={(e) => {
                  e.target.hidden = true;
                }}
              />
            </div>
            <div>
              <h2 className="modal-titulo">🪲 IT'S SHOWTIME!</h2>
              <h3 className="modal-subtitulo">{pratoSecreto.name}</h3>
              <p className="modal-texto">A iguaria favorita do chefe, servida diretamente da Sala de Espera.</p>
              <p className="modal-preco">999.99 € <span>(ou a tua Alma 💀)</span></p>

              <div className="modal-accoes">
                <button
                  type="button"
                  className="btn-showtime"
                  onClick={pedirPratoSecreto}
                >
                  Pedir Prato
                </button>

                <button type="button" className="btn-fugir" onClick={onClose}>
                  Fugir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  </>
  );
}
