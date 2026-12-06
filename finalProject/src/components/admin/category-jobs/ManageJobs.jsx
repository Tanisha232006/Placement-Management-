import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaSearch } from "react-icons/fa";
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
    let active = true;
    Promise.all([AddJobService.Show(), CategoryServices.All()]).then(
      ([jobList, catList]) => {
        if (!active) return;
        const catMap = {};
        (catList || []).forEach((c) => {
          catMap[c.id] = c.CategoryName;
        });
        setCategories(catMap);
        setJobs(jobList || []);
        setLoad(false);
      }
    );
    return () => {
      active = false;
    };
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
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">Job Listings</h2>
          <p className="admin-page-subtitle">
            Review, activate, close, or remove job postings submitted across the placement portal.
          </p>
        </div>
        <Link to="/admin/addjobs" className="btn btn-primary d-inline-flex align-items-center gap-2">
          <FaPlus />
          <span>Add Job</span>
        </Link>
      </div>

      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center flex-wrap gap-2">
          <h5 className="mb-0 fw-bold">All Posted Jobs ({filtered.length})</h5>
          <div className="input-group" style={{ width: 290 }}>
            <div className="input-group-prepend">
              <span className="input-group-text bg-white">
                <FaSearch className="text-muted" />
              </span>
            </div>
            <input
              type="text"
              className="form-control"
              placeholder="Search title, company, location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {load ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" />
            <p className="mt-3 mb-0 text-muted">Loading job postings...</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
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
                    <td colSpan="9" className="text-center py-5 text-muted">
                      No jobs found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((el, i) => (
                    <tr key={el.id}>
                      <th>{i + 1}</th>
                      <td>
                        <strong>{el.title}</strong>
                      </td>
                      <td>{el.companyName || "Admin / Recruiter"}</td>
                      <td>{categories[el.category] || el.category || "-"}</td>
                      <td>{el.type || "-"}</td>
                      <td>{el.location || "-"}</td>
                      <td>{el.deadline || "-"}</td>
                      <td>
                        <button
                          className={`btn btn-sm ${
                            el.status === false ? "btn-secondary" : "btn-success"
                          }`}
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
    </>
  );
}

export default ManageJobs;
