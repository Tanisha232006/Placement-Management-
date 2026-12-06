import { useMemo, useState } from "react";
import { FaEye, FaTrash, FaSearch } from "react-icons/fa";

function ComplaintTable({
  complaints,
  selectedId,
  onView,
  onDelete,
  onStatusChange,
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const formatDate = (date) => {
    if (!date) return "-";
    if (date.toDate) return date.toDate().toLocaleDateString();
    return new Date(date).toLocaleDateString();
  };

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const matchesSearch =
        item.ComplaintId?.toLowerCase().includes(search.toLowerCase()) ||
        item.OrganizationName?.toLowerCase().includes(search.toLowerCase()) ||
        item.Subject?.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ? true : item.Status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [complaints, search, statusFilter]);

  return (
    <div className="card">
      <div className="card-header">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <h5 className="fw-bold mb-0">Complaints</h5>

          <div className="d-flex flex-wrap gap-2">
            <div className="input-group" style={{ width: 230 }}>
              <div className="input-group-prepend">
                <span className="input-group-text bg-white">
                  <FaSearch className="text-muted" />
                </span>
              </div>
              <input
                type="text"
                className="form-control"
                placeholder="Search Complaint..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="form-control"
              style={{ width: 145 }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>
              <option>Closed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table align-middle table-hover mb-0">
          <thead>
            <tr>
              <th>Complaint ID</th>
              <th>Organization</th>
              <th>Domain</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Date</th>
              <th style={{ minWidth: 165 }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredComplaints.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-5 text-muted">
                  No complaints found.
                </td>
              </tr>
            )}

            {filteredComplaints.map((item) => (
              <tr
                key={item.id}
                style={
                  selectedId === item.id
                    ? { backgroundColor: "#eff6ff" }
                    : undefined
                }
              >
                <td>
                  <strong>{item.ComplaintId}</strong>
                </td>

                <td>
                  <div className="d-flex align-items-center">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                        item.OrganizationName || "Org"
                      )}`}
                      alt=""
                      className="complaint-avatar me-2"
                    />
                    <div className="fw-semibold">{item.OrganizationName}</div>
                  </div>
                </td>

                <td>{item.Domain}</td>
                <td>{item.Subject}</td>

                <td>
                  <select
                    className="form-control form-select-sm"
                    style={{ minWidth: 120 }}
                    value={item.Status}
                    onChange={(e) => onStatusChange(item.id, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                  </select>
                </td>

                <td>{formatDate(item.CreatedAt)}</td>

                <td>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-primary d-inline-flex align-items-center gap-1"
                      onClick={() => onView(item)}
                    >
                      <FaEye />
                      <span>View</span>
                    </button>

                    <button
                      className="btn btn-sm btn-danger d-inline-flex align-items-center gap-1"
                      onClick={() => onDelete(item.id)}
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card-footer">
        <div className="d-flex justify-content-between align-items-center">
          <small className="text-muted">
            Total Complaints: {filteredComplaints.length}
          </small>
          <small className="text-muted">
            Showing {filteredComplaints.length} of {complaints.length}
          </small>
        </div>
      </div>
    </div>
  );
}

export default ComplaintTable;
