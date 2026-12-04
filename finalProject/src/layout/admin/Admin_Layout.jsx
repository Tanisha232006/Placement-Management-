import { Outlet, useNavigate } from "react-router-dom";
import Admin_Footer from "./Admin_Footer";
import Admin_Header from "./Admin_Header";
import AuthServices from "../../services/AuthServices";
import { useEffect } from "react";
import { toast } from "react-toastify";

function Admin_Layout() {
  const userType = AuthServices.getUserType();
  const isLogin = AuthServices.getIsLogin();
  const nav = useNavigate();

  useEffect(() => {
    if (!isLogin || String(userType) !== "1") {
      toast.warning("Admin access required. Please login as Admin.");
      nav("/login");
    }
  }, [isLogin, userType, nav]);

  if (!isLogin || String(userType) !== "1") {
    return null;
  }

  return (
    <>
      <Admin_Header />
      <Outlet />
      <Admin_Footer />
    </>
  );
}

export default Admin_Layout;
