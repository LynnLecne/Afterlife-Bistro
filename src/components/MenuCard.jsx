import PratoCard from "./PratoCard";

export default function MenuCard({ titulo, pratos, onAdicionar }) {
  return (
    <section>
      <h2 className={titulo === "Entradas" ? "menu-titulo-topo" : undefined}>
        {titulo}
      </h2>

      {pratos.length === 0 ? (
        <p className="carrinho-vazio">
          Ainda não existem pratos nesta categoria.
        </p>
      ) : (
        <div className="grid">
          {pratos.map((prato) => (
            <PratoCard
              key={prato.id}
              prato={prato}
              onAdicionar={onAdicionar}
            />
          ))}
        </div>
      )}
    </section>
  );
}
