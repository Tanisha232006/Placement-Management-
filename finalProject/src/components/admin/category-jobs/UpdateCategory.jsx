import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import CategoryServices from "../../../services/CategoryServices";
import { toast } from "react-toastify";
import CloudinaryServices from "../../../services/CloudinaryServices";

function UpdateCategory() {
  const [load, setload] = useState(false);
  const [name, setname] = useState("");
  const [description, setDescription] = useState("");
  const [image, setimage] = useState(null);
  const [imageUrl, setimageUrl] = useState("");
  const nav = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const data = await CategoryServices.single(id);
      if (data) {
        setname(data.CategoryName || "");
        setDescription(data.Description || "");
        setimageUrl(data.image || "");
      }
    };
    fetchData();
  }, [id]);

  const HandleForm = async (e) => {
    e.preventDefault();
    setload(true);
    let url = imageUrl;

    if (image) {
      const uploaded = await CloudinaryServices.ImgUpload(image);
      if (uploaded) url = uploaded;
    }

    let data = {
      name: name,
      description: description,
      image: url,
    };

    let Res = await CategoryServices.Update(data, id);
    setload(false);

    if (Res == 1) {
      toast.success("Category Updated Successfully");
      nav("/admin/managecategory");
    } else {
      toast.error("Failed to Update Category");
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">Update Category</h2>
          <p className="admin-page-subtitle">
            Edit category details, description, or thumbnail image.
          </p>
        </div>
        <Link
          to="/admin/managecategory"
          className="btn btn-outline-secondary d-inline-flex align-items-center gap-2"
        >
          <FaArrowLeft />
          <span>Back to Categories</span>
        </Link>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0 fw-bold">Edit Category Details</h5>
            </div>
            <div className="card-body">
              <form onSubmit={HandleForm}>
                <div className="form-group">
                  <label htmlFor="category">Category Name</label>
                  <input
                    type="text"
                    id="category"
                    className="form-control"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    rows={4}
                    className="form-control"
                    placeholder="Write Description of added Category"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="categoryImage">Category Image</label>
                  {imageUrl && (
                    <div className="mb-2">
                      <img
                        src={imageUrl}
                        alt={name || "Category"}
                        style={{
                          width: 96,
                          height: 64,
                          objectFit: "cover",
                          borderRadius: 8,
                          border: "1px solid #e2e8f0",
                        }}
                      />
                    </div>
                  )}
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={(e) => setimage(e.target.files[0])}
                    id="categoryImage"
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
                    {load ? "Updating..." : "Update Category"}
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
export default UpdateCategory;
