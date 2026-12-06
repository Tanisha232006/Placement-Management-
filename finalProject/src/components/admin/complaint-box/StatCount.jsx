import {
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

function StatCount({ complaints = [] }) {
  const total = complaints.length;
  const pending = complaints.filter((item) => item.Status === "Pending").length;
  const resolved = complaints.filter((item) => item.Status === "Resolved").length;
  const closed = complaints.filter((item) => item.Status === "Closed").length;

  const stats = [
    {
      title: "Total Complaints",
      count: total,
      subtitle: "All Complaints",
      icon: <FaClipboardList />,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Pending",
      count: pending,
      subtitle: "Awaiting Response",
      icon: <FaClock />,
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      title: "Resolved",
      count: resolved,
      subtitle: "Successfully Resolved",
      icon: <FaCheckCircle />,
      color: "#16a34a",
      bg: "#f0fdf4",
    },
    {
      title: "Closed",
      count: closed,
      subtitle: "Closed Complaints",
      icon: <FaTimesCircle />,
      color: "#dc2626",
      bg: "#fef2f2",
    },
  ];

  return (
    <div className="row mb-2">
      {stats.map((item, index) => (
        <div className="col-xl-3 col-sm-6 mb-4" key={index}>
          <div className="admin-kpi-card">
            <div
              className="admin-kpi-icon"
              style={{ background: item.bg, color: item.color }}
            >
              {item.icon}
            </div>
            <div>
              <div className="admin-kpi-value">{item.count}</div>
              <div className="admin-kpi-label">{item.title}</div>
              <small className="text-muted">{item.subtitle}</small>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatCount;
