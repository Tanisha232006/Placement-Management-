import Footer from "./Footer";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import "./StudentTheme.css";

function Userlayout() {
  return (
    <div className="student-portal">
      <Header />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
export default Userlayout;
