import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import CategoryServices from "../../../services/CategoryServices";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function ManageCategory() {
  const [load, setLoad] = useState(true);
  const [Data, setData] = useState([]);

  const FetchData = async () => {
    setLoad(true);
    let data = await CategoryServices.All();
    setData(data || []);
    setLoad(false);
  };

  useEffect(() => {
    let active = true;
    CategoryServices.All().then((data) => {
      if (!active) return;
      setData(data || []);
      setLoad(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const deleteCategory = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Category?",
      text: "This category will be permanently removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, Delete",
    });
    if (!confirm.isConfirmed) return;

    let res = await CategoryServices.deleteCategory(id);
    if (res) {
      toast.success("Category Deleted Successfully");
      FetchData();
    } else {
      toast.error("Failed to Delete Category");
    }
  };

  const toggleStatus = async (el) => {
    let res = await CategoryServices.toggleStatus(el.id, !el.status);
    if (res) {
      toast.success(`Category ${!el.status ? "Activated" : "Blocked"}`);
      FetchData();
    } else {
      toast.error("Failed to update status");
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">Job Categories</h2>
          <p className="admin-page-subtitle">
            Organize and moderate job categories available across the platform.
          </p>
        </div>
        <Link to="/admin/addcategory" className="btn btn-primary d-inline-flex align-items-center gap-2">
          <FaPlus />
          <span>Add Category</span>
        </Link>
      </div>

      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-bold">All Categories ({Data.length})</h5>
        </div>

        {load ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" />
            <p className="mt-3 mb-0 text-muted">Loading categories...</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Image</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {Data.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-5 text-muted">
                      No categories found.
                    </td>
                  </tr>
                ) : (
                  Data.map((el, i) => (
                    <tr key={el.id}>
                      <th scope="row">{i + 1}</th>
                      <td>
                        <strong>{el.CategoryName}</strong>
                      </td>
                      <td style={{ maxWidth: 340 }}>{el.Description}</td>
                      <td>
                        {el.image ? (
                          <img
                            width={68}
                            height={46}
                            style={{ objectFit: "cover", borderRadius: 8, border: "1px solid #e2e8f0" }}
                            src={el.image}
                            alt={el.CategoryName}
                          />
                        ) : (
                          <span className="text-muted">No Image</span>
                        )}
                      </td>
                      <td>
                        <button
                          className={`btn btn-sm ${el.status ? "btn-success" : "btn-secondary"}`}
                          onClick={() => toggleStatus(el)}
                        >
                          {el.status ? "Active" : "Blocked"}
                        </button>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <Link
                            to={"/admin/updatecategory/" + el.id}
                            className="btn btn-warning btn-sm"
                          >
                            Update
                          </Link>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteCategory(el.id)}
                          >
                            Delete
                          </button>
                        </div>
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

export default ManageCategory;
