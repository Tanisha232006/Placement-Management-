import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
    FetchData();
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
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Manage Category</h1>
              <div className="custom-breadcrumbs">
                <Link to="/admin">Dashboard</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Manage Category</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section" id="next-section">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="mb-0">Job Categories ({Data.length})</h3>
            <Link to="/admin/addcategory" className="btn btn-primary">
              + Add Category
            </Link>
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
                      <td colSpan="6" className="text-center py-4">
                        No categories found.
                      </td>
                    </tr>
                  ) : (
                    Data.map((el, i) => (
                      <tr key={el.id}>
                        <th scope="row">{i + 1}</th>
                        <td><strong>{el.CategoryName}</strong></td>
                        <td>{el.Description}</td>
                        <td>
                          {el.image ? (
                            <img width={80} height={55} style={{ objectFit: "cover", borderRadius: 6 }} src={el.image} alt={el.CategoryName} />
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
                          <Link
                            to={"/admin/updatecategory/" + el.id}
                            className="btn btn-warning btn-sm mr-2"
                          >
                            Update
                          </Link>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteCategory(el.id)}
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

export default ManageCategory;
