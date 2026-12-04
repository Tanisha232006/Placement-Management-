import { Link, useNavigate } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import Swal from "sweetalert2";

function Admin_Header() {
  let isLogin = AuthServices.getIsLogin();
  const nav = useNavigate();

  const logout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout from Admin Panel?",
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
              <Link to="/admin">Admin Panel</Link>
            </div>
            <nav className="mx-auto site-navigation">
              <ul className="site-menu js-clone-nav d-none d-xl-block ml-0 pl-0">
                <li>
                  <Link to="/admin" className="nav-link active">
                    Dashboard
                  </Link>
                </li>
                <li className="has-children">
                  <Link to="/admin/managecategory">Category</Link>
                  <ul className="dropdown">
                    <li>
                      <Link to="/admin/addcategory">Add Category</Link>
                    </li>
                    <li>
                      <Link to="/admin/managecategory">Manage Category</Link>
                    </li>
                  </ul>
                </li>
                <li className="has-children">
                  <Link to="/admin/managejobs">Jobs</Link>
                  <ul className="dropdown">
                    <li>
                      <Link to="/admin/addjobs">Add Jobs</Link>
                    </li>
                    <li>
                      <Link to="/admin/managejobs">Manage Jobs</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/admin/users">Users</Link>
                </li>
                <li>
                  <Link to="/admin/complaints">Complaints</Link>
                </li>
              </ul>
            </nav>
            <div className="right-cta-menu text-right d-flex aligin-items-center col-6">
              <div className="ml-auto d-flex">
                <Link
                  to="/admin/addjobs"
                  className="btn btn-outline-white border-width-2 d-none d-lg-inline-block mx-2"
                >
                  <span className="mr-2 icon-add" />
                  Post a Job
                </Link>

                {isLogin ? (
                  <button
                    onClick={logout}
                    className="nav-link btn btn-success text-white"
                  >
                    Logout
                  </button>
                ) : (
                  <Link to="/login" className="nav-link">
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
export default Admin_Header;
