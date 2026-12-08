function Admin_Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="admin-footer">
      <div>
        <strong>CampusConnect Admin Console</strong> &middot; Placement Management System &copy; {year}
      </div>
      <div className="d-flex align-items-center gap-2">
        <span className="admin-status-dot" />
        <span>All systems operational</span>
      </div>
    </footer>
  );
}

export default Admin_Footer;
