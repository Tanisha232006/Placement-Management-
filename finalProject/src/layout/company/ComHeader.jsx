import React from 'react'
import { Link } from 'react-router-dom'

function ComHeader() {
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
          <Link to="/">Dashboard</Link>
        </div>
        <nav className="mx-auto site-navigation">
          <ul className="site-menu js-clone-nav d-none d-xl-block ml-0 pl-0">
            {/* <li>
              <Link to="/Admin_Home" className="nav-link active">
                Home
              </Link>
            </li> */}
            {/* <li>
              <Link to="/about">About</Link>
            </li> */}
            <li className="view">
              <Link to="/admin/managecategory"> View Category</Link>
            
            </li>
            
            <li className="has-children">
              <Link to="/pages">Jobs</Link>
              <ul className="dropdown">
                <li>
                  <Link to="/company/addjobs">Add Jobs</Link>
                </li>
                <li>
                  <Link to="">Manage Jobs</Link>
                </li>
                
              </ul>
            </li>
            <li>
              <Link to="/company/viewapplication">View Applications</Link>
            </li>
            {/* <li>
              <Link to="/contact">Schedule Interview</Link>
            </li> */}
            <li className="has-children">
              <Link to="/pages">Results</Link>
              <ul className="dropdown">
                <li>

                  <Link to="/company/addresult">Add Result</Link>
                </li>
                <li>
                  <Link to="/company/manageresults">Manage Result</Link>
                  </li>
              
                
              </ul>
              
            </li>
            
            {/* <li className="d-lg-none">
              <Link to="/Postajob">
                <span className="mr-2">+</span> Post a Job
              </Link>
            </li>
            <li className="d-lg-none">
              <Link to="/Login">Log Out</Link>
            </li> */}
          </ul>
        </nav>
        <div className="right-cta-menu  text-right d-flex aligin-items-center col-6">
          <div className="ml-auto text-white">
            <Link
              to="/company/contactadmin"
              className="btn btn-primary border-width-2 d-none d-lg-inline-block " 
            >
              <span className="mr-2 " />
              Contact Admin
            </Link> 
             <Link
              to="/Login"
              className="btn btn-primary border-width-2 d-none d-lg-inline-block mx-1"
            >
              <span className="mr-2 icon-lock_outline" />
              Log Out
            </Link>


           {/* <div className="dropdown">
             <button  className="btn border-0 p-0"
        data-bs-toggle="dropdown">
             <img src="./public/images/logo2.png" alt=" profile" width="40"
            height="40" className="rounded-circle"  ></img>

             </button>


           </div> */}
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
  )
}

export default ComHeader
