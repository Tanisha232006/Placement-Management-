import { Outlet, useNavigate } from "react-router-dom";
import Admin_Footer from "./Admin_Footer";
import Admin_Header from "./Admin_Header";
import Admin_Sidebar from "./Admin_Sidebar";
import AuthServices from "../../services/AuthServices";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./AdminTheme.css";

function Admin_Layout() {
  const userType = AuthServices.getUserType();
  const isLogin = AuthServices.getIsLogin();
  const nav = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
    <div className="admin-shell">
      <Admin_Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="admin-main">
        <Admin_Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="admin-content">
          <Outlet />
        </main>
        <Admin_Footer />
      </div>
    </div>
  );
}

export default Admin_Layout;
