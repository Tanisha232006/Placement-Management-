import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import AuthServices from "../../services/AuthServices";

function ComHeader() {
  let isLogin = AuthServices.getIsLogin();
  const nav = useNavigate();

  const logout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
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
            <div className="site-logo">
              <Link to="/company">Company Portal</Link>
            </div>
            <nav className="site-navigation">
              <ul className="site-menu js-clone-nav d-none d-lg-flex ml-0 pl-0">
                <li>
                  <Link to="/company" className="nav-link active">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/company/view-category">Categories</Link>
                </li>
                <li className="has-children">
                  <Link to="/company/managejobs">Jobs</Link>
                  <ul className="dropdown">
                    <li>
                      <Link to="/company/addjobs">Add Job</Link>
                    </li>
                    <li>
                      <Link to="/company/managejobs">Manage Jobs</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/company/viewapplication">Applications</Link>
                </li>
                <li className="has-children">
                  <Link to="/company/addresult">Results</Link>
                  <ul className="dropdown">
                    <li>
                      <Link to="/company/addresult">Publish Result</Link>
                    </li>
                    <li>
                      <Link to="/company/manageresults">Manage Results</Link>
                    </li>
                  </ul>
                </li>
              </ul>
            </nav>
            <div className="right-cta-menu text-right d-flex align-items-center">
              <div className="ml-auto d-flex align-items-center">
                <Link to="/company/contactadmin" className="btn btn-primary">
                  Contact Admin
                </Link>

                {isLogin ? (
                  <button onClick={logout} className="btn btn-outline-white border-width-2">
                    Logout
                  </button>
                ) : (
                  <Link to="/login" className="btn btn-outline-white border-width-2">
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default ComHeader;
