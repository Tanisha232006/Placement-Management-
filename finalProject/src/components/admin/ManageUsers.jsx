import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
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
    let active = true;
    UserServices.getAllUsers().then((data) => {
      if (!active) return;
      setUsers(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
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
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">User Directory</h2>
          <p className="admin-page-subtitle">
            Manage registered students, recruiting companies, and account access status.
          </p>
        </div>
        <span className="badge badge-primary px-3 py-2">
          Showing {filtered.length} of {users.length} Users
        </span>
      </div>

      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center flex-wrap gap-2">
          <h5 className="mb-0 fw-bold">Registered Accounts</h5>
          <div className="d-flex flex-wrap gap-2" style={{ maxWidth: "100%" }}>
            <div className="input-group" style={{ width: "260px", maxWidth: "100%", flex: "1 1 200px" }}>
              <div className="input-group-prepend">
                <span className="input-group-text bg-white">
                  <FaSearch className="text-muted" />
                </span>
              </div>
              <input
                type="text"
                className="form-control"
                placeholder="Search name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="form-control"
              style={{ width: "160px", maxWidth: "100%", flex: "0 1 160px" }}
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
            <p className="mt-3 mb-0 text-muted">Loading users...</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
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
                    <td colSpan="7" className="text-center py-5 text-muted">
                      No users found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((u, idx) => (
                    <tr key={u.id}>
                      <td>{idx + 1}</td>
                      <td>
                        <strong>{u.CompanyName || u.FullName || "N/A"}</strong>
                      </td>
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
                        <span
                          className={`badge ${
                            u.Status === false ? "badge-danger" : "badge-success"
                          }`}
                        >
                          {u.Status === false ? "Blocked" : "Active"}
                        </span>
                      </td>
                      <td>
                        {Number(u.UserType) !== 1 && (
                          <button
                            className={`btn btn-sm ${
                              u.Status === false ? "btn-success" : "btn-danger"
                            }`}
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
    </>
  );
}

export default ManageUsers;
