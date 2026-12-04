import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import "./CateJob.css";
import AddJobService from "../../../services/AddJobService";
import CategoryServices from "../../../services/CategoryServices";
import ApplicationService from "../../../services/ApplicationService";
import SavedJobService from "../../../services/SavedJobService";
import AuthServices from "../../../services/AuthServices";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { FaBookmark, FaRegBookmark, FaMapMarkerAlt, FaBriefcase, FaBuilding } from "react-icons/fa";

const ITEMS_PER_PAGE = 6;

function ViewJobs() {
  const { id: categoryParam } = useParams();
  const [searchParams] = useSearchParams();
  const nav = useNavigate();

  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [savedJobIds, setSavedJobIds] = useState(new Set());

  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "");
  const [selectedType, setSelectedType] = useState(searchParams.get("type") || "");
  const [locationFilter, setLocationFilter] = useState(searchParams.get("location") || "");
  const [currentPage, setCurrentPage] = useState(1);

  const isLogin = AuthServices.getIsLogin();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [jobData, catData, savedData] = await Promise.all([
        AddJobService.Show(),
        CategoryServices.All(),
        AuthServices.getIsLogin() ? SavedJobService.getSavedJobs() : Promise.resolve([]),
      ]);
      setJobs((jobData || []).filter((j) => j.status !== false));
      setCategories(catData || []);
      setSavedJobIds(new Set((savedData || []).map((s) => s.jobId)));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const applyJob = async (job) => {
    if (!isLogin) {
      toast.warning("Please login first to apply for jobs");
      nav("/login");
      return;
    }

    const result = await Swal.fire({
      title: `Apply for ${job.title}?`,
      text: "Your uploaded resume will be shared with the recruiter.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Apply Now!",
    });
    if (!result.isConfirmed) return;

    let response = await ApplicationService.ApplyJob(job);
    if (response == 1) {
      toast.success("Application Submitted Successfully");
    } else if (response == 2) {
      toast.warning("Please upload your resume first");
      nav("/uploadresume");
    } else if (response == 3) {
      toast.info("You have already applied for this job");
    } else {
      toast.error("Something went wrong");
    }
  };

  const handleSaveJob = async (job) => {
    if (!isLogin) {
      toast.warning("Please login to save jobs");
      nav("/login");
      return;
    }
    const res = await SavedJobService.saveJob(job);
    if (res === 1) {
      toast.success("Job saved to your bookmarks!");
      setSavedJobIds((prev) => new Set([...prev, job.id]));
    } else if (res === 2) {
      toast.info("Already in your saved jobs");
    } else {
      toast.error("Could not save job");
    }
  };

  const categoryNameMap = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      map[c.id] = c.CategoryName;
    });
    return map;
  }, [categories]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        job.title?.toLowerCase().includes(q) ||
        job.companyName?.toLowerCase().includes(q) ||
        job.description?.toLowerCase().includes(q) ||
        job.requirement?.toLowerCase().includes(q);

      const matchesCategory = !selectedCategory || job.category === selectedCategory;
      const matchesType = !selectedType || job.type === selectedType;
      const loc = locationFilter.trim().toLowerCase();
      const matchesLocation = !loc || job.location?.toLowerCase().includes(loc);

      return matchesSearch && matchesCategory && matchesType && matchesLocation;
    });
  }, [jobs, search, selectedCategory, selectedType, locationFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedJobs = filteredJobs.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setSelectedType("");
    setLocationFilter("");
    setCurrentPage(1);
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
            <div className="col-md-8">
              <h1 className="text-white font-weight-bold">
                {selectedCategory && categoryNameMap[selectedCategory]
                  ? `${categoryNameMap[selectedCategory]} Jobs`
                  : "Browse Open Jobs"}
              </h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>View Jobs</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="Cate-section">
        <div className="container">
          {/* Filter Bar */}
          <div className="card border-0 shadow-sm p-3 mb-4">
            <div className="row g-2 align-items-center">
              <div className="col-lg-3 col-md-6 mb-2 mb-lg-0">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search title, company, skills..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>
              <div className="col-lg-3 col-md-6 mb-2 mb-lg-0">
                <select
                  className="form-control"
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.CategoryName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-lg-2 col-md-4 mb-2 mb-lg-0">
                <select
                  className="form-control"
                  value={selectedType}
                  onChange={(e) => {
                    setSelectedType(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="">All Types</option>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
              <div className="col-lg-2 col-md-4 mb-2 mb-lg-0">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Location..."
                  value={locationFilter}
                  onChange={(e) => {
                    setLocationFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>
              <div className="col-lg-2 col-md-4">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn btn-outline-secondary w-100"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" />
              <p className="mt-3 text-muted">Loading jobs...</p>
            </div>
          ) : paginatedJobs.length === 0 ? (
            <div className="alert alert-info text-center py-5">
              <h4>No Matching Jobs Found</h4>
              <p className="mb-3">Try clearing your filters or check back later.</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Show All Jobs
              </button>
            </div>
          ) : (
            <div className="row">
              {paginatedJobs.map((el) => {
                const isSaved = savedJobIds.has(el.id);
                return (
                  <div className="col-lg-4 col-md-6 mb-4" key={el.id}>
                    <div className="card Cate-card h-100 shadow-sm border-0">
                      <div className="overflow-hidden position-relative">
                        <img
                          src={el.Image || "/images/job_logo_1.jpg"}
                          alt={el.title}
                          className="Cate-img"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveJob(el)}
                          title={isSaved ? "Saved" : "Save Job"}
                          className="btn btn-light btn-sm position-absolute"
                          style={{ top: 10, right: 10, borderRadius: "50%" }}
                        >
                          {isSaved ? (
                            <FaBookmark className="text-primary" />
                          ) : (
                            <FaRegBookmark className="text-secondary" />
                          )}
                        </button>
                      </div>

                      <div className="card-body d-flex flex-column">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="badge badge-success">{el.type || "Full Time"}</span>
                          <small className="text-muted">
                            {categoryNameMap[el.category] || "Placement"}
                          </small>
                        </div>

                        <h5 className="mt-1 mb-2 font-weight-bold">{el.title}</h5>

                        <div className="small text-muted mb-2">
                          <div>
                            <FaBuilding className="mr-1" /> {el.companyName || "Recruiter"}
                          </div>
                          <div>
                            <FaMapMarkerAlt className="mr-1" /> {el.location || "Remote"}
                          </div>
                          {el.salary && (
                            <div>
                              <FaBriefcase className="mr-1" /> Package: {el.salary}
                            </div>
                          )}
                        </div>

                        <p className="text-muted small flex-grow-1">
                          {el.description?.slice(0, 95)}
                          {el.description?.length > 95 ? "..." : ""}
                        </p>

                        <div className="d-flex justify-content-between mt-3">
                          <Link
                            to={`/job/${el.id}`}
                            className="btn btn-outline-secondary btn-sm px-3"
                          >
                            Details
                          </Link>
                          <button
                            onClick={() => applyJob(el)}
                            className="btn btn-primary btn-sm px-4"
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="text-center mt-4">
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
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(page)}
                      >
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

export default ViewJobs;
