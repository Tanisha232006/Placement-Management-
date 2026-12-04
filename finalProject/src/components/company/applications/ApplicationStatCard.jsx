import React from "react";
import { FaUsers, FaClock, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

function ApplicationStatCard({ applications = [] }) {
  const stats = {
    total: applications.length,
    pending: applications.filter((item) => item.status === "Pending").length,
    accepted: applications.filter((item) => item.status === "Accepted").length,
    rejected: applications.filter((item) => item.status === "Rejected").length,
  };

  const cards = [
    {
      title: "Applications",
      count: stats.total,
      subtitle: "Total Applications",
      icon: <FaUsers />,
      color: "#0d6efd",
      bg: "#e8f0ff",
    },
    {
      title: "Pending",
      count: stats.pending,
      subtitle: "Waiting Review",
      icon: <FaClock />,
      color: "#f39c12",
      bg: "#fff7df",
    },
    {
      title: "Accepted",
      count: stats.accepted,
      subtitle: "Interview Scheduled",
      icon: <FaCheckCircle />,
      color: "#28a745",
      bg: "#e9f9ef",
    },
    {
      title: "Rejected",
      count: stats.rejected,
      subtitle: "Rejected",
      icon: <FaTimesCircle />,
      color: "#dc3545",
      bg: "#fdecec",
    },
  ];

  return (
    <div className="row g-4 mb-4">
      {cards.map((item, index) => (
        <div className="col-xl-3 col-lg-6 col-md-6 mb-3" key={index}>
          <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "16px" }}>
            <div className="card-body d-flex align-items-center">
              <div
                className="mr-3 d-flex justify-content-center align-items-center"
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  background: item.bg,
                  color: item.color,
                  fontSize: 26,
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <h6 className="text-muted mb-1">{item.title}</h6>
                <h2 className="fw-bold mb-0">{item.count}</h2>
                <small className="text-secondary">{item.subtitle}</small>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ApplicationStatCard;
