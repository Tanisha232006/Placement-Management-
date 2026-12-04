import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Add Category</h1>
              <div className="custom-breadcrumbs">
                <Link to="/admin">Dashboard</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Add Category</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="site-section" id="next-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <form onSubmit={HandleForm} className="p-4 border rounded bg-white shadow-sm">
                <h3 className="mb-4">Create Job Category</h3>
                <div className="row form-group">
                  <div className="col-md-12">
                    <label className="text-black" htmlFor="category">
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
                </div>
                <div className="row form-group">
                  <div className="col-md-12">
                    <label className="text-black" htmlFor="description">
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
                </div>
                <div className="row form-group">
                  <div className="col-md-12">
                    <label className="text-black" htmlFor="catImage">
                      Category Image (Optional)
                    </label>
                    <input
                      type="file"
                      id="catImage"
                      accept="image/*"
                      className="form-control"
                      onChange={(e) => setimage(e.target.files[0])}
                    />
                  </div>
                </div>

                <div className="row form-group">
                  <div className="col-md-12">
                    <button
                      type="submit"
                      disabled={load}
                      className="btn btn-primary btn-md text-white w-100"
                    >
                      {load ? "Saving Category..." : "Create Category"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Addcategory;
