import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AddJobService from "../../../services/AddJobService";
import CategoryServices from "../../../services/CategoryServices";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function ManageJobs() {
  const [load, setLoad] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState({});
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    setLoad(true);
    const [jobList, catList] = await Promise.all([
      AddJobService.Show(),
      CategoryServices.All(),
    ]);
    const catMap = {};
    (catList || []).forEach((c) => {
      catMap[c.id] = c.CategoryName;
    });
    setCategories(catMap);
    setJobs(jobList || []);
    setLoad(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleJobStatus = async (job) => {
    const nextStatus = job.status === false ? true : false;
    const res = await AddJobService.updateJob(job.id, { status: nextStatus });
    if (res === 1) {
      toast.success(`Job ${nextStatus ? "Activated" : "Closed"}`);
      fetchData();
    } else {
      toast.error("Failed to update job status");
    }
  };

  const deleteJob = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Job?",
      text: "This job listing will be permanently removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, Delete",
    });
    if (!confirm.isConfirmed) return;

    const res = await AddJobService.deleteJob(id);
    if (res === 1) {
      toast.success("Job Deleted Successfully");
      fetchData();
    } else {
      toast.error("Failed to Delete Job");
    }
  };

  const filtered = jobs.filter(
    (j) =>
      j.title?.toLowerCase().includes(search.toLowerCase()) ||
      j.companyName?.toLowerCase().includes(search.toLowerCase()) ||
      j.location?.toLowerCase().includes(search.toLowerCase())
  );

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
              <h1 className="text-white font-weight-bold">Manage Jobs</h1>
              <div className="custom-breadcrumbs">
                <Link to="/admin">Dashboard</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Manage Jobs</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section" id="next-section">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
            <h3 className="mb-2">All Posted Jobs ({filtered.length})</h3>
            <div className="d-flex gap-2">
              <input
                type="text"
                className="form-control mr-2"
                placeholder="Search title, company, location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ minWidth: 250 }}
              />
              <Link to="/admin/addjobs" className="btn btn-primary text-nowrap">
                + Add Job
              </Link>
            </div>
          </div>

          {load ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Job Title</th>
                    <th>Company</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Location</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="text-center py-4">
                        No jobs found.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((el, i) => (
                      <tr key={el.id}>
                        <th>{i + 1}</th>
                        <td><strong>{el.title}</strong></td>
                        <td>{el.companyName || "Admin / Recruiter"}</td>
                        <td>{categories[el.category] || el.category || "-"}</td>
                        <td>{el.type || "-"}</td>
                        <td>{el.location || "-"}</td>
                        <td>{el.deadline || "-"}</td>
                        <td>
                          <button
                            className={`btn btn-sm ${el.status === false ? "btn-secondary" : "btn-success"}`}
                            onClick={() => toggleJobStatus(el)}
                          >
                            {el.status === false ? "Closed" : "Active"}
                          </button>
                        </td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteJob(el.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ManageJobs;
