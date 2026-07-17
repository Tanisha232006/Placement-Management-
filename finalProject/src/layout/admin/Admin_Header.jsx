import { Link, useNavigate } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import Swal from "sweetalert2";


function Admin_Header(){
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
    return(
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
  <header className="site-navbar mt-3 ">
    <div className="container-fluid">
      <div className="row align-items-center">
        <div className="site-logo col-6">
          <Link to="/">JobBoard</Link>
        </div>
        <nav className="mx-auto site-navigation">
          <ul className="site-menu js-clone-nav d-none d-xl-block ml-0 pl-0">
            <li>
              <Link to="/Admin_Home" className="nav-link active">
                Home
              </Link>
            </li>
            {/* <li>
              <Link to="/about">About</Link>
            </li> */}
            <li className="has-children">
              <Link to="/admin">Category</Link>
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
              <Link to="/pages">Jobs</Link>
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
              <Link to="/admin/complaints">Manage Complaints</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            {/* <li className="d-lg-none">
              <Link to="/Postajob">
                <span className="mr-2">+</span> Post a Job
              </Link>
            </li>
            <li className="d-lg-none">
              <Link to="/Login">Log In</Link>
            </li> */}
          </ul>
        </nav>
        <div className="right-cta-menu text-right d-flex aligin-items-center col-6">
          <div className="ml-auto d-flex">
            
            <Link
              to="/Postajob"
              className="btn btn-outline-white border-width-2 d-none d-lg-inline-block mx-2"
            >
              <span className="mr-2 icon-add" />
              Post a Job
            </Link>
            
             {
                  isLogin ?
                    <button onClick={() => {
                      logout()
                    }} className="nav-link btn btn-success">
                      Logout
                    </button>
                    :
                    <Link to="/login" className="nav-link">
                      Login
                    </Link>
                }
                
          </div>
          {/* <Link
            to="#"
            className="site-menu-toggle js-menu-toggle d-inline-block d-xl-none mt-lg-2 ml-3"
          >
            <span className="icon-menu h3 m-0 p-0 mt-2" />
          </Link> */}
        </div>
      </div>
    </div>
  </header>
</>
    );
}
export default Admin_Header