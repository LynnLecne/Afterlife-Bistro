export default function Carrinho({
  clienteNome,
  itens,
  total,
  onRemover,
  onConfirmar,
}) {
  return (
    <aside className="carrinho-sticky">
      <h2>Novo Pedido ({clienteNome})</h2>

      {itens.length === 0 ? (
        <p className="carrinho-vazio">
          Ainda não selecionaste nenhum item do menu.
        </p>
      ) : (
        <>
          <ul className="carrinho-lista">
            {itens.map((item, index) => (
              <li key={index} className="carrinho-item">
                <span>
                  🪲 {item.name} - <strong>{Number(item.price).toFixed(2)} €</strong>
                </span>
                <button
                  type="button"
                  className="btn-remover-item"
                  onClick={() => onRemover(index)}
                >
                  X
                </button>
              </li>
            ))}
          </ul>

          <p className="carrinho-total">
            Total: <strong>{total.toFixed(2)} €</strong>
          </p>

          <button
            type="button"
            className="btn-showtime btn-largura-total"
            onClick={onConfirmar}
          >
            Confirmar Encomenda
          </button>
        </>
      )}
    </aside>
  );
}
