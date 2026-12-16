import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const { email, password } = Object.fromEntries(formData.entries());

    const loggedUser = await login({ email, password });

    if (loggedUser) {
      if (loggedUser.role === "gestor") {
        navigate("/gestor/pratos");
      } else if (loggedUser.role === "cozinha") {
        navigate("/cozinha");
      } else {
        navigate("/consumidor");
      }
    } else {
      alert("Credenciais inválidas no Além! Verifica o email e a password.");
    }
  }

  return (
  <>
    <div className="form-box">
      <h2>Entrar no Além</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="email@afterlife.com"
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="password"
          required
        />

        <button type="submit" className="btn-showtime">
          Entrar
        </button>
      </form>
    </div>
  </>
  );
}
