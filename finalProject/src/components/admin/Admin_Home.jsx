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

  const loadDashboard = async () => {
    setLoading(true);
    try {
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

      setMetrics({
        students: users.filter((u) => Number(u.UserType) === 3).length,
        companies: users.filter((u) => Number(u.UserType) === 2).length,
        categories: categories.length,
        jobs: jobs.length,
        applications: applications.length,
        selected: results.filter((r) => r.result === "Selected").length,
        pendingComplaints: complaints.filter((c) => c.Status === "Pending").length,
      });

      setRecentJobs(jobs.slice(0, 5));
      setRecentComplaints(complaints.slice(0, 5));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = [
    { label: "Registered Students", value: metrics.students, icon: <FaUsers />, color: "#0d6efd", bg: "#e8f0ff", link: "/admin/users" },
    { label: "Registered Companies", value: metrics.companies, icon: <FaBuilding />, color: "#198754", bg: "#e8f8ee", link: "/admin/users" },
    { label: "Job Categories", value: metrics.categories, icon: <FaLayerGroup />, color: "#6f42c1", bg: "#f3ecff", link: "/admin/managecategory" },
    { label: "Total Jobs Posted", value: metrics.jobs, icon: <FaBriefcase />, color: "#fd7e14", bg: "#fff2e6", link: "/admin/managejobs" },
    { label: "Total Applications", value: metrics.applications, icon: <FaClipboardList />, color: "#20c997", bg: "#e6faf4", link: "/admin/managejobs" },
    { label: "Students Selected", value: metrics.selected, icon: <FaCheckCircle />, color: "#28a745", bg: "#e9f9ef", link: "/admin/managejobs" },
    { label: "Pending Complaints", value: metrics.pendingComplaints, icon: <FaExclamationCircle />, color: "#dc3545", bg: "#fdecec", link: "/admin/complaints" },
  ];

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <h1 className="text-white font-weight-bold">Admin Dashboard</h1>
              <p className="text-white-50 mb-0">
                Monitor campus placements, job postings, registered students &amp; companies, and support complaints.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section bg-light py-5">
        <div className="container">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status" />
              <p className="mt-3 text-muted">Loading placement overview...</p>
            </div>
          ) : (
            <>
              <div className="row g-4 mb-5">
                {statCards.map((card, idx) => (
                  <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={idx}>
                    <Link to={card.link} className="text-decoration-none">
                      <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "14px" }}>
                        <div className="card-body d-flex align-items-center">
                          <div
                            className="mr-3 d-flex justify-content-center align-items-center"
                            style={{
                              width: 58,
                              height: 58,
                              borderRadius: 14,
                              background: card.bg,
                              color: card.color,
                              fontSize: 24,
                              flexShrink: 0,
                            }}
                          >
                            {card.icon}
                          </div>
                          <div>
                            <h3 className="fw-bold mb-0 text-dark">{card.value}</h3>
                            <small className="text-muted">{card.label}</small>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              <div className="row mb-4">
                <div className="col-12">
                  <div className="card border-0 shadow-sm p-4" style={{ borderRadius: "14px" }}>
                    <h4 className="mb-3">Quick Actions</h4>
                    <div className="d-flex flex-wrap gap-2">
                      <Link to="/admin/addcategory" className="btn btn-primary mr-2 mb-2">+ Add Category</Link>
                      <Link to="/admin/managecategory" className="btn btn-outline-primary mr-2 mb-2">Manage Categories</Link>
                      <Link to="/admin/addjobs" className="btn btn-success mr-2 mb-2">+ Post Job</Link>
                      <Link to="/admin/managejobs" className="btn btn-outline-success mr-2 mb-2">Manage All Jobs</Link>
                      <Link to="/admin/users" className="btn btn-info mr-2 mb-2 text-white">Manage Users</Link>
                      <Link to="/admin/complaints" className="btn btn-warning mb-2">Review Complaints</Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-lg-6 mb-4">
                  <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "14px" }}>
                    <div className="card-header bg-white d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">Recent Job Postings</h5>
                      <Link to="/admin/managejobs" className="btn btn-sm btn-outline-primary">View All</Link>
                    </div>
                    <div className="card-body">
                      {recentJobs.length === 0 ? (
                        <p className="text-muted mb-0">No jobs posted yet.</p>
                      ) : (
                        <ul className="list-group list-group-flush">
                          {recentJobs.map((job) => (
                            <li key={job.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                              <div>
                                <strong>{job.title}</strong>
                                <div className="small text-muted">
                                  {job.companyName || "Recruiter"} • {job.location || "Remote"}
                                </div>
                              </div>
                              <span className={`badge ${job.status === false ? "badge-secondary" : "badge-success"}`}>
                                {job.type || "Open"}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>

                <div className="col-lg-6 mb-4">
                  <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "14px" }}>
                    <div className="card-header bg-white d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">Recent Complaints</h5>
                      <Link to="/admin/complaints" className="btn btn-sm btn-outline-warning">Manage</Link>
                    </div>
                    <div className="card-body">
                      {recentComplaints.length === 0 ? (
                        <p className="text-muted mb-0">No complaints submitted yet.</p>
                      ) : (
                        <ul className="list-group list-group-flush">
                          {recentComplaints.map((c) => (
                            <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                              <div>
                                <strong>{c.ComplaintId} - {c.Subject}</strong>
                                <div className="small text-muted">{c.OrganizationName}</div>
                              </div>
                              <span className={`badge ${c.Status === "Resolved" ? "badge-success" : "badge-warning"}`}>
                                {c.Status}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
export default Admin_Home;
