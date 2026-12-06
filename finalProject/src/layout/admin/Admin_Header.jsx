import { Link, useLocation } from "react-router-dom";
import { FaBars, FaPlus, FaExternalLinkAlt, FaChevronRight } from "react-icons/fa";

const ROUTE_META = [
  { match: /^\/admin\/?$/, title: "Dashboard", crumb: "Overview" },
  { match: /^\/admin\/addcategory/, title: "Add Category", crumb: "Categories / Add" },
  { match: /^\/admin\/managecategory/, title: "Manage Categories", crumb: "Categories" },
  { match: /^\/admin\/updatecategory/, title: "Update Category", crumb: "Categories / Update" },
  { match: /^\/admin\/managejobs/, title: "Manage Jobs", crumb: "Jobs" },
  { match: /^\/admin\/addjobs/, title: "Post a Job", crumb: "Jobs / Post" },
  { match: /^\/admin\/users/, title: "Manage Users", crumb: "Users" },
  { match: /^\/admin\/complaints/, title: "Complaints & Support", crumb: "Complaints" },
];

function Admin_Header({ onMenuClick }) {
  const { pathname } = useLocation();
  const meta =
    ROUTE_META.find((r) => r.match.test(pathname)) || {
      title: "Admin Panel",
      crumb: "Workspace",
    };

  return (
    <header className="admin-topbar">
      <div className="admin-topbar-left">
        <button
          type="button"
          className="admin-menu-toggle"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <FaBars />
        </button>
        <div className="admin-breadcrumb-wrap">
          <h1 className="admin-topbar-title">{meta.title}</h1>
          <div className="admin-topbar-crumb">
            <Link to="/admin">Admin</Link>
            <FaChevronRight style={{ fontSize: 9 }} />
            <span>{meta.crumb}</span>
          </div>
        </div>
      </div>

      <div className="admin-topbar-right">
        <span className="admin-status-pill d-none d-md-inline-flex">
          <span className="admin-status-dot" />
          Admin Active
        </span>

        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="admin-topbar-btn admin-topbar-btn-ghost d-none d-sm-inline-flex"
          title="Open public portal"
        >
          <FaExternalLinkAlt style={{ fontSize: 11 }} />
          <span>Public Site</span>
        </Link>

        <Link
          to="/admin/addjobs"
          className="admin-topbar-btn admin-topbar-btn-primary"
        >
          <FaPlus style={{ fontSize: 11 }} />
          <span>Post Job</span>
        </Link>
      </div>
    </header>
  );
}

export default Admin_Header;
