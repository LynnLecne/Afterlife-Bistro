import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import FrontOffice from "./layouts/FrontOffice";
import ProtectedRoute from "./layouts/ProtectedRoute";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import GestaoPratos from "./pages/GestaoPratos";
import GestaoUsers from "./pages/GestaoUsers";
import Consumidor from "./pages/Consumidor";
import Cozinha from "./pages/Cozinha";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <FrontOffice />,
    children: [
      { path: "", element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "registo", element: <Signup /> },
      { path: "nao-autorizado", element: <h2>Acesso Negado! Não tens permissão para entrar aqui.</h2> },

      {
        element: <ProtectedRoute allowedRoles={["gestor"]} />,
        children: [
          { path: "gestor/pratos", element: <GestaoPratos /> },
          { path: "gestor/users", element: <GestaoUsers /> },
        ],
      },
      {
        element: <ProtectedRoute allowedRoles={["consumidor", "gestor"]} />,
        children: [{ path: "consumidor", element: <Consumidor /> }],
      },
      {
        element: <ProtectedRoute allowedRoles={["cozinha", "gestor"]} />,
        children: [{ path: "cozinha", element: <Cozinha /> }],
      },
    ],
  },
  // Fora do FrontOffice: aparece em ecrã inteiro sem Header nem Footer!
  { path: "*", element: <NotFound /> },
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={routes} />
    </AuthProvider>
  );
}
