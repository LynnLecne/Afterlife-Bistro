export default function ModalConfirmacao({
  titulo,
  mensagem,
  textoConfirmar = "Confirmar",
  perigo = false,
  onConfirmar,
  onCancelar,
}) {
  return (
    <div className="modal-overlay">
      <div className={`card modal-confirm ${perigo ? "modal-perigo" : ""}`.trim()}>
        <h2 className="modal-titulo">{titulo}</h2>
        <p className="modal-texto">{mensagem}</p>

        <div className="modal-accoes-centro">
          {onConfirmar && (
            <button
              type="button"
              className={`btn-showtime ${perigo ? "btn-confirm-apagar" : ""}`.trim()}
              onClick={onConfirmar}
            >
              {textoConfirmar}
            </button>
          )}

          {onCancelar && (
            <button
              type="button"
              className="btn-showtime"
              onClick={onCancelar}
            >
              {onConfirmar ? "Cancelar" : "Fechar"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
