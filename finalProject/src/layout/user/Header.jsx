import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import Swal from "sweetalert2";
import {
  FaRegUserCircle,
  FaUser,
  FaFileAlt,
  FaBriefcase,
  FaEdit,
  FaSignOutAlt,
  FaBookmark,
  FaBell,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { MdWavingHand, MdEmail } from "react-icons/md";
import { useEffect, useRef, useState } from "react";
import "./Header.css";
import "./Profile/Notification.css";
import NotificationService from "../../services/NotificationService";
import StudentProfileService from "../../services/StudentProfileService";

function Header() {
  const name = AuthServices.getName();
  const email = AuthServices.getEmail();
  const isLogin = AuthServices.getIsLogin();
  const userType = AuthServices.getUserType();

  const [notificationCount, setNotificationCount] = useState(0);
  const [openProfilePath, setOpenProfilePath] = useState(null);
  const [openMobilePath, setOpenMobilePath] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState("");

  const nav = useNavigate();
  const { pathname } = useLocation();
  const profileRef = useRef(null);

  const showProfile = openProfilePath === pathname;
  const mobileOpen = openMobilePath === pathname;
  const setShowProfile = (val) => setOpenProfilePath(val ? pathname : null);
  const setMobileOpen = (val) => setOpenMobilePath(val ? pathname : null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfilePath(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    const loadNotificationCount = async () => {
      if (!AuthServices.getIsLogin()) {
        setNotificationCount(0);
        return;
      }
      let count = await NotificationService.getUnreadNotificationCount();
      setNotificationCount(count);
    };

    loadNotificationCount();
    const updateCount = () => {
      loadNotificationCount();
    };
    window.addEventListener("notificationUpdated", updateCount);
    return () => {
      window.removeEventListener("notificationUpdated", updateCount);
    };
  }, [isLogin]);

  useEffect(() => {
    const fetchProfilePhoto = async () => {
      try {
        if (isLogin && String(userType) === "3") {
          const data = await StudentProfileService.getProfile();
          setProfilePhoto(data?.photo || "");
        } else {
          setProfilePhoto("");
        }
      } catch (error) {
        console.log("Error fetching profile photo:", error);
        setProfilePhoto("");
      }
    };

    fetchProfilePhoto();
    window.addEventListener("profileUpdated", fetchProfilePhoto);
    return () => {
      window.removeEventListener("profileUpdated", fetchProfilePhoto);
    };
  }, [isLogin, userType, email]);

  const logout = () => {
    setShowProfile(false);
    setMobileOpen(false);
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await AuthServices.clear();
        nav("/login");
        Swal.fire({
          title: "Logged Out!",
          icon: "success",
        });
      }
    });
  };

  return (
    <header className="site-navbar user-navbar">
      <div className="container-fluid">
        <div className="user-navbar-inner">
          <div className="site-logo">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              CampusConnect
            </Link>
          </div>

          <nav className="site-navigation d-none d-xl-block" aria-label="Main navigation">
            <ul className="site-menu ml-0 pl-0">
              <li>
                <Link to="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className={pathname === "/about" ? "active" : ""}>
                  About
                </Link>
              </li>
              <li className="has-children">
                <Link to="/view-jobs">Job Listings</Link>
                <ul className="dropdown">
                  <li>
                    <Link to="/view-category">View Categories</Link>
                  </li>
                  <li>
                    <Link to="/view-jobs">Browse All Jobs</Link>
                  </li>
                  {isLogin && (
                    <li>
                      <Link to="/saved-jobs">Saved Jobs</Link>
                    </li>
                  )}
                </ul>
              </li>
              {!isLogin && (
                <li className="has-children">
                  <Link to="/services">Pages</Link>
                  <ul className="dropdown">
                    <li>
                      <Link to="/services">Services</Link>
                    </li>
                    <li>
                      <Link to="/portfolio">Portfolio</Link>
                    </li>
                    <li>
                      <Link to="/testimonial">Testimonials</Link>
                    </li>
                    <li>
                      <Link to="/faq">Frequently Asked Questions</Link>
                    </li>
                    <li>
                      <Link to="/gallery">Gallery</Link>
                    </li>
                    <li>
                      <Link to="/blog">Blog</Link>
                    </li>
                  </ul>
                </li>
              )}
              {isLogin && (
                <li className="has-children">
                  <Link to="/my-resumes">Resume</Link>
                  <ul className="dropdown">
                    <li>
                      <Link to="/createresume">Create Resume</Link>
                    </li>
                    <li>
                      <Link to="/uploadresume">Upload Resume</Link>
                    </li>
                    <li>
                      <Link to="/my-resumes">My Resumes</Link>
                    </li>
                  </ul>
                </li>
              )}
              <li>
                <Link to="/contact" className={pathname === "/contact" ? "active" : ""}>
                  Contact
                </Link>
              </li>
              {isLogin && (
                <li>
                  <Link to="/results" className={pathname === "/results" ? "active" : ""}>
                    Results
                  </Link>
                </li>
              )}
              {isLogin && String(userType) === "1" && (
                <li>
                  <Link to="/admin">Admin Panel</Link>
                </li>
              )}
              {isLogin && String(userType) === "2" && (
                <li>
                  <Link to="/company">Company Portal</Link>
                </li>
              )}
            </ul>
          </nav>

          <div className="right-cta-menu d-flex align-items-center">
            {!isLogin && (
              <div className="user-auth-actions d-none d-sm-flex align-items-center">
                <Link to="/register" className="btn btn-primary border-width-2">
                  Register
                </Link>
                <Link to="/login" className="btn btn-primary border-width-2 ml-2">
                  <span className="mr-2 icon-lock_outline" />
                  Log In
                </Link>
              </div>
            )}

            {isLogin && (
              <div className="d-flex justify-content-center align-items-center">
                <div className="notification-wrapper mr-3">
                  <Link to="/notifications" className="notification-link" aria-label="Notifications">
                    <FaBell className="notification-icon" color="#38bdf8" />
                    {notificationCount > 0 && (
                      <span className="notification-badge">{notificationCount}</span>
                    )}
                  </Link>
                </div>

                <div className="profile-container" ref={profileRef}>
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Student Profile"
                      className="student-profile-photo"
                      onClick={() => setShowProfile(!showProfile)}
                      onError={() => setProfilePhoto("")}
                    />
                  ) : (
                    <FaRegUserCircle
                      className="profile-icon"
                      color="white"
                      onClick={() => setShowProfile(!showProfile)}
                    />
                  )}

                  {showProfile && (
                    <div className="profile-dropdown">
                      <div className="profile-header">
                        <h5>
                          Hello, {name} <MdWavingHand color="orange" />
                        </h5>
                        <p>
                          <MdEmail /> {email}
                        </p>
                      </div>

                      <ul className="profile-menu">
                        <li onClick={() => setShowProfile(false)}>
                          <FaUser />
                          <Link to="/profile">My Profile</Link>
                        </li>

                        <li onClick={() => setShowProfile(false)}>
                          <FaFileAlt />
                          <Link to="/my-resumes">My Resumes</Link>
                        </li>

                        <li onClick={() => setShowProfile(false)}>
                          <FaBriefcase />
                          <Link to="/myapplications">My Applications</Link>
                        </li>

                        <li onClick={() => setShowProfile(false)}>
                          <FaBookmark />
                          <Link to="/saved-jobs">Saved Jobs</Link>
                        </li>

                        <div className="profile-divider"></div>

                        <li onClick={() => setShowProfile(false)}>
                          <FaEdit />
                          <Link to="/editprofile">Edit Profile</Link>
                        </li>

                        <li className="logout" onClick={logout}>
                          <FaSignOutAlt />
                          <span>Logout</span>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            <button
              type="button"
              className="user-mobile-toggle d-xl-none ml-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile / Tablet Navigation Drawer */}
      <div className={`user-mobile-drawer d-xl-none ${mobileOpen ? "is-open" : ""}`}>
        <div className="user-mobile-drawer-inner">
          <Link to="/" className={pathname === "/" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>
            Home
          </Link>
          <Link to="/about" className={pathname === "/about" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>
            About
          </Link>
          <Link to="/view-jobs" className={pathname === "/view-jobs" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>
            Browse All Jobs
          </Link>
          <Link to="/view-category" className={pathname === "/view-category" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>
            Job Categories
          </Link>
          {isLogin && (
            <Link to="/saved-jobs" className={pathname === "/saved-jobs" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>
              Saved Jobs
            </Link>
          )}
          {!isLogin && (
            <>
              <Link to="/services" onClick={() => setMobileOpen(false)}>Services</Link>
              <Link to="/portfolio" onClick={() => setMobileOpen(false)}>Portfolio</Link>
              <Link to="/testimonial" onClick={() => setMobileOpen(false)}>Testimonials</Link>
              <Link to="/faq" onClick={() => setMobileOpen(false)}>FAQ</Link>
              <Link to="/gallery" onClick={() => setMobileOpen(false)}>Gallery</Link>
              <Link to="/blog" onClick={() => setMobileOpen(false)}>Blog</Link>
            </>
          )}
          {isLogin && (
            <>
              <Link to="/createresume" onClick={() => setMobileOpen(false)}>Create Resume</Link>
              <Link to="/uploadresume" onClick={() => setMobileOpen(false)}>Upload Resume</Link>
              <Link to="/my-resumes" onClick={() => setMobileOpen(false)}>My Resumes</Link>
            </>
          )}
          <Link to="/contact" className={pathname === "/contact" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>
            Contact
          </Link>
          {isLogin && (
            <Link to="/results" className={pathname === "/results" ? "is-active" : ""} onClick={() => setMobileOpen(false)}>
              Results
            </Link>
          )}
          {isLogin && String(userType) === "1" && (
            <Link to="/admin" onClick={() => setMobileOpen(false)}>Admin Panel</Link>
          )}
          {isLogin && String(userType) === "2" && (
            <Link to="/company" onClick={() => setMobileOpen(false)}>Company Portal</Link>
          )}
          {!isLogin && (
            <div className="user-mobile-auth">
              <Link to="/register" className="btn btn-primary btn-block mb-2" onClick={() => setMobileOpen(false)}>
                Register
              </Link>
              <Link to="/login" className="btn btn-outline-light btn-block" onClick={() => setMobileOpen(false)}>
                Log In
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
export default Header;
