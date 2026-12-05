import Footer from "./Footer";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import "../../styles/professional-theme.css";

function Userlayout() {
  return (
    <div className="pro-theme">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
export default Userlayout;