import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CateJob.css";
import CategoryServices from "../../../services/CategoryServices";
import AuthServices from "../../../services/AuthServices";

const ITEMS_PER_PAGE = 6;

function ViewCategory() {
  const [load, setLoad] = useState(true);
  const [Data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const isLogin = AuthServices.getIsLogin();
  const userType = Number(AuthServices.getUserType());

  useEffect(() => {
    let active = true;
    CategoryServices.All()
      .then((res) => {
        if (active) setData((res || []).filter((c) => c.status !== false));
      })
      .catch((err) => console.log(err))
      .finally(() => {
        if (active) setLoad(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = Data.filter(
    (c) =>
      c.CategoryName?.toLowerCase().includes(search.toLowerCase()) ||
      c.Description?.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{
          backgroundImage: `url("${
            userType === 2 ? "/images/company-hero.jpg" : "/images/student-hero.jpg"
          }")`,
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white fw-bold">Job Categories</h1>
              <div className="custom-breadcrumbs">
                <Link to={userType === 2 ? "/company" : "/"}>Home</Link>
                <span className="mx-2">/</span>
                <span className="text-white">
                  <strong>View Category</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="Cate-section">
        <div className="container">
          <div className="row mb-4 justify-content-between align-items-center">
            <div className="col-md-6">
              <h3>Explore by Category ({filtered.length})</h3>
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Search category..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>

          {load ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
            </div>
          ) : paginated.length === 0 ? (
            <div className="alert alert-info text-center py-4">No categories found.</div>
          ) : (
            <div className="row">
              {paginated.map((el) => (
                <div className="col-lg-4 col-md-6 mb-4" key={el.id}>
                  <div className="card Cate-card h-100">
                    <div className="overflow-hidden">
                      <img
                        src={el.image || "/images/job_logo_1.jpg"}
                        alt={el.CategoryName}
                        className="Cate-img"
                      />
                    </div>

                    <div className="card-body text-center d-flex flex-column">
                      <h5 className="mt-2">{el.CategoryName}</h5>
                      <p className="flex-grow-1">{el.Description}</p>

                      {!isLogin ? (
                        <Link
                          to={`/jobs/category/${el.id}`}
                          className="btn btn-outline-primary px-4"
                        >
                          View Jobs →
                        </Link>
                      ) : userType === 2 ? (
                        <Link
                          to={`/company/addjobs/${el.id}`}
                          className="btn btn-success px-4"
                        >
                          Add Related Job →
                        </Link>
                      ) : (
                        <Link
                          to={`/jobs/category/${el.id}`}
                          className="btn btn-outline-primary px-4"
                        >
                          Related Jobs →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="text-center mt-5">
              <nav>
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${safePage === 1 ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </button>
                  </li>
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                    <li
                      key={page}
                      className={`page-item ${safePage === page ? "active" : ""}`}
                    >
                      <button className="page-link" onClick={() => setCurrentPage(page)}>
                        {page}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${safePage === totalPages ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ViewCategory;
