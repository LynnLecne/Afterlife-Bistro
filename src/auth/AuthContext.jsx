import { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("afterlife_user") ?? "null") // verificar se existe user gravado na localStorage
  );

  const login = async (credentials) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) return null;

      const data = await response.json(); // recebe { name, role }
      setUser(data);
      localStorage.setItem("afterlife_user", JSON.stringify(data));
      return data; // devolve o utilizador logado
    } catch {
      return null;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("afterlife_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
