import React from 'react'
import {
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

const stats = [
  {
    title: "Total Complaints",
    count: 132,
    subtitle: "All time complaints",
    icon: <FaClipboardList />,
    color: "#96c11f",
    bg: "#eef9db",
  },
  {
    title: "Pending",
    count: 28,
    subtitle: "Awaiting response",
    icon: <FaClock />,
    color: "#f4a100",
    bg: "#fff5dd",
  },
  {
    title: "Resolved",
    count: 89,
    subtitle: "Successfully resolved",
    icon: <FaCheckCircle />,
    color: "#28a745",
    bg: "#e8f8ee",
  },
  {
    title: "Closed",
    count: 15,
    subtitle: "Closed complaints",
    icon: <FaTimesCircle />,
    color: "#dc3545",
    bg: "#fdecec",
  },
];

function StatCount() {
  return (
  <>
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

                <h1
                  className="fw-bold mb-1"
                  style={{ fontSize: "2rem" }}
                >
                  {item.count}
                </h1>

                <small className="text-secondary">
                  {item.subtitle}
                </small>
              </div>

            </div>
          </div>
        </div>
      ))}
    </div>

  
  </>
  )
}

export default StatCount
