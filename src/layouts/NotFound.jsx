import { Link } from "react-router-dom";

export default function NotFound() {
  return (
  <>
    <div className="form-box notfound-box">
      <h2>404 - Perdido no Limbo! 👻</h2>
      <p className="notfound-texto">
        Parece que abriste a porta errada da Sala de Espera e caíste num
        universo cheio de Vermes da Areia!
      </p>
      <Link to="/" className="btn-showtime btn-link">
        Voltar ao Afterlife Bistro
      </Link>
    </div>
  </>
  );
}
