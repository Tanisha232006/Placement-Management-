import React, { useState } from "react";
import {
  FaSearch,
  FaDownload,
  FaEllipsisV,
} from "react-icons/fa";

export default function ComplaintTable({
  complaints,
  onSelect,
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");

  const filteredComplaints = complaints.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.user.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "" || item.status === status;

    const matchesCategory =
      category === "" || item.category === category;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesCategory
    );
  });

  const badgeColor = (status) => {
    switch (status) {
      case "Pending":
        return "warning";

      case "Resolved":
        return "success";

      case "Closed":
        return "secondary";

      case "In Progress":
        return "primary";

      default:
        return "dark";
    }
  };

  return (
    <div className="card shadow-sm border-0 rounded-4">

      <div className="card-body">

        {/* Header */}

        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

          <h4 className="fw-bold">
            All Complaints
          </h4>

          <div className="d-flex gap-2 flex-wrap">

            <select
              className="form-select"
              style={{ width: 170 }}
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
            >
              <option value="">
                All Status
              </option>

              <option>Pending</option>

              <option>Resolved</option>

              <option>Closed</option>

              <option>In Progress</option>
            </select>

            <select
              className="form-select"
              style={{ width: 170 }}
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option value="">
                All Categories
              </option>

              <option>Service</option>

              <option>Maintenance</option>

              <option>Road</option>

              <option>Cleanliness</option>
            </select>

            <div
              className="input-group"
              style={{ width: 260 }}
            >
              <span className="input-group-text bg-white">
                <FaSearch />
              </span>

              <input
                type="text"
                className="form-control"
                placeholder="Search complaint..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />
            </div>

            <button className="btn btn-success">
              <FaDownload className="me-2" />
              Export
            </button>

          </div>

        </div>

        {/* Table */}

        <div className="table-responsive">

          <table className="table align-middle">

            <thead className="table-danger">

              <tr>
                <th>#</th>
                <th>Complaint ID</th>
                <th>User</th>
                <th>Category</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Date</th>
                <th width="120">
                  Action
                </th>
              </tr>

            </thead>

            <tbody>

              {filteredComplaints.map(
                (item, index) => (
                  <tr key={item.id}>

                    <td>{index + 1}</td>

                    <td>{item.id}</td>

                    <td>

                      <div className="d-flex align-items-center">

                        <img
                          src={`https://ui-avatars.com/api/?name=${item.user}`}
                          alt=""
                          width="42"
                          className="rounded-circle me-3"
                        />

                        <div>

                          <h6 className="mb-0">
                            {item.user}
                          </h6>

                          <small className="text-muted">
                            {item.email}
                          </small>

                        </div>

                      </div>

                    </td>

                    <td>

                      <span className="badge bg-info-subtle text-primary">
                        {item.category}
                      </span>

                    </td>

                    <td>{item.subject}</td>

                    <td>

                      <span
                        className={`badge bg-${badgeColor(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>

                    </td>

                    <td>

                      {item.date}

                      <br />

                      <small className="text-muted">
                        {item.time}
                      </small>

                    </td>

                    <td>

                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() =>
                          onSelect(item)
                        }
                      >
                        View
                      </button>

                      <button className="btn btn-light btn-sm">
                        <FaEllipsisV />
                      </button>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}

        <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap">

          <p className="text-muted mb-0">
            Showing 1 to {filteredComplaints.length} of{" "}
            {complaints.length} entries
          </p>

          <nav>

            <ul className="pagination mb-0">

              <li className="page-item disabled">
                <button className="page-link">
                  &laquo;
                </button>
              </li>

              <li className="page-item active">
                <button className="page-link">
                  1
                </button>
              </li>

              <li className="page-item">
                <button className="page-link">
                  2
                </button>
              </li>

              <li className="page-item">
                <button className="page-link">
                  3
                </button>
              </li>

              <li className="page-item">
                <button className="page-link">
                  &raquo;
                </button>
              </li>

            </ul>

          </nav>

        </div>

      </div>

    </div>
  );
}