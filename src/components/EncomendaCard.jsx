export default function EncomendaCard({ encomenda, onMudarEstado }) {
  const classeEstado =
    encomenda.estado === "entregue"
      ? "estado-entregue"
      : encomenda.estado === "em confecção"
        ? "estado-confeccao"
        : "";

  return (
  <>
    <div className={`card card-pedido ${classeEstado}`.trim()}>
      <h3>Cliente: {encomenda.cliente}</h3>

      <p className="pedido-estado-linha">
        <strong>Estado: </strong><span className="estado-badge">{encomenda.estado}</span>
      </p>

      <ul className="pedido-itens">
        {encomenda.items.map((item, index) => (
          <li key={index}>🪲 {item}</li>
        ))}
      </ul>

      <div className="pedido-accoes">
        <button
          type="button"
          className="btn-showtime"
          onClick={() => onMudarEstado(encomenda.id, "em confecção")}
          disabled={
            encomenda.estado === "em confecção" ||
            encomenda.estado === "entregue"
          }
        >
          It's Showtime! (Em confecção)
        </button>

        <button
          type="button"
          className="btn-showtime btn-entregar"
          onClick={() => onMudarEstado(encomenda.id, "entregue")}
          disabled={encomenda.estado === "entregue"}
        >
          {encomenda.estado === "entregue"
            ? "A enviar para o Mundo dos Vivos..."
            : "Enviado para o Mundo dos Vivos! (Entregue)"}
        </button>
      </div>
    </div>
  </>
  );
}
