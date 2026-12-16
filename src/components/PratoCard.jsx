export default function PratoCard({ prato, onAdicionar }) {
  return (
  <>
    <div className="card">
      <img
        src={`${import.meta.env.VITE_API_URL}/${prato.image}`}
        alt={prato.name}
        className="prato-img"
        onError={(e) => {
          e.target.hidden = true;
        }}
      />

      <h3>{prato.name}</h3>
      <p className="prato-desc">{prato.description}</p>
      <p className="prato-preco">{Number(prato.price).toFixed(2)} €</p>
      <button
        type="button"
        className="btn-showtime"
        onClick={() => onAdicionar(prato)}
      >
        + Adicionar ao Pedido
      </button>
    </div>
  </>
  );
}
