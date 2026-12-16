import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function FrontOffice() {
  return (
    <>
      <Header />
      <div className="faixa"></div>

      <main>
        <Outlet />
      </main>

      <div className="faixa"></div>
      <footer>
        Afterlife Bistro
      </footer>
    </>
  );
}