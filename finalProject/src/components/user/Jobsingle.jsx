import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AddJobService from "../../services/AddJobService";
import ApplicationService from "../../services/ApplicationService";
import SavedJobService from "../../services/SavedJobService";
import AuthServices from "../../services/AuthServices";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function Jobsingle() {
  const { id } = useParams();
  const nav = useNavigate();
  const [job, setJob] = useState(null);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const isLogin = AuthServices.getIsLogin();

  useEffect(() => {
    const loadJob = async () => {
      setLoading(true);
      try {
        const allJobs = await AddJobService.Show();
        let target = null;
        if (id) {
          target = await AddJobService.getById(id);
        } else if (allJobs.length > 0) {
          target = allJobs[0];
        }
        setJob(target);

        if (target) {
          setRelatedJobs(
            allJobs
              .filter((j) => j.id !== target.id && j.status !== false && j.category === target.category)
              .slice(0, 4)
          );
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    loadJob();
  }, [id]);

  const applyJob = async () => {
    if (!job) return;
    if (!isLogin) {
      toast.warning("Please login first to apply");
      nav("/login");
      return;
    }

    const result = await Swal.fire({
      title: `Apply for ${job.title}?`,
      text: "Your uploaded resume will be submitted.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Apply Now!",
    });
    if (!result.isConfirmed) return;

    const response = await ApplicationService.ApplyJob(job);
    if (response == 1) toast.success("Application Submitted Successfully");
    else if (response == 2) {
      toast.warning("Please upload your resume first");
      nav("/uploadresume");
    } else if (response == 3) {
      toast.info("You have already applied for this job");
    } else {
      toast.error("Something went wrong");
    }
  };

  const saveJob = async () => {
    if (!job) return;
    if (!isLogin) {
      toast.warning("Please login to save jobs");
      nav("/login");
      return;
    }
    const res = await SavedJobService.saveJob(job);
    if (res === 1) toast.success("Job saved to your bookmarks!");
    else if (res === 2) toast.info("Already in your saved jobs");
    else toast.error("Failed to save job");
  };

  if (loading) {
    return (
      <div className="text-center py-5 my-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container py-5 text-center my-5">
        <h3>Job Not Found</h3>
        <Link to="/view-jobs" className="btn btn-primary mt-3">
          Back to Jobs
        </Link>
      </div>
    );
  }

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
              <h1 className="text-white font-weight-bold">{job.title}</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <Link to="/view-jobs">Jobs</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>{job.title}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-8 mb-4 mb-lg-0">
              <div className="d-flex flex-wrap align-items-center" style={{ gap: "14px" }}>
                <div className="border p-2 d-inline-block rounded flex-shrink-0">
                  <img
                    src={job.Image || "/images/job_logo_5.jpg"}
                    alt={job.title}
                    style={{ width: 70, height: 70, objectFit: "cover" }}
                  />
                </div>
                <div style={{ minWidth: 0, flex: "1 1 220px" }}>
                  <h2>{job.title}</h2>
                  <div className="d-flex flex-wrap align-items-center" style={{ gap: "10px" }}>
                    <span>
                      <span className="icon-briefcase mr-2" />
                      {job.companyName || "Recruiter"}
                    </span>
                    <span>
                      <span className="icon-room mr-2" />
                      {job.location || "Remote"}
                    </span>
                    <span>
                      <span className="icon-clock-o mr-2" />
                      <span className="text-primary">{job.type || "Full Time"}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mt-3 mt-lg-0">
              <div className="row">
                <div className="col-6">
                  <button
                    type="button"
                    onClick={saveJob}
                    className="btn btn-block btn-light btn-md"
                  >
                    <span className="icon-heart-o mr-2 text-danger" />
                    Save Job
                  </button>
                </div>
                <div className="col-6">
                  <button
                    type="button"
                    onClick={applyJob}
                    className="btn btn-block btn-primary btn-md"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-8">
              <div className="mb-5">
                <h3 className="h5 d-flex align-items-center mb-3 text-primary">
                  <span className="icon-align-left mr-3" />
                  Job Description
                </h3>
                <p style={{ whiteSpace: "pre-line" }}>
                  {job.description || "No detailed description provided."}
                </p>
              </div>

              <div className="mb-5">
                <h3 className="h5 d-flex align-items-center mb-3 text-primary">
                  <span className="icon-book mr-3" />
                  Requirements &amp; Eligibility
                </h3>
                <p>{job.requirement || "Refer to job description."}</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="bg-light p-3 border rounded mb-4">
                <h3 className="text-primary mt-3 h5 pl-3 mb-3">Job Summary</h3>
                <ul className="list-unstyled pl-3 mb-0">
                  <li className="mb-2">
                    <strong className="text-black">Company:</strong>{" "}
                    {job.companyName || "Recruiter"}
                  </li>
                  <li className="mb-2">
                    <strong className="text-black">Employment Status:</strong>{" "}
                    {job.type || "Full Time"}
                  </li>
                  <li className="mb-2">
                    <strong className="text-black">Experience:</strong>{" "}
                    {job.experience || "Fresher"}
                  </li>
                  <li className="mb-2">
                    <strong className="text-black">Job Location:</strong>{" "}
                    {job.location || "Remote"}
                  </li>
                  {job.salary && (
                    <li className="mb-2">
                      <strong className="text-black">Salary / Package:</strong> {job.salary}
                    </li>
                  )}
                  <li className="mb-2">
                    <strong className="text-black">Application Deadline:</strong>{" "}
                    {job.deadline || "Open"}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedJobs.length > 0 && (
        <section className="site-section bg-light" id="next">
          <div className="container">
            <div className="row mb-4 justify-content-center">
              <div className="col-md-7 text-center">
                <h2 className="section-title mb-2">Related Jobs</h2>
              </div>
            </div>
            <ul className="job-listings mb-5">
              {relatedJobs.map((rj) => (
                <li
                  key={rj.id}
                  className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center"
                >
                  <Link to={`/job/${rj.id}`} />
                  <div className="job-listing-logo">
                    <img
                      src={rj.Image || "/images/job_logo_1.jpg"}
                      alt={rj.title}
                      className="img-fluid"
                    />
                  </div>
                  <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
                    <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                      <h2>{rj.title}</h2>
                      <strong>{rj.companyName || "Recruiter"}</strong>
                    </div>
                    <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                      <span className="icon-room" /> {rj.location}
                    </div>
                    <div className="job-listing-meta">
                      <span className="badge badge-success">{rj.type}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
export default Jobsingle;
