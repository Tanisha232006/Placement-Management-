import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUsers,
  FaBuilding,
  FaBriefcase,
  FaClipboardList,
  FaCheckCircle,
  FaExclamationCircle,
  FaLayerGroup,
  FaSyncAlt,
  FaPlus,
} from "react-icons/fa";
import UserServices from "../../services/UserServices";
import AddJobService from "../../services/AddJobService";
import CategoryServices from "../../services/CategoryServices";
import ApplicationService from "../../services/ApplicationService";
import ResultService from "../../services/ResultService";
import ContactServices from "../../services/ContactServices";

function Admin_Home() {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    students: 0,
    companies: 0,
    categories: 0,
    jobs: 0,
    applications: 0,
    selected: 0,
    pendingComplaints: 0,
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentComplaints, setRecentComplaints] = useState([]);

  const fetchDashboardData = async () => {
    const contactService = new ContactServices();
    const [users, jobs, categories, applications, results, complaintsRes] = await Promise.all([
      UserServices.getAllUsers(),
      AddJobService.Show(),
      CategoryServices.All(),
      ApplicationService.getAllApplications(),
      ResultService.getAllResults(),
      contactService.GetAllComplaints(),
    ]);

    const complaints = complaintsRes?.data || [];
    return {
      metrics: {
        students: users.filter((u) => Number(u.UserType) === 3).length,
        companies: users.filter((u) => Number(u.UserType) === 2).length,
        categories: categories.length,
        jobs: jobs.length,
        applications: applications.length,
        selected: results.filter((r) => r.result === "Selected").length,
        pendingComplaints: complaints.filter((c) => c.Status === "Pending").length,
      },
      recentJobs: jobs.slice(0, 5),
      recentComplaints: complaints.slice(0, 5),
    };
  };

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const data = await fetchDashboardData();
      setMetrics(data.metrics);
      setRecentJobs(data.recentJobs);
      setRecentComplaints(data.recentComplaints);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchDashboardData()
      .then((data) => {
        if (!active) return;
        setMetrics(data.metrics);
        setRecentJobs(data.recentJobs);
        setRecentComplaints(data.recentComplaints);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const statCards = [
    { label: "Registered Students", value: metrics.students, icon: <FaUsers />, color: "#2563eb", bg: "#eff6ff", link: "/admin/users" },
    { label: "Registered Companies", value: metrics.companies, icon: <FaBuilding />, color: "#059669", bg: "#ecfdf5", link: "/admin/users" },
    { label: "Job Categories", value: metrics.categories, icon: <FaLayerGroup />, color: "#7c3aed", bg: "#f5f3ff", link: "/admin/managecategory" },
    { label: "Total Jobs Posted", value: metrics.jobs, icon: <FaBriefcase />, color: "#ea580c", bg: "#fff7ed", link: "/admin/managejobs" },
    { label: "Total Applications", value: metrics.applications, icon: <FaClipboardList />, color: "#0891b2", bg: "#ecfeff", link: "/admin/managejobs" },
    { label: "Students Selected", value: metrics.selected, icon: <FaCheckCircle />, color: "#16a34a", bg: "#f0fdf4", link: "/admin/managejobs" },
    { label: "Pending Complaints", value: metrics.pendingComplaints, icon: <FaExclamationCircle />, color: "#dc2626", bg: "#fef2f2", link: "/admin/complaints" },
  ];

  return (
    <>
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">Placement Overview</h2>
          <p className="admin-page-subtitle">
            Monitor campus placements, job postings, registered students &amp; companies, and support complaints.
          </p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            className="btn btn-outline-secondary d-inline-flex align-items-center gap-2"
          >
            <FaSyncAlt />
            <span>Refresh</span>
          </button>
          <Link to="/admin/addjobs" className="btn btn-primary d-inline-flex align-items-center gap-2">
            <FaPlus />
            <span>Post New Job</span>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="card p-5 text-center">
          <div>
            <div className="spinner-border text-primary" role="status" />
            <p className="mt-3 mb-0 text-muted">Loading placement overview...</p>
          </div>
        </div>
      ) : (
        <>
          <div className="row mb-2">
            {statCards.map((card, idx) => (
              <div className="col-xl-3 col-lg-4 col-sm-6 mb-4" key={idx}>
                <Link to={card.link} className="text-decoration-none d-block h-100">
                  <div className="admin-kpi-card">
                    <div
                      className="admin-kpi-icon"
                      style={{ background: card.bg, color: card.color }}
                    >
                      {card.icon}
                    </div>
                    <div>
                      <div className="admin-kpi-value">{card.value}</div>
                      <div className="admin-kpi-label">{card.label}</div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="card mb-4">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0 fw-bold">Quick Actions</h5>
              <small className="text-muted">Shortcuts to common admin tasks</small>
            </div>
            <div className="card-body d-flex flex-wrap gap-2">
              <Link to="/admin/addcategory" className="btn btn-primary">+ Add Category</Link>
              <Link to="/admin/managecategory" className="btn btn-outline-primary">Manage Categories</Link>
              <Link to="/admin/addjobs" className="btn btn-success">+ Post Job</Link>
              <Link to="/admin/managejobs" className="btn btn-outline-success">Manage All Jobs</Link>
              <Link to="/admin/users" className="btn btn-info text-white">Manage Users</Link>
              <Link to="/admin/complaints" className="btn btn-warning">Review Complaints</Link>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-6 mb-4">
              <div className="card h-100">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h5 className="mb-0 fw-bold">Recent Job Postings</h5>
                  <Link to="/admin/managejobs" className="btn btn-sm btn-outline-primary">
                    View All
                  </Link>
                </div>
                <div className="card-body p-0">
                  {recentJobs.length === 0 ? (
                    <p className="text-muted mb-0 p-4">No jobs posted yet.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-hover mb-0">
                        <thead>
                          <tr>
                            <th>Job Title</th>
                            <th>Company</th>
                            <th className="text-right">Type</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentJobs.map((job) => (
                            <tr key={job.id}>
                              <td>
                                <strong>{job.title}</strong>
                                <div className="small text-muted">{job.location || "Remote"}</div>
                              </td>
                              <td>{job.companyName || "Recruiter"}</td>
                              <td className="text-right">
                                <span
                                  className={`badge ${
                                    job.status === false ? "badge-secondary" : "badge-success"
                                  }`}
                                >
                                  {job.type || "Open"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="col-lg-6 mb-4">
              <div className="card h-100">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <h5 className="mb-0 fw-bold">Recent Complaints</h5>
                  <Link to="/admin/complaints" className="btn btn-sm btn-outline-warning">
                    Manage
                  </Link>
                </div>
                <div className="card-body p-0">
                  {recentComplaints.length === 0 ? (
                    <p className="text-muted mb-0 p-4">No complaints submitted yet.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-hover mb-0">
                        <thead>
                          <tr>
                            <th>Ticket</th>
                            <th>Organization</th>
                            <th className="text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentComplaints.map((c) => (
                            <tr key={c.id}>
                              <td>
                                <strong>{c.ComplaintId}</strong>
                                <div className="small text-muted">{c.Subject}</div>
                              </td>
                              <td>{c.OrganizationName}</td>
                              <td className="text-right">
                                <span
                                  className={`badge ${
                                    c.Status === "Resolved" ? "badge-success" : "badge-warning"
                                  }`}
                                >
                                  {c.Status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
export default Admin_Home;
