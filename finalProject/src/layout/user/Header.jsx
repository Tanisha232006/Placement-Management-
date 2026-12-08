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
} from "react-icons/fa";
import { MdWavingHand, MdEmail } from "react-icons/md";
import { useEffect, useState } from "react";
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
  const [showProfile, setShowProfile] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState("");

  const nav = useNavigate();
  const { pathname } = useLocation();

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
    <>
      <div className="site-mobile-menu site-navbar-target">
        <div className="site-mobile-menu-header">
          <div className="site-mobile-menu-close mt-3">
            <span className="icon-close2 js-menu-toggle" />
          </div>
        </div>
        <div className="site-mobile-menu-body" />
      </div>

      <header className="site-navbar mt-3">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="site-logo col-6">
              <Link to="/">CampusConnect</Link>
            </div>
            <nav className="mx-auto site-navigation">
              <ul className="site-menu js-clone-nav d-none d-xl-block ml-0 pl-0">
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
                  <Link to="/contact">Contact</Link>
                </li>
                {isLogin && (
                  <li>
                    <Link to="/results">Results</Link>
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
            <div className="right-cta-menu text-right d-flex aligin-items-center col-6">
              <div className="ml-auto">
                {!isLogin && (
                  <Link
                    to="/register"
                    className="btn btn-primary border-width-2 d-none d-lg-inline-block"
                  >
                    Register
                  </Link>
                )}

                {!isLogin && (
                  <Link
                    to="/login"
                    className="btn btn-primary mx-3 border-width-2 d-none d-lg-inline-block"
                  >
                    <span className="mr-2 icon-lock_outline" />
                    Log In
                  </Link>
                )}

                <div className="d-flex justify-content-center align-items-center gap-4">
                  {isLogin && (
                    <div className="notification-wrapper mx-4">
                      <Link to="/notifications" className="notification-link">
                        <FaBell className="notification-icon" color="#38bdf8" />
                        {notificationCount > 0 && (
                          <span className="notification-badge">{notificationCount}</span>
                        )}
                      </Link>
                    </div>
                  )}

                  {isLogin && (
                    <div className="profile-container">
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
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
export default Header;
