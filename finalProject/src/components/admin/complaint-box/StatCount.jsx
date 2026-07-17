import React from "react";
import {
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

function StatCount({ complaints = [] }) {

  const total = complaints.length;

  const pending = complaints.filter(
    (item) => item.Status === "Pending"
  ).length;

  const resolved = complaints.filter(
    (item) => item.Status === "Resolved"
  ).length;

  const closed = complaints.filter(
    (item) => item.Status === "Closed"
  ).length;

  const stats = [
    {
      title: "Total Complaints",
      count: total,
      subtitle: "All Complaints",
      icon: <FaClipboardList />,
      color: "#96c11f",
      bg: "#eef9db",
    },
    {
      title: "Pending",
      count: pending,
      subtitle: "Awaiting Response",
      icon: <FaClock />,
      color: "#f4a100",
      bg: "#fff5dd",
    },
    {
      title: "Resolved",
      count: resolved,
      subtitle: "Successfully Resolved",
      icon: <FaCheckCircle />,
      color: "#28a745",
      bg: "#e8f8ee",
    },
    {
      title: "Closed",
      count: closed,
      subtitle: "Closed Complaints",
      icon: <FaTimesCircle />,
      color: "#dc3545",
      bg: "#fdecec",
    },
  ];

  return (
    <div className="row g-4 mb-4">
      {stats.map((item, index) => (
        <div className="col-xl-3 col-lg-6 col-md-6" key={index}>
          <div
            className="card border-0 shadow-sm h-100"
            style={{
              borderRadius: "16px",
              transition: "0.3s",
            }}
          >
            <div className="card-body d-flex align-items-center">

              <div
                className="me-3 d-flex justify-content-center align-items-center"
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 18,
                  background: item.bg,
                  color: item.color,
                  fontSize: 30,
                }}
              >
                {item.icon}
              </div>

              <div>
                <h6
                  className="text-muted mb-1"
                  style={{ fontWeight: 500 }}
                >
                  {item.title}
                </h6>

                <h2 className="fw-bold mb-1">
                  {item.count}
                </h2>

                <small className="text-secondary">
                  {item.subtitle}
                </small>
              </div>

            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatCount;