import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import CategoryServices from "../../../services/CategoryServices";
import { toast } from "react-toastify";
import CloudinaryServices from "../../../services/CloudinaryServices";

function Addcategory() {
  const [load, setload] = useState(false);
  const [name, setname] = useState("");
  const [description, setDescription] = useState("");
  const [image, setimage] = useState(null);
  const nav = useNavigate();

  const HandleForm = async (e) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      toast.warning("Please fill category name and description.");
      return;
    }

    setload(true);
    let url = "/images/job_logo_1.jpg";
    if (image) {
      const uploaded = await CloudinaryServices.ImgUpload(image);
      if (uploaded) url = uploaded;
    }

    let data = {
      name: name.trim(),
      description: description.trim(),
      image: url,
    };

    let Result = await CategoryServices.Add(data);
    setload(false);

    if (Result == 1) {
      toast.success("Category Added Successfully");
      setname("");
      setDescription("");
      setimage(null);
      nav("/admin/managecategory");
    } else {
      toast.error("Failed to Add Category");
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">Create Job Category</h2>
          <p className="admin-page-subtitle">
            Add a new job category to organize placement listings on the portal.
          </p>
        </div>
        <Link to="/admin/managecategory" className="btn btn-outline-secondary d-inline-flex align-items-center gap-2">
          <FaArrowLeft />
          <span>Back to Categories</span>
        </Link>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0 fw-bold">Category Information</h5>
            </div>
            <div className="card-body">
              <form onSubmit={HandleForm}>
                <div className="form-group">
                  <label htmlFor="category">
                    Category Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    id="category"
                    className="form-control"
                    placeholder="e.g. Software Engineering"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">
                    Description <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    className="form-control"
                    placeholder="Write description of added category"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="catImage">Category Image (Optional)</label>
                  <input
                    type="file"
                    id="catImage"
                    accept="image/*"
                    className="form-control"
                    onChange={(e) => setimage(e.target.files[0])}
                  />
                </div>

                <div className="d-flex justify-content-end gap-2 mt-4">
                  <Link to="/admin/managecategory" className="btn btn-outline-secondary">
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    disabled={load}
                    className="btn btn-primary text-white"
                  >
                    {load ? "Saving Category..." : "Create Category"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Addcategory;
