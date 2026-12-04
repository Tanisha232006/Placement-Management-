import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SavedJobService from "../../services/SavedJobService";
import ApplicationService from "../../services/ApplicationService";
import { toast } from "react-toastify";

function SavedJobs() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  const loadSaved = async () => {
    setLoading(true);
    const data = await SavedJobService.getSavedJobs();
    setSaved(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleRemove = async (id) => {
    const res = await SavedJobService.removeSavedJob(id);
    if (res === 1) {
      toast.success("Removed from Saved Jobs");
      loadSaved();
    } else {
      toast.error("Failed to remove");
    }
  };

  const handleApply = async (item) => {
    const res = await ApplicationService.ApplyJob({
      id: item.jobId,
      title: item.title,
      companyId: item.companyId || "",
      companyName: item.companyName || "",
    });
    if (res === 1) toast.success("Application Submitted!");
    else if (res === 2) {
      toast.warning("Please upload your resume first");
      nav("/uploadresume");
    } else if (res === 3) {
      toast.info("Already applied for this job");
    } else {
      toast.error("Please login to apply");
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
              <h1 className="text-white font-weight-bold">Saved Jobs</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Saved Jobs</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="container">
          <h3 className="mb-4">Bookmarked Opportunities ({saved.length})</h3>
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : saved.length === 0 ? (
            <div className="alert alert-info text-center py-4">
              <h5>No Saved Jobs Yet</h5>
              <p className="mb-3">Bookmark jobs while browsing so you can apply later.</p>
              <Link to="/view-jobs" className="btn btn-primary">
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="row">
              {saved.map((item) => (
                <div className="col-lg-4 col-md-6 mb-4" key={item.id}>
                  <div className="card shadow-sm border-0 h-100">
                    <div className="card-body d-flex flex-column">
                      <span className="badge badge-success align-self-start mb-2">
                        {item.type || "Job"}
                      </span>
                      <h5 className="font-weight-bold">{item.title}</h5>
                      <p className="text-muted small mb-1">{item.companyName || "Recruiter"}</p>
                      <p className="text-muted small mb-3">
                        Location: {item.location || "Remote"}
                      </p>
                      <div className="mt-auto d-flex justify-content-between">
                        <Link to={`/job/${item.jobId}`} className="btn btn-outline-primary btn-sm">
                          View
                        </Link>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleApply(item)}
                        >
                          Apply
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleRemove(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default SavedJobs;
