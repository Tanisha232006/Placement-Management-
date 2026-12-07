import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import ComHeader from "./ComHeader";
import ComFooter from "./ComFooter";
import AuthServices from "../../services/AuthServices";
import { toast } from "react-toastify";
import "./CompanyTheme.css";

function CompLayout() {
  const userType = AuthServices.getUserType();
  const isLogin = AuthServices.getIsLogin();
  const nav = useNavigate();

  useEffect(() => {
    if (!isLogin || String(userType) !== "2") {
      toast.warning("Company access required. Please login as a Company.");
      nav("/login");
    }
  }, [isLogin, userType, nav]);

  if (!isLogin || String(userType) !== "2") {
    return null;
  }

  return (
    <div className="company-portal">
      <ComHeader />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <ComFooter />
    </div>
  );
}

export default CompLayout;
