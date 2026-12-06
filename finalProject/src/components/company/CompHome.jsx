import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBriefcase,
  FaUsers,
  FaCalendarCheck,
  FaAward,
  FaPlusCircle,
} from "react-icons/fa";
import AuthServices from "../../services/AuthServices";
import AddJobService from "../../services/AddJobService";
import ApplicationService from "../../services/ApplicationService";
import ResultService from "../../services/ResultService";

function CompHome() {
  const [companyName] = useState(() => AuthServices.getCompanyName() || AuthServices.getName());
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    jobs: 0,
    applications: 0,
    interviews: 0,
    selected: 0,
  });
  const [recentApps, setRecentApps] = useState([]);

  const fetchCompanyMetrics = async () => {
    const [jobs, apps, results] = await Promise.all([
      AddJobService.getByCompany(),
      ApplicationService.getCompanyApplications(),
      ResultService.getCompanyResults(),
    ]);

    return {
      stats: {
        jobs: jobs.length,
        applications: apps.length,
        interviews: apps.filter((a) => a.status === "Accepted").length,
        selected: results.filter((r) => r.result === "Selected").length,
      },
      recentApps: apps.slice(0, 5),
    };
  };

  useEffect(() => {
    let active = true;
    fetchCompanyMetrics()
      .then((data) => {
        if (!active) return;
        setStats(data.stats);
        setRecentApps(data.recentApps);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { label: "Jobs Posted", value: stats.jobs, icon: <FaBriefcase />, color: "#0d9488", bg: "#f0fdfa", link: "/company/managejobs" },
    { label: "Total Applications", value: stats.applications, icon: <FaUsers />, color: "#0284c7", bg: "#e0f2fe", link: "/company/viewapplication" },
    { label: "Interviews Scheduled", value: stats.interviews, icon: <FaCalendarCheck />, color: "#059669", bg: "#ecfdf5", link: "/company/viewapplication" },
    { label: "Candidates Selected", value: stats.selected, icon: <FaAward />, color: "#7c3aed", bg: "#f5f3ff", link: "/company/manageresults" },
  ];

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/company-hero.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-9">
              <h2 className="text-white mb-2">
                Welcome,{" "}
                <span
                  style={{
                    background: "linear-gradient(to right, #2dd4bf, #38bdf8)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    fontWeight: "bold",
                  }}
                >
                  {companyName || "Recruiter"}
                </span>
              </h2>
              <h1 className="text-white font-weight-bold">Company Recruitment Portal</h1>
              <p className="text-white-50 mb-0">
                Post campus opportunities, review student resumes, schedule interviews, and publish final results.
              </p>
            </div>
            <div className="col-md-3 text-md-right mt-3 mt-md-0">
              <Link to="/company/addjobs" className="btn btn-primary btn-lg">
                <FaPlusCircle className="mr-2" /> Post New Job
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section bg-light py-5">
        <div className="container">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status" />
              <p className="mt-3 text-muted">Loading company metrics...</p>
            </div>
          ) : (
            <>
              <div className="row mb-4">
                {cards.map((c, idx) => (
                  <div className="col-lg-3 col-md-6 mb-4" key={idx}>
                    <Link to={c.link} className="text-decoration-none">
                      <div className="card border-0 shadow-sm h-100" style={{ borderRadius: "14px" }}>
                        <div className="card-body d-flex align-items-center">
                          <div
                            className="mr-3 d-flex justify-content-center align-items-center"
                            style={{
                              width: 58,
                              height: 58,
                              borderRadius: 14,
                              background: c.bg,
                              color: c.color,
                              fontSize: 24,
                              flexShrink: 0,
                            }}
                          >
                            {c.icon}
                          </div>
                          <div>
                            <h3 className="fw-bold mb-0 text-dark">{c.value}</h3>
                            <small className="text-muted">{c.label}</small>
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
                    <div className="d-flex flex-wrap">
                      <Link to="/company/addjobs" className="btn btn-primary mr-2 mb-2">+ Post a Job</Link>
                      <Link to="/company/managejobs" className="btn btn-outline-primary mr-2 mb-2">Manage My Jobs</Link>
                      <Link to="/company/viewapplication" className="btn btn-success mr-2 mb-2">Review Applications</Link>
                      <Link to="/company/addresult" className="btn btn-info text-white mr-2 mb-2">Publish Results</Link>
                      <Link to="/company/manageresults" className="btn btn-outline-info mr-2 mb-2">Manage Results</Link>
                      <Link to="/company/contactadmin" className="btn btn-warning mb-2">Contact Admin</Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card border-0 shadow-sm" style={{ borderRadius: "14px" }}>
                <div className="card-header bg-white d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Recent Candidate Applications</h5>
                  <Link to="/company/viewapplication" className="btn btn-sm btn-outline-success">
                    View All Applications
                  </Link>
                </div>
                <div className="card-body">
                  {recentApps.length === 0 ? (
                    <p className="text-muted mb-0">No applications received yet.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-hover mb-0">
                        <thead>
                          <tr>
                            <th>Candidate Email</th>
                            <th>Job Title</th>
                            <th>Status</th>
                            <th>Interview Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentApps.map((app) => (
                            <tr key={app.id}>
                              <td>{app.studentEmail}</td>
                              <td><strong>{app.jobTitle}</strong></td>
                              <td>
                                <span
                                  className={`badge ${
                                    app.status === "Accepted"
                                      ? "badge-success"
                                      : app.status === "Rejected"
                                      ? "badge-danger"
                                      : "badge-warning"
                                  }`}
                                >
                                  {app.status}
                                </span>
                              </td>
                              <td>{app.interviewDate || "-"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default CompHome;
