import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [passMatch, setPassMatch] = useState(true);
  const [erroRegisto, setErroRegisto] = useState(null);
  const navigate = useNavigate();

  async function registUser(event) {
    event.preventDefault();
    setPassMatch(true);
    setErroRegisto(null);

    const formData = new FormData(event.target);
    const password = formData.get("password");
    const passwordConfirmation = formData.get("passwordConfirmation");

    // validação de tamanho mínimo
    if (password.length < 6) {
      setErroRegisto("A password deve ter pelo menos 6 caracteres!");
      return;
    }

    // validação de confirmação (passwords iguais)
    if (password !== passwordConfirmation) {
      setPassMatch(false);
      return;
    }

    const user = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: password,
      role: "consumidor",
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const data = await response.json();

      if (!response.ok) {
        setErroRegisto(data.message || "Falha no registo.");
        return;
      }

      navigate("/login");
    } catch (error) {
      setErroRegisto("Erro ao comunicar com o servidor.");
    }
  }

  return (
  <>
    <div className="form-box">
      <h2>Registo de Nova Alma</h2>
      <form onSubmit={registUser}>
        <label>Nome</label>
        <input name="name" type="text" placeholder="O teu nome" required />

        <label>Email</label>
        <input name="email" type="email" placeholder="O teu email" required />

        <label>Password (mínimo 6 caracteres)</label>
        <input name="password" type="password" minLength={6} required />

        <label>Confirme a Password</label>
        <input
          name="passwordConfirmation"
          type="password"
          minLength={6}
          required
        />

        {!passMatch && (
          <p className="msg-erro">Atenção: as passwords não coincidem!</p>
        )}

        {erroRegisto && <p className="msg-erro">⚠️ {erroRegisto}</p>}

        <button type="submit" className="btn-showtime">
          Registar
        </button>
      </form>
    </div>
  </>
  );
}
