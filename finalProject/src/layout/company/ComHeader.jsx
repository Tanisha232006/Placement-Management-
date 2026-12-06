import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaBuilding,
  FaBriefcase,
  FaUsers,
  FaAward,
  FaLayerGroup,
  FaTachometerAlt,
  FaHeadset,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";
import Swal from "sweetalert2";
import AuthServices from "../../services/AuthServices";

function ComHeader() {
  const isLogin = AuthServices.getIsLogin();
  const companyName = AuthServices.getCompanyName() || AuthServices.getName() || "Recruiter";
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path, exact = false) => {
    if (exact) return pathname === path;
    return pathname === path || pathname.startsWith(path + "/");
  };

  const logout = () => {
    setMobileOpen(false);
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout from Recruiter Portal?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#0d9488",
      cancelButtonColor: "#dc2626",
      confirmButtonText: "Yes, Logout!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await AuthServices.clear();
        nav("/login");
        Swal.fire({
          title: "Logged Out!",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <header className="company-topbar">
      <div className="container-fluid px-4">
        <div className="company-topbar-inner">
          <Link to="/company" className="company-brand" onClick={() => setMobileOpen(false)}>
            <div className="company-brand-badge">
              <FaBuilding />
            </div>
            <div>
              <div className="company-brand-title">JobBoard</div>
              <span className="company-brand-sub">Recruiter Portal</span>
            </div>
          </Link>

          <nav aria-label="Company navigation">
            <ul className="company-nav-links">
              <li className="company-nav-item">
                <Link
                  to="/company"
                  className={`company-nav-link ${isActive("/company", true) ? "is-active" : ""}`}
                >
                  <FaTachometerAlt />
                  <span>Dashboard</span>
                </Link>
              </li>

              <li className="company-nav-item">
                <Link
                  to="/company/view-category"
                  className={`company-nav-link ${isActive("/company/view-category") ? "is-active" : ""}`}
                >
                  <FaLayerGroup />
                  <span>Categories</span>
                </Link>
              </li>

              <li className="company-nav-item">
                <Link
                  to="/company/managejobs"
                  className={`company-nav-link ${
                    isActive("/company/managejobs") || isActive("/company/addjobs")
                      ? "is-active"
                      : ""
                  }`}
                >
                  <FaBriefcase />
                  <span>Jobs</span>
                  <FaChevronDown style={{ fontSize: 10, opacity: 0.8 }} />
                </Link>
                <ul className="company-dropdown-menu">
                  <li>
                    <Link to="/company/addjobs">Post New Job</Link>
                  </li>
                  <li>
                    <Link to="/company/managejobs">Manage My Jobs</Link>
                  </li>
                </ul>
              </li>

              <li className="company-nav-item">
                <Link
                  to="/company/viewapplication"
                  className={`company-nav-link ${isActive("/company/viewapplication") ? "is-active" : ""}`}
                >
                  <FaUsers />
                  <span>Applications</span>
                </Link>
              </li>

              <li className="company-nav-item">
                <Link
                  to="/company/addresult"
                  className={`company-nav-link ${
                    isActive("/company/addresult") || isActive("/company/manageresults")
                      ? "is-active"
                      : ""
                  }`}
                >
                  <FaAward />
                  <span>Results</span>
                  <FaChevronDown style={{ fontSize: 10, opacity: 0.8 }} />
                </Link>
                <ul className="company-dropdown-menu">
                  <li>
                    <Link to="/company/addresult">Publish Result</Link>
                  </li>
                  <li>
                    <Link to="/company/manageresults">Manage Results</Link>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>

          <div className="company-topbar-actions">
            <span className="company-chip" title={companyName}>
              <FaBuilding style={{ fontSize: 11 }} />
              {companyName}
            </span>

            <Link to="/company/contactadmin" className="company-btn-contact">
              <FaHeadset />
              <span>Contact Admin</span>
            </Link>

            {isLogin ? (
              <button type="button" onClick={logout} className="company-btn-logout">
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            ) : (
              <Link to="/login" className="company-btn-contact">
                Login
              </Link>
            )}
          </div>

          <button
            type="button"
            className="company-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle company navigation"
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <div className={`company-mobile-drawer ${mobileOpen ? "is-open" : ""}`}>
        <Link
          to="/company"
          onClick={() => setMobileOpen(false)}
          className={isActive("/company", true) ? "is-active" : ""}
        >
          <FaTachometerAlt /> Dashboard
        </Link>
        <Link
          to="/company/view-category"
          onClick={() => setMobileOpen(false)}
          className={isActive("/company/view-category") ? "is-active" : ""}
        >
          <FaLayerGroup /> Categories
        </Link>
        <Link
          to="/company/addjobs"
          onClick={() => setMobileOpen(false)}
          className={isActive("/company/addjobs") ? "is-active" : ""}
        >
          <FaBriefcase /> Post New Job
        </Link>
        <Link
          to="/company/managejobs"
          onClick={() => setMobileOpen(false)}
          className={isActive("/company/managejobs") ? "is-active" : ""}
        >
          <FaBriefcase /> Manage Jobs
        </Link>
        <Link
          to="/company/viewapplication"
          onClick={() => setMobileOpen(false)}
          className={isActive("/company/viewapplication") ? "is-active" : ""}
        >
          <FaUsers /> Applications
        </Link>
        <Link
          to="/company/addresult"
          onClick={() => setMobileOpen(false)}
          className={isActive("/company/addresult") ? "is-active" : ""}
        >
          <FaAward /> Publish Result
        </Link>
        <Link
          to="/company/manageresults"
          onClick={() => setMobileOpen(false)}
          className={isActive("/company/manageresults") ? "is-active" : ""}
        >
          <FaAward /> Manage Results
        </Link>
        <Link
          to="/company/contactadmin"
          onClick={() => setMobileOpen(false)}
          className={isActive("/company/contactadmin") ? "is-active" : ""}
        >
          <FaHeadset /> Contact Admin
        </Link>
        {isLogin && (
          <button type="button" onClick={logout} style={{ color: "#fca5a5" }}>
            <FaSignOutAlt /> Logout
          </button>
        )}
      </div>
    </header>
  );
}

export default ComHeader;
