import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AddJobService from "../../services/AddJobService";
import CategoryServices from "../../services/CategoryServices";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function CompanyManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const [jobList, catList] = await Promise.all([
      AddJobService.getByCompany(),
      CategoryServices.All(),
    ]);
    const map = {};
    (catList || []).forEach((c) => {
      map[c.id] = c.CategoryName;
    });
    setCategories(map);
    setJobs(jobList || []);
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    Promise.all([AddJobService.getByCompany(), CategoryServices.All()]).then(
      ([jobList, catList]) => {
        if (!active) return;
        const map = {};
        (catList || []).forEach((c) => {
          map[c.id] = c.CategoryName;
        });
        setCategories(map);
        setJobs(jobList || []);
        setLoading(false);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  const toggleStatus = async (job) => {
    const nextStatus = job.status === false ? true : false;
    const res = await AddJobService.updateJob(job.id, { status: nextStatus });
    if (res === 1) {
      toast.success(`Job ${nextStatus ? "Re-opened" : "Closed"}`);
      fetchData();
    } else {
      toast.error("Failed to update status");
    }
  };

  const editJob = async (job) => {
    const { value: formValues } = await Swal.fire({
      title: "Edit Job Details",
      width: 600,
      showCancelButton: true,
      confirmButtonText: "Update Job",
      confirmButtonColor: "#198754",
      html: `
        <div class="text-left">
          <label class="font-weight-bold">Job Title</label>
          <input id="edit_title" class="form-control mb-2" value="${job.title || ""}" />
          <label class="font-weight-bold">Location</label>
          <input id="edit_location" class="form-control mb-2" value="${job.location || ""}" />
          <label class="font-weight-bold">Salary / Package</label>
          <input id="edit_salary" class="form-control mb-2" value="${job.salary || ""}" />
          <label class="font-weight-bold">Deadline</label>
          <input id="edit_deadline" type="date" class="form-control mb-2" value="${job.deadline || ""}" />
          <label class="font-weight-bold">Description</label>
          <textarea id="edit_desc" rows="4" class="form-control">${job.description || ""}</textarea>
        </div>
      `,
      preConfirm: () => ({
        title: document.getElementById("edit_title").value.trim(),
        location: document.getElementById("edit_location").value.trim(),
        salary: document.getElementById("edit_salary").value.trim(),
        deadline: document.getElementById("edit_deadline").value,
        description: document.getElementById("edit_desc").value.trim(),
      }),
    });

    if (!formValues || !formValues.title) return;

    const res = await AddJobService.updateJob(job.id, formValues);
    if (res === 1) {
      toast.success("Job Updated Successfully");
      fetchData();
    } else {
      toast.error("Failed to update job");
    }
  };

  const deleteJob = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Job?",
      text: "Students will no longer see this listing.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, Delete",
    });
    if (!confirm.isConfirmed) return;

    const res = await AddJobService.deleteJob(id);
    if (res === 1) {
      toast.success("Job Deleted");
      fetchData();
    } else {
      toast.error("Failed to delete job");
    }
  };

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/company-hero.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Manage My Jobs</h1>
              <div className="custom-breadcrumbs">
                <Link to="/company">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Manage Jobs</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="mb-0">Posted Jobs ({jobs.length})</h3>
            <Link to="/company/addjobs" className="btn btn-primary">
              + Post New Job
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" role="status" />
            </div>
          ) : jobs.length === 0 ? (
            <div className="alert alert-info text-center py-4">
              <h5>No jobs posted yet</h5>
              <p className="mb-3">Start hiring talented students by posting your first job.</p>
              <Link to="/company/addjobs" className="btn btn-primary">
                Post a Job
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Job Title</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Location</th>
                    <th>Package</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((el, idx) => (
                    <tr key={el.id}>
                      <td>{idx + 1}</td>
                      <td><strong>{el.title}</strong></td>
                      <td>{categories[el.category] || el.category || "-"}</td>
                      <td>{el.type}</td>
                      <td>{el.location}</td>
                      <td>{el.salary || "-"}</td>
                      <td>{el.deadline}</td>
                      <td>
                        <button
                          className={`btn btn-sm ${el.status === false ? "btn-secondary" : "btn-success"}`}
                          onClick={() => toggleStatus(el)}
                        >
                          {el.status === false ? "Closed" : "Active"}
                        </button>
                      </td>
                      <td>
                        <button
                          className="btn btn-warning btn-sm mr-2 mb-1"
                          onClick={() => editJob(el)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm mb-1"
                          onClick={() => deleteJob(el.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default CompanyManageJobs;
