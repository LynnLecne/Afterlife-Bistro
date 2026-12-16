import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import FrontOffice from "./layouts/FrontOffice";
import BackOffice from "./layouts/BackOffice";
import ProtectedRoute from "./layouts/ProtectedRoute";
import NotFound from "./layouts/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import GestaoPratos from "./pages/GestaoPratos";
import GestaoUsers from "./pages/GestaoUsers";
import Consumidor from "./pages/Consumidor";
import Cozinha from "./pages/Cozinha";

const routes = createBrowserRouter([
  // 1. Layout Público e do Consumidor (FrontOffice)
  {
    path: "/",
    element: <FrontOffice />,
    children: [
      { path: "", element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "registo", element: <Signup /> },
      { path: "nao-autorizado", element: <h2>Acesso Negado! Não tens permissão para entrar aqui.</h2> },
      {
        element: <ProtectedRoute allowedRoles={["consumidor", "gestor"]} />,
        children: [{ path: "consumidor", element: <Consumidor /> }],
      },
    ],
  },

  // 2. Layout Administrativo e Cozinha (BackOffice)
  {
    element: <BackOffice />,
    children: [
      {
        element: <ProtectedRoute allowedRoles={["gestor"]} />,
        children: [
          { path: "gestor/pratos", element: <GestaoPratos /> },
          { path: "gestor/users", element: <GestaoUsers /> },
        ],
      },
      {
        element: <ProtectedRoute allowedRoles={["cozinha", "gestor"]} />,
        children: [{ path: "cozinha", element: <Cozinha /> }],
      },
    ],
  },

  // 3. Página 404 Isolada
  { path: "*", element: <NotFound /> },
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={routes} />
    </AuthProvider>
  );
}