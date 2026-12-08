import { Link } from "react-router-dom";

function ComFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="company-footer">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center flex-wrap" style={{ gap: 12 }}>
          <div>
            <strong style={{ color: "#f8fafc" }}>CampusConnect Recruiter Portal</strong> &middot; Campus Placement System &copy; {year}
          </div>
          <div className="d-flex align-items-center flex-wrap" style={{ gap: 18 }}>
            <Link to="/company">Dashboard</Link>
            <Link to="/company/managejobs">Manage Jobs</Link>
            <Link to="/company/viewapplication">Applications</Link>
            <Link to="/company/contactadmin">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default ComFooter;
