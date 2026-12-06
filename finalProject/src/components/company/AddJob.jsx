import { Link, useNavigate, useParams } from "react-router-dom";
import CategoryServices from "../../services/CategoryServices";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import AddJobService from "../../services/AddJobService";
import CloudinaryServices from "../../services/CloudinaryServices";
import { waitForAuth } from "../../Firebase";
import AuthServices from "../../services/AuthServices";

function AddJob() {
  const { categoryId } = useParams();
  const nav = useNavigate();

  const [load, setload] = useState(false);
  const [image, setimage] = useState(null);
  const [title, settitle] = useState("");
  const [type, settype] = useState("");
  const [location, setlocation] = useState("");
  const [requirement, setrequirement] = useState("");
  const [experience, setexperience] = useState("");
  const [deadline, setdeadline] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setdescription] = useState("");
  const [category, setcategory] = useState(categoryId || "");
  const [data, setdata] = useState([]);

  const userType = String(AuthServices.getUserType());

  const HandleForm = async (e) => {
    e.preventDefault();
    if (!title.trim() || !category || !type || !location.trim() || !requirement.trim() || !experience || !deadline) {
      toast.warning("Please fill in all required fields.");
      return;
    }

    setload(true);
    try {
      let url = "/images/job_logo_1.jpg";
      if (image) {
        const uploaded = await CloudinaryServices.ImgUpload(image);
        if (uploaded) url = uploaded;
      }

      const currentUser = await waitForAuth();
      let payload = {
        title: title.trim(),
        category: category,
        type: type,
        location: location.trim(),
        requirement: requirement.trim(),
        experience: experience,
        description: description.trim(),
        deadline: deadline,
        salary: salary.trim(),
        image: url,
        companyId: currentUser?.uid || AuthServices.getUid() || "",
        companyName: AuthServices.getCompanyName() || AuthServices.getName() || "Placement Cell",
      };

      let Result = await AddJobService.AddJob(payload);
      if (Result == 1) {
        toast.success("Job Added Successfully");
        nav(userType === "1" ? "/admin/managejobs" : "/company/managejobs");
      } else {
        toast.error("Failed to Add Job");
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong while adding job");
    } finally {
      setload(false);
    }
  };

  useEffect(() => {
    const FetchData = async () => {
      try {
        const result = await CategoryServices.All();
        setdata((result || []).filter((c) => c.status !== false));
      } catch (error) {
        console.log(error);
      }
    };
    FetchData();
  }, []);

  const isAdmin = userType === "1";

  return (
    <>
      {isAdmin ? (
        <div className="admin-page-header">
          <div>
            <h2 className="admin-page-title">Post a New Job</h2>
            <p className="admin-page-subtitle">
              Publish a placement opportunity directly from the admin console.
            </p>
          </div>
          <Link to="/admin/managejobs" className="btn btn-outline-secondary">
            Back to Manage Jobs
          </Link>
        </div>
      ) : (
        <section
          className="section-hero overlay inner-page bg-image"
          style={{ backgroundImage: 'url("/images/company-hero.jpg")' }}
          id="home-section"
        >
          <div className="container">
            <div className="row">
              <div className="col-md-7">
                <h1 className="text-white font-weight-bold">Add Job</h1>
                <div className="custom-breadcrumbs">
                  <Link to="/company">Home</Link>{" "}
                  <span className="mx-2 slash">/</span>
                  <span className="text-white">
                    <strong>Add Job</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={isAdmin ? "" : "site-section"}>
        <div className={isAdmin ? "" : "container"}>
          <form className="p-4 p-md-5 border rounded bg-white shadow-sm card" method="post" onSubmit={HandleForm}>
            <div className="row align-items-center mb-4">
              <div className="col-lg-8 mb-3 mb-lg-0">
                <h2 className="mb-0">Post a New Job</h2>
              </div>
              <div className="col-lg-4 text-lg-right">
                <button type="submit" disabled={load} className="btn btn-primary btn-md px-4">
                  {load ? "Publishing..." : "Save & Publish Job"}
                </button>
              </div>
            </div>

            <h3 className="text-black mb-4 border-bottom pb-2">Job Details</h3>

            <div className="form-group">
              <label className="d-block">Upload Featured Image (Optional)</label>
              <input
                type="file"
                accept="image/*"
                className="form-control"
                onChange={(e) => setimage(e.target.files[0])}
              />
            </div>

            <div className="row">
              <div className="col-md-6 form-group">
                <label htmlFor="job-title">
                  Job Title <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="job-title"
                  placeholder="e.g. Software Developer"
                  value={title}
                  onChange={(e) => settitle(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-6 form-group">
                <label htmlFor="job-Category">
                  Job Category <span className="text-danger">*</span>
                </label>
                <select
                  className="form-control"
                  id="job-Category"
                  value={category}
                  onChange={(e) => setcategory(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    --- Select Category ---
                  </option>
                  {data.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.CategoryName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 form-group">
                <label htmlFor="job-location">
                  Location <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="job-location"
                  placeholder="e.g. Bengaluru / Remote"
                  value={location}
                  onChange={(e) => setlocation(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-6 form-group">
                <label htmlFor="job-type">
                  Job Type <span className="text-danger">*</span>
                </label>
                <select
                  className="form-control"
                  id="job-type"
                  value={type}
                  onChange={(e) => settype(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    --- Select Job Type ---
                  </option>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col-md-4 form-group">
                <label htmlFor="job-requiremnt">
                  Application Requirement <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="job-requiremnt"
                  placeholder="e.g. B.Tech CSE, CGPA >= 7.0"
                  value={requirement}
                  onChange={(e) => setrequirement(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-4 form-group">
                <label htmlFor="experience">
                  Experience <span className="text-danger">*</span>
                </label>
                <select
                  className="form-control"
                  id="experience"
                  value={experience}
                  onChange={(e) => setexperience(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    --- Select Experience ---
                  </option>
                  <option value="No Experience Required">No Experience Required (Fresher)</option>
                  <option value="1-2 Years">1-2 Years</option>
                  <option value="2-5 Years">2-5 Years</option>
                  <option value="5-8 Years">5-8 Years</option>
                </select>
              </div>

              <div className="col-md-4 form-group">
                <label htmlFor="salary">Salary / CTC Package (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  id="salary"
                  placeholder="e.g. 6 LPA - 10 LPA"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="last-dateToApply">
                Deadline to Apply <span className="text-danger">*</span>
              </label>
              <input
                type="date"
                className="form-control"
                id="last-dateToApply"
                value={deadline}
                onChange={(e) => setdeadline(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="job-description">Job Description</label>
              <textarea
                className="form-control"
                id="job-description"
                rows={6}
                placeholder="Write role responsibilities, skills required, and perks..."
                value={description}
                onChange={(e) => setdescription(e.target.value)}
              />
            </div>

            <div className="text-right mt-4">
              <button type="submit" disabled={load} className="btn btn-primary btn-lg px-5">
                {load ? "Publishing..." : "Save Job"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
export default AddJob;
