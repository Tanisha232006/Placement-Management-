import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import AddJobService from "../../services/AddJobService";
import { motion } from "framer-motion";
import "./Home.css";
import Stats from "./Stats";

function Home() {
  const [name] = useState(() => AuthServices.getName());
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [searchType, setSearchType] = useState("");
  const [latestJobs, setLatestJobs] = useState([]);
  const isLogin = AuthServices.getIsLogin();
  const nav = useNavigate();

  useEffect(() => {
    let active = true;
    AddJobService.Show().then((jobs) => {
      if (!active) return;
      setLatestJobs((jobs || []).filter((j) => j.status !== false).slice(0, 6));
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (searchLocation.trim()) params.set("location", searchLocation.trim());
    if (searchType) params.set("type", searchType);
    nav(`/view-jobs?${params.toString()}`);
  };

  return (
    <>
      {/* HOME */}
      <section
        className="home-section section-hero overlay bg-image"
        style={{ backgroundImage: 'url("/images/student-hero.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-md-12">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-5 text-center"
              >
                {isLogin && (
                  <motion.h2
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-white"
                  >
                    Welcome, <span className="username">{name}</span>
                  </motion.h2>
                )}

                <motion.h1
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-white font-weight-bold"
                >
                  Launch Your Career with Confidence
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  A smart campus placement platform connecting students, recruiters, and placement administrators.
                </motion.p>
              </motion.div>

              <form onSubmit={handleSearch} className="search-jobs-form">
                <div className="row mb-4">
                  <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-3 mb-lg-0">
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Job title, Company..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-3 mb-lg-0">
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Location (e.g. Remote, Delhi)"
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                    />
                  </div>
                  <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-3 mb-lg-0">
                    <select
                      className="form-control form-control-lg"
                      value={searchType}
                      onChange={(e) => setSearchType(e.target.value)}
                    >
                      <option value="">All Job Types</option>
                      <option value="Full Time">Full Time</option>
                      <option value="Part Time">Part Time</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                  <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-3 mb-lg-0">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg btn-block text-white btn-search"
                    >
                      <span className="icon-search icon mr-2" />
                      Search Job
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        <a href="#next" className="scroll-button smoothscroll">
          <span className="icon-keyboard_arrow_down" />
        </a>
      </section>

      <div id="next">
        <Stats />
      </div>

      {/* Latest Jobs Section */}
      <section className="site-section">
        <div className="container">
          <div className="row mb-5 justify-content-center">
            <div className="col-md-7 text-center">
              <h2 className="section-title mb-2">Latest Placement Opportunities</h2>
              <p className="text-muted">Explore active openings from top campus recruiters</p>
            </div>
          </div>

          {latestJobs.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">No active jobs listed yet. Check back soon!</p>
              <Link to="/view-category" className="btn btn-outline-primary">
                Explore Categories
              </Link>
            </div>
          ) : (
            <ul className="job-listings mb-5">
              {latestJobs.map((job) => (
                <li
                  key={job.id}
                  className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center"
                >
                  <Link to={`/job/${job.id}`} />
                  <div className="job-listing-logo">
                    <img
                      src={job.Image || "/images/job_logo_1.jpg"}
                      alt={job.title}
                      className="img-fluid"
                      style={{ maxHeight: 90, objectFit: "cover" }}
                    />
                  </div>
                  <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
                    <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                      <h2>{job.title}</h2>
                      <strong>{job.companyName || "Recruiter"}</strong>
                    </div>
                    <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                      <span className="icon-room" /> {job.location || "Anywhere"}
                    </div>
                    <div className="job-listing-meta">
                      <span
                        className={`badge ${
                          job.type === "Part Time"
                            ? "badge-danger"
                            : job.type === "Internship"
                            ? "badge-info"
                            : "badge-success"
                        }`}
                      >
                        {job.type || "Full Time"}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="text-center">
            <Link to="/view-jobs" className="btn btn-primary btn-lg px-5">
              Browse All Jobs
            </Link>
          </div>
        </div>
      </section>

      {!isLogin && (
        <section
          className="py-5 bg-image overlay-primary fixed overlay"
          style={{ backgroundImage: 'url("/images/student-hero.jpg")' }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-8">
                <h2 className="text-white">Looking For A Dream Placement?</h2>
                <p className="mb-0 text-white lead">
                  Create your academic profile, build or upload a resume, and apply in one click.
                </p>
              </div>
              <div className="col-md-3 ml-auto mt-3 mt-md-0">
                <Link to="/register" className="btn btn-warning btn-block btn-lg">
                  Sign Up Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="site-section py-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 text-center mt-4 mb-5">
              <div className="row justify-content-center">
                <div className="col-md-7">
                  <h2 className="section-title mb-2">Companies That Hire With Us</h2>
                  <p className="lead">
                    Trusted by leading organizations across software engineering, analytics, and product design.
                  </p>
                </div>
              </div>
            </div>
            {[
              "logo_mailchimp.svg",
              "logo_paypal.svg",
              "logo_stripe.svg",
              "logo_visa.svg",
              "logo_apple.svg",
              "logo_tinder.svg",
              "logo_sony.svg",
              "logo_airbnb.svg",
            ].map((logo, idx) => (
              <div className="col-6 col-lg-3 col-md-6 text-center" key={idx}>
                <img
                  src={`/images/${logo}`}
                  alt="Partner Company"
                  className={`img-fluid logo-${idx + 1}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export default Home;
