import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaLayerGroup,
  FaPlusCircle,
  FaBriefcase,
  FaPlusSquare,
  FaUsers,
  FaExclamationTriangle,
  FaSignOutAlt,
  FaShieldAlt,
  FaTimes,
} from "react-icons/fa";
import Swal from "sweetalert2";
import AuthServices from "../../services/AuthServices";

const NAV_SECTIONS = [
  {
    label: "Overview",
    items: [
      { to: "/admin", label: "Dashboard", icon: <FaTachometerAlt />, exact: true },
    ],
  },
  {
    label: "Catalog & Jobs",
    items: [
      { to: "/admin/managecategory", label: "Manage Categories", icon: <FaLayerGroup /> },
      { to: "/admin/addcategory", label: "Add Category", icon: <FaPlusCircle /> },
      { to: "/admin/managejobs", label: "Manage Jobs", icon: <FaBriefcase /> },
      { to: "/admin/addjobs", label: "Post a Job", icon: <FaPlusSquare /> },
    ],
  },
  {
    label: "Administration",
    items: [
      { to: "/admin/users", label: "Manage Users", icon: <FaUsers /> },
      { to: "/admin/complaints", label: "Complaints", icon: <FaExclamationTriangle /> },
    ],
  },
];

function Admin_Sidebar({ open, onClose }) {
  const { pathname } = useLocation();
  const nav = useNavigate();

  const adminName = AuthServices.getName() || "Administrator";
  const adminEmail = AuthServices.getEmail() || "admin@placement.local";
  const avatarLetter = adminName.charAt(0).toUpperCase();

  const isActive = (item) => {
    if (item.exact) return pathname === item.to;
    if (item.to === "/admin/managecategory" && pathname.startsWith("/admin/updatecategory")) {
      return true;
    }
    return pathname === item.to || pathname.startsWith(item.to + "/");
  };

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout from Admin Panel?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#dc2626",
      confirmButtonText: "Yes, Logout",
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
    <>
      <div
        className={`admin-sidebar-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`admin-sidebar ${open ? "is-open" : ""}`}>
        <div className="admin-sidebar-brand">
          <Link to="/admin" className="admin-brand-link" onClick={onClose}>
            <div className="admin-brand-icon">
              <FaShieldAlt />
            </div>
            <div>
              <div className="admin-brand-title">CampusConnect</div>
              <span className="admin-brand-sub">Admin Console</span>
            </div>
          </Link>
          <button
            type="button"
            className="admin-sidebar-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <FaTimes />
          </button>
        </div>

        <nav className="admin-sidebar-nav" aria-label="Admin navigation">
          {NAV_SECTIONS.map((section) => (
            <div className="admin-nav-section" key={section.label}>
              <div className="admin-nav-label">{section.label}</div>
              <ul className="admin-nav-list">
                {section.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className={`admin-nav-link ${isActive(item) ? "is-active" : ""}`}
                    >
                      <span className="admin-nav-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-card">
            <div className="admin-user-avatar">{avatarLetter}</div>
            <div className="admin-user-meta">
              <div className="admin-user-name">{adminName}</div>
              <div className="admin-user-role" title={adminEmail}>
                {adminEmail}
              </div>
            </div>
          </div>

          <button type="button" onClick={handleLogout} className="admin-logout-btn">
            <FaSignOutAlt />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Admin_Sidebar;
