import React, { useMemo, useState } from "react";
import {
  FaEye,
  FaTrash,
  FaSearch,
} from "react-icons/fa";

function ComplaintTable({
  complaints,
  onView,
  onDelete,
  onStatusChange,
}) {

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const formatDate = (date) => {

    if (!date) return "-";

    if (date.toDate) {
      return date.toDate().toLocaleDateString();
    }

    return new Date(date).toLocaleDateString();

  };

  const filteredComplaints = useMemo(() => {

    return complaints.filter((item) => {

      const matchesSearch =
        item.ComplaintId
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        item.OrganizationName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        item.Subject
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All"
          ? true
          : item.Status === statusFilter;

      return matchesSearch && matchesStatus;

    });

  }, [complaints, search, statusFilter]);

  return (

    <div className="card border-0 shadow-sm rounded-4">

      <div className="card-header bg-white border-0 py-3">

        <div className="d-flex justify-content-between align-items-center flex-wrap">

          <h4 className="fw-bold mb-3 mb-md-0">
            Complaints
          </h4>

          <div className="d-flex gap-2">

            <div className="input-group">

              <span className="input-group-text bg-white">
                <FaSearch />
              </span>

              <input
                type="text"
                className="form-control"
                placeholder="Search Complaint..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>

            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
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

          <thead className="table-light">

            <tr>

              <th>Complaint ID</th>

              <th>Organization</th>

              <th>Domain</th>

              <th>Subject</th>

              <th>Status</th>

              <th>Date</th>

              <th width="220">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredComplaints.length === 0 && (

              <tr>

                <td
                  colSpan="7"
                  className="text-center py-5"
                >

                  No complaints found.

                </td>

              </tr>

            )}

            {filteredComplaints.map((item) => (

              <tr key={item.id}>

                <td>

                  <strong>
                    {item.ComplaintId}
                  </strong>

                </td>

                <td>

                  <div className="d-flex align-items-center">

                    <img
                      src={`https://ui-avatars.com/api/?name=${item.OrganizationName}`}
                      alt=""
                      width="40"
                      className="rounded-circle me-2"
                    />

                    <div>

                      <div className="fw-semibold">
                        {item.OrganizationName}
                      </div>

                    </div>

                  </div>

                </td>

                <td>
                  {item.Domain}
                </td>

                <td>
                  {item.Subject}
                </td>

                <td>

                  <select
                    className="form-select form-select-sm"
                    value={item.Status}
                    onChange={(e) =>
                      onStatusChange(
                        item.id,
                        e.target.value
                      )
                    }
                  >

                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Closed</option>

                  </select>

                </td>

                <td>

                  {formatDate(item.CreatedAt)}

                </td>

                <td>
                                    <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => onView(item)}
                  >
                    <FaEye className="me-1" />
                    View
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(item.id)}
                  >
                    <FaTrash className="me-1" />
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="card-footer bg-white">

        <div className="d-flex justify-content-between align-items-center">

          <small className="text-muted">
            Total Complaints : {filteredComplaints.length}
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