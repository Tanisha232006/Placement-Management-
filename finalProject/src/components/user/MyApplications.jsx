import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import MyApplicationsService from "../../services/MyApplicatonsService";

function MyApplications() {
  const [myApplications, setmyApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    setLoading(true);
    let data = await MyApplicationsService.getMyApplications();
    setmyApplications(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleWithdraw = async (app) => {
    const confirm = await Swal.fire({
      title: "Withdraw Application?",
      text: `Cancel your application for "${app.jobTitle}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, Withdraw",
    });
    if (!confirm.isConfirmed) return;

    const res = await MyApplicationsService.withdraw(app.id);
    if (res === 1) {
      toast.success("Application withdrawn");
      fetchApplications();
    } else {
      toast.error("Failed to withdraw application");
    }
  };

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">My Applications</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>My Applications</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container my-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4" style={{ gap: "10px" }}>
          <h2 className="mb-0">My Applications ({myApplications.length})</h2>
          <Link to="/view-jobs" className="btn btn-primary btn-sm">
            Browse More Jobs
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" />
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Interview Date</th>
                  <th>Time</th>
                  <th>Mode</th>
                  <th>Location / Link</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {myApplications.length > 0 ? (
                  myApplications.map((el, index) => (
                    <tr key={el.id}>
                      <td>{index + 1}</td>
                      <td>
                        <Link to={`/job/${el.jobId}`} className="font-weight-bold">
                          {el.jobTitle}
                        </Link>
                      </td>
                      <td>{el.companyName || "Recruiter"}</td>
                      <td>
                        <span
                          className={`badge ${
                            el.status === "Accepted"
                              ? "badge-success"
                              : el.status === "Rejected"
                              ? "badge-danger"
                              : "badge-warning"
                          }`}
                        >
                          {el.status}
                        </span>
                      </td>
                      <td>{el.interviewDate || "-"}</td>
                      <td>{el.interviewTime || "-"}</td>
                      <td>{el.interviewMode || "-"}</td>
                      <td>{el.interviewLocation || "-"}</td>
                      <td>
                        {el.status === "Pending" ? (
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleWithdraw(el)}
                          >
                            Withdraw
                          </button>
                        ) : (
                          <span className="text-muted small">Processed</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center py-4">
                      No Applications Found. <Link to="/view-jobs">Apply to jobs now!</Link>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default MyApplications;
