
import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import CompanyProfileService from "../../services/CompanyProfileService";
import {
  FaBuilding,
  FaBriefcase,
  FaUsers,
  FaAward,
  FaLayerGroup,
  FaTachometerAlt,
  FaHeadset,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaRegUserCircle,
  FaUser,
  FaEdit,
} from "react-icons/fa";

import { MdWavingHand, MdEmail } from "react-icons/md";
import Swal from "sweetalert2";
import AuthServices from "../../services/AuthServices";
import "./CompanyProfileDropdown.css";

function ComHeader() {
  const isLogin = AuthServices.getIsLogin();

  const companyName =
    AuthServices.getCompanyName() ||
    AuthServices.getName() ||
    "Recruiter";

  const email = AuthServices.getEmail();

  const nav = useNavigate();
  const { pathname } = useLocation();

  const [openMobilePath, setOpenMobilePath] = useState(null);
  const [openProfilePath, setOpenProfilePath] = useState(null);
  const [companyLogo, setCompanyLogo] = useState("");

  const mobileOpen = openMobilePath === pathname;
  const showProfile = openProfilePath === pathname;

  const setMobileOpen = (val) => setOpenMobilePath(val ? pathname : null);
  const setShowProfile = (val) => setOpenProfilePath(val ? pathname : null);

  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setOpenProfilePath(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  const isActive = (path, exact = false) => {
    if (exact) return pathname === path;

    return (
      pathname === path ||
      pathname.startsWith(path + "/")
    );
  };

  const logout = () => {
    setMobileOpen(false);
    setShowProfile(false);

    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout from Recruiter Portal?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#0d9488",
      cancelButtonColor: "#dc2626",
      confirmButtonText: "Yes, Logout!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await AuthServices.clear();
        nav("/login");

        Swal.fire({
          title: "Logged Out!",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };
  useEffect(() => {
  const fetchCompanyLogo = async () => {
    try {
      if (isLogin) {
        const data = await CompanyProfileService.getProfile();

        setCompanyLogo(data?.logo || "");
      } else {
        setCompanyLogo("");
      }
    } catch (error) {
      console.log("Error fetching company logo:", error);
      setCompanyLogo("");
    }
  };

  fetchCompanyLogo();

  window.addEventListener(
    "companyProfileUpdated",
    fetchCompanyLogo
  );

  return () => {
    window.removeEventListener(
      "companyProfileUpdated",
      fetchCompanyLogo
    );
  };
}, [isLogin, email]);

  return (
    <header className="company-topbar">
      <div className="container-fluid px-4">
        <div className="company-topbar-inner">

          {/* Company Brand */}
          <Link
            to="/company"
            className="company-brand"
            onClick={() => setMobileOpen(false)}
          >
            <div className="company-brand-badge">
              <FaBuilding />
            </div>

            <div>
              <div className="company-brand-title">
                CampusConnect
              </div>
              <span className="company-brand-sub">
                Recruiter Portal
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav aria-label="Company navigation">
            <ul className="company-nav-links">

              <li className="company-nav-item">
                <Link
                  to="/company"
                  className={`company-nav-link ${
                    isActive("/company", true)
                      ? "is-active"
                      : ""
                  }`}
                >
                  <FaTachometerAlt />
                  <span>Dashboard</span>
                </Link>
              </li>

              <li className="company-nav-item">
                <Link
                  to="/company/view-category"
                  className={`company-nav-link ${
                    isActive("/company/view-category")
                      ? "is-active"
                      : ""
                  }`}
                >
                  <FaLayerGroup />
                  <span>Categories</span>
                </Link>
              </li>

              <li className="company-nav-item">
                <Link
                  to="/company/managejobs"
                  className={`company-nav-link ${
                    isActive("/company/managejobs") ||
                    isActive("/company/addjobs")
                      ? "is-active"
                      : ""
                  }`}
                >
                  <FaBriefcase />
                  <span>Jobs</span>
                  <FaChevronDown
                    style={{ fontSize: 10, opacity: 0.8 }}
                  />
                </Link>

                <ul className="company-dropdown-menu">
                  <li>
                    <Link to="/company/addjobs">
                      Post New Job
                    </Link>
                  </li>

                  <li>
                    <Link to="/company/managejobs">
                      Manage My Jobs
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="company-nav-item">
                <Link
                  to="/company/viewapplication"
                  className={`company-nav-link ${
                    isActive("/company/viewapplication")
                      ? "is-active"
                      : ""
                  }`}
                >
                  <FaUsers />
                  <span>Applications</span>
                </Link>
              </li>

              <li className="company-nav-item">
                <Link
                  to="/company/addresult"
                  className={`company-nav-link ${
                    isActive("/company/addresult") ||
                    isActive("/company/manageresults")
                      ? "is-active"
                      : ""
                  }`}
                >
                  <FaAward />
                  <span>Results</span>
                  <FaChevronDown
                    style={{ fontSize: 10, opacity: 0.8 }}
                  />
                </Link>

                <ul className="company-dropdown-menu">
                  <li>
                    <Link to="/company/addresult">
                      Publish Result
                    </Link>
                  </li>

                  <li>
                    <Link to="/company/manageresults">
                      Manage Results
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>

          {/* Company Profile Dropdown */}
          <div className="company-topbar-actions">
            {isLogin ? (
              <div
                className="company-profile-container"
                ref={profileRef}
              >
                <button
                  type="button"
                  className="company-profile-trigger"
                  onClick={() => setShowProfile(!showProfile)}
                  aria-label="Company profile"
                  aria-expanded={showProfile}
                >
                  {companyLogo ? (
                    <img
                      src={companyLogo}
                      alt="Company Logo"
                      className="company-header-logo"
                      onError={() => setCompanyLogo("")}
                    />
                  ) : (
                    <FaRegUserCircle className="company-profile-icon" />
                  )}
                  <FaChevronDown className="company-profile-caret" />
                </button>

                {showProfile && (
                  <div className="company-profile-dropdown">

                    {/* Profile Header */}
                    <div className="company-profile-header">
                      <h5>
                        Hello, {companyName}{" "}
                        <MdWavingHand color="orange" />
                      </h5>

                      <p>
                        <MdEmail /> {email}
                      </p>
                    </div>

                    {/* Profile Menu */}
                    <ul className="company-profile-menu">

                      <li>
                        <Link
                          to="/company/profile"
                          onClick={() => setShowProfile(false)}
                        >
                          <FaUser />
                          <span>My Profile</span>
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/company/managejobs"
                          onClick={() => setShowProfile(false)}
                        >
                          <FaBriefcase />
                          <span>My Posted Jobs</span>
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/company/viewapplication"
                          onClick={() => setShowProfile(false)}
                        >
                          <FaUsers />
                          <span>View Applications</span>
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/company/manageresults"
                          onClick={() => setShowProfile(false)}
                        >
                          <FaAward />
                          <span>Manage Results</span>
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/company/contactadmin"
                          onClick={() => setShowProfile(false)}
                        >
                          <FaHeadset />
                          <span>Contact Admin</span>
                        </Link>
                      </li>

                      <li className="company-profile-divider" />

                      <li>
                        <Link
                          to="/company/editprofile"
                          onClick={() => setShowProfile(false)}
                        >
                          <FaEdit />
                          <span>Edit Profile</span>
                        </Link>
                      </li>

                      <li className="company-profile-logout">
                        <button
                          type="button"
                          onClick={logout}
                        >
                          <FaSignOutAlt />
                          <span>Logout</span>
                        </button>
                      </li>

                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="company-btn-contact"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="company-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle company navigation"
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`company-mobile-drawer ${
          mobileOpen ? "is-open" : ""
        }`}
      >
        <Link to="/company"
          className={isActive("/company", true) ? "is-active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          <FaTachometerAlt /> Dashboard
        </Link>

        <Link to="/company/view-category"
          className={isActive("/company/view-category") ? "is-active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          <FaLayerGroup /> Categories
        </Link>

        <Link to="/company/addjobs"
          className={isActive("/company/addjobs") ? "is-active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          <FaBriefcase /> Post New Job
        </Link>

        <Link to="/company/managejobs"
          className={isActive("/company/managejobs") ? "is-active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          <FaBriefcase /> Manage Jobs
        </Link>

        <Link to="/company/viewapplication"
          className={isActive("/company/viewapplication") ? "is-active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          <FaUsers /> Applications
        </Link>

        <Link to="/company/addresult"
          className={isActive("/company/addresult") ? "is-active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          <FaAward /> Publish Result
        </Link>

        <Link to="/company/manageresults"
          className={isActive("/company/manageresults") ? "is-active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          <FaAward /> Manage Results
        </Link>

        <Link to="/company/contactadmin"
          className={isActive("/company/contactadmin") ? "is-active" : ""}
          onClick={() => setMobileOpen(false)}
        >
          <FaHeadset /> Contact Admin
        </Link>

        {isLogin && (
          <>
            <Link to="/company/profile"
              onClick={() => setMobileOpen(false)}
            >
              <FaUser /> My Profile
            </Link>

            <Link to="/company/editprofile"
              onClick={() => setMobileOpen(false)}
            >
              <FaEdit /> Edit Profile
            </Link>

            <button
              type="button"
              onClick={logout}
              style={{ color: "#fca5a5" }}
            >
              <FaSignOutAlt /> Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default ComHeader;
