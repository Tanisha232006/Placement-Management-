import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import UserServices from "../../services/UserServices";
import { toast } from "react-toastify";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState("all");
  const [search, setSearch] = useState("");

  const loadUsers = async () => {
    setLoading(true);
    const data = await UserServices.getAllUsers();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleToggle = async (user) => {
    const nextStatus = user.Status === false ? true : false;
    const res = await UserServices.toggleUserStatus(user.id, nextStatus);
    if (res === 1) {
      toast.success(`User ${nextStatus ? "Activated" : "Blocked"}`);
      loadUsers();
    } else {
      toast.error("Failed to update user status");
    }
  };

  const getRoleLabel = (type) => {
    if (Number(type) === 1) return "Admin";
    if (Number(type) === 2) return "Company";
    return "Student";
  };

  const filtered = users.filter((u) => {
    const matchesRole =
      roleFilter === "all" ? true : String(u.UserType) === roleFilter;
    const name = (u.FullName || u.CompanyName || "").toLowerCase();
    const matchesSearch =
      name.includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Manage Users</h1>
              <div className="custom-breadcrumbs">
                <Link to="/admin">Dashboard</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Manage Users</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
            <h3 className="mb-2">Registered Users ({filtered.length})</h3>
            <div className="d-flex gap-2">
              <input
                type="text"
                className="form-control mr-2"
                placeholder="Search name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="form-control"
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="3">Students</option>
                <option value="2">Companies</option>
                <option value="1">Admins</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Name / Company</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Details</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-4">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((u, idx) => (
                      <tr key={u.id}>
                        <td>{idx + 1}</td>
                        <td><strong>{u.CompanyName || u.FullName || "N/A"}</strong></td>
                        <td>{u.email}</td>
                        <td>
                          <span
                            className={`badge ${
                              Number(u.UserType) === 1
                                ? "badge-dark"
                                : Number(u.UserType) === 2
                                ? "badge-info"
                                : "badge-primary"
                            }`}
                          >
                            {getRoleLabel(u.UserType)}
                          </span>
                        </td>
                        <td>
                          {Number(u.UserType) === 2
                            ? `${u.OwnerName || ""} ${u.Address ? `(${u.Address})` : ""}`
                            : "Student Account"}
                        </td>
                        <td>
                          <span className={`badge ${u.Status === false ? "badge-danger" : "badge-success"}`}>
                            {u.Status === false ? "Blocked" : "Active"}
                          </span>
                        </td>
                        <td>
                          {Number(u.UserType) !== 1 && (
                            <button
                              className={`btn btn-sm ${u.Status === false ? "btn-success" : "btn-danger"}`}
                              onClick={() => handleToggle(u)}
                            >
                              {u.Status === false ? "Unblock" : "Block"}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ManageUsers;
