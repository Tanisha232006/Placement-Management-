import { Link, useNavigate } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import Swal from "sweetalert2";
import { FaRegUserCircle,  FaUser, FaFileAlt, FaBriefcase,FaEdit,  FaSignOutAlt} from "react-icons/fa";
import { MdWavingHand } from "react-icons/md";
import { MdEmail } from "react-icons/md";
 import { FaBell } from "react-icons/fa";
import { useEffect, useState } from "react";
import "./Header.css"
import "./Profile/Notification.css"
import NotificationService from "../../services/NotificationService";
function Header() {
  
      const name=AuthServices.getName();
      const email=AuthServices.getEmail();

      const [notificationCount, setNotificationCount] = useState(0);
    useEffect(() => {

    loadNotificationCount();

    const updateCount = () => {
        loadNotificationCount();
    };
    window.addEventListener("notificationUpdated", updateCount);

    return () => {
        window.removeEventListener("notificationUpdated", updateCount);
    };

}, []);

const loadNotificationCount = async () => {
    let count = await NotificationService.getUnreadNotificationCount();
    setNotificationCount(count);
};

  let isLogin = AuthServices.getIsLogin()
 const nav = useNavigate()

 const logout = () => {

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout!"
    }).then((result) => {
      if (result.isConfirmed) {

        AuthServices.clear()
    nav("/login")

        Swal.fire({
          title: "Logout!",
          // text: "Your file has been Lo.",
          icon: "success"
        });
      }
    });
  }
    const [showProfile, setShowProfile] = useState(false);
    
  return (
    <>



      <div className="site-mobile-menu site-navbar-target" >
        <div className="site-mobile-menu-header">
          <div className="site-mobile-menu-close mt-3">
            <span className="icon-close2 js-menu-toggle" />
          </div>
        </div>
        <div className="site-mobile-menu-body" />
      </div>{" "}
      {/* .site-mobile-menu */}
      {/* NAVBAR */}
      <header className="site-navbar mt-3">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="site-logo col-6">
              <Link to="/">JobBoard</Link>
            </div>
            <nav className="mx-auto site-navigation">
              <ul className="site-menu js-clone-nav d-none d-xl-block ml-0 pl-0">
                <li>
                  <Link to="/" className="nav-link active">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
             {/* {isLogin &&(<li className="has-children"> */}
             <li className="has-children">
                  <Link to="/joblisting">Job Listings</Link>
                  <ul className="dropdown">
                    <li>
                      <Link to="/view-category ">View Category</Link>
                    </li>
                    <li>
                      <Link to="/view-jobs">View Jobs</Link>
                    </li>
                  </ul>
                  </li>
                {/* </li>)} */}
               {!isLogin&& ( <li className="has-children">
                  <Link to="/pages">Pages</Link>
                  <ul className="dropdown">
                    <li>
                      <Link to="/services">Services</Link>
                    </li>
                    <li>
                      <Link to="/servicesingle">Service Single</Link>
                    </li>
                    <li>
                      <Link to="/blogsingle">Blog Single</Link>
                    </li>
                    <li>
                      <Link to="/portfolio">Portfolio</Link>
                    </li>
                    <li>
                      <Link to="/portfoliosingle">Portfolio Single</Link>
                    </li>
                    <li>
                      <Link to="/testimonial">Testimonials</Link>
                    </li>
                    <li>
                      <Link to="/faq">Frequently Ask Questions</Link>
                    </li>
                    <li>
                      <Link to="/gallery">Gallery</Link>
                    </li>
                  </ul>
                </li>
)}
                {isLogin && (
                  <li className="has-children">
              <Link to="/pages">Resume</Link>
              <ul className="dropdown">
                <li>
                  <Link to="/createresume">Create Resume</Link>
                </li>
                <li>
                  <Link to="/uploadresume">Upload Resume</Link>
                </li>
                </ul>
                </li>
                )}
         {!isLogin&&  (  <li>
              <Link to="/blog">Blog</Link>
            </li>)}
            <li>
              <Link to="/contact">Contact</Link>
            </li>
           

              {isLogin&&(
              <li>
              <Link to="/results">Results</Link>
            </li>)}

            
            {/* <li className="d-lg-none">
              <Link to="/Postajob">
                <span className="mr-2">+</span> Post a Job
              </Link>
            </li>
            <li className="d-lg-none">
              <Link to="/Login">Log In</Link>
            </li>  */}
            
              </ul>
            </nav>
            <div className="right-cta-menu text-right d-flex aligin-items-center col-6">
              <div className="ml-auto">
                {!isLogin && (
                <Link
                  to="/register"
                  className="btn btn-primary border-width -2 d-none d-lg-inline-block "
                >
                  <span className="mr-2" />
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
)

}
<div className="d-flex justify-content-center align-items-center gap-4">
 {isLogin&&(<div className="notification-wrapper mx-4">
  <Link to="notifications" className="notification-link">
    <FaBell className="notification-icon" color="orange" />

    {notificationCount > 0 && (
      <span className="notification-badge">
        {notificationCount}
      </span>
    )}
  </Link>
</div>)}

{isLogin&&(<div className="profile-container">

    <FaRegUserCircle
        className="profile-icon "color="white"
        onClick={() => setShowProfile(!showProfile)}
    />

    {showProfile && (
        <div className="profile-dropdown">

            <div className="profile-header">
                <h5>Hello, {name} <MdWavingHand color="orange"/> </h5>
                <p> <MdEmail />{email}</p>
            </div>

            <ul className="profile-menu">

                <li>
                    <FaUser />
                  <Link to="/profile">My Profile</Link>
                </li>

                <li>
                    <FaFileAlt />
                    <span>My Resume</span>
                </li>
 <li>
                    <FaBriefcase />

              <Link to="/myapplications">My Applications</Link>
            </li>

                <div className="profile-divider"></div>

                <li>
                    <FaEdit />
                    <Link to="/editprofile" >Edit Profile</Link>
                </li>

                <li className="logout" onClick={logout}>
                    <FaSignOutAlt />
                    <span>Logout</span>

                </li>

            </ul>

        </div>
    )}

</div>)}
</div>


              </div>
              {/* // <Link */}
              {/* //   to="#"
              //   className="site-menu-toggle js-menu-toggle d-inline-block d-xl-none mt-lg-2 ml-3"
              // >
              //   <span className="icon-menu h3 m-0 p-0 mt-2" />
              // </Link> */}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
export default Header