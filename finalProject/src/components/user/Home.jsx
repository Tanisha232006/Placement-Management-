import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AuthServices from "../../services/AuthServices";

import { gsap } from "gsap";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(TextPlugin);
function Home(){
const [name, setName] = useState("");
  let isLogin = AuthServices.getIsLogin()

 useEffect(() => {
    const studentName = localStorage.getItem("FullName");
    setName(studentName);
  }, []);
    useEffect(() => {
    gsap.to(".target", {
      duration: 2,
      text: {
        value: "Welcome to Placement Management System"
      },
      ease: "none"
    });
  }, []);

    return(

<>
  

    {/* HOME */}
    <section
      className="home-section section-hero overlay bg-image"
      style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
      id="home-section"
    >
      <div className="container">
        <div className="row align-items-center justify-content-center">
          <div className="col-md-12">
            <div className="mb-5 text-center">
              
              { isLogin&&(<h2 className="text-white">Welcome,<span style={{
      background: "linear-gradient(to right, #11998e, #38ef7d)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      fontWeight: "bold",
      fontSize: "34px"
    }}>{name}</span>  </h2>)}
             <h1 className="text-white font-weight-bold">
                Launch Your Career with Confidence
              </h1>
              <p>
                A smart platform that connects students, recruiters, and administrators for a seamless placement experience
              </p>
            </div>
            {/* <form method="post" className="search-jobs-form">
              <div className="row mb-5">
                <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-4 mb-lg-0">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Job title, Company..."
                  />
                </div>
                <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-4 mb-lg-0">
                  <select
                    className="selectpicker"
                    data-style="btn-white btn-lg"
                    data-width="100%"
                    data-live-search="true"
                    title="Select Region"
                  >
                    <option>Anywhere</option>
                    <option>San Francisco</option>
                    <option>Palo Alto</option>
                    <option>New York</option>
                    <option>Manhattan</option>
                    <option>Ontario</option>
                    <option>Toronto</option>
                    <option>Kansas</option>
                    <option>Mountain View</option>
                  </select>
                </div>
                <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-4 mb-lg-0">
                  <select
                    className="selectpicker"
                    data-style="btn-white btn-lg"
                    data-width="100%"
                    data-live-search="true"
                    title="Select Job Type"
                  >
                    <option>Part Time</option>
                    <option>Full Time</option>
                  </select>
                </div>
                <div className="col-12 col-sm-6 col-md-6 col-lg-3 mb-4 mb-lg-0">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg btn-block text-white btn-search"
                  >
                    <span className="icon-search icon mr-2" />
                    Search Job
                  </button>
                </div>
              </div>
              <div className="row">
                <div className="col-md-12 popular-keywords">
                  <h3>Trending Keywords:</h3>
                  <ul className="keywords list-unstyled m-0 p-0">
                    <li>
                      <Link to="#" className="">
                        UI Designer
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="">
                        Python
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="">
                        Developer
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </form> */}
          </div>
        </div>
      </div>
      <Link to="#next" className="scroll-button smoothscroll">
        <span className=" icon-keyboard_arrow_down" />
      </Link>
    </section>
    {/* <section
      className="py-5 bg-image overlay-primary fixed overlay"
      id="next"
      style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
    >
      <div className="container">
        <div className="row mb-5 justify-content-center">
          <div className="col-md-7 text-center">
            <h2 className="section-title mb-2 text-white">
              JobBoard Site Stats
            </h2>
            <p className="lead text-white">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
              unde officiis recusandae sequi excepturi corrupti.
            </p>
          </div>
        </div>
        <div className="row pb-0 block__19738 section-counter">
          <div className="col-6 col-md-6 col-lg-3 mb-5 mb-lg-0">
            <div className="d-flex align-items-center justify-content-center mb-2">
              <strong className="number" data-number={1930}>
                0
              </strong>
            </div>
            <span className="caption">Candidates</span>
          </div>
          <div className="col-6 col-md-6 col-lg-3 mb-5 mb-lg-0">
            <div className="d-flex align-items-center justify-content-center mb-2">
              <strong className="number" data-number={54}>
                0
              </strong>
            </div>
            <span className="caption">Jobs Posted</span>
          </div>
          <div className="col-6 col-md-6 col-lg-3 mb-5 mb-lg-0">
            <div className="d-flex align-items-center justify-content-center mb-2">
              <strong className="number" data-number={120}>
                0
              </strong>
            </div>
            <span className="caption">Jobs Filled</span>
          </div>
          <div className="col-6 col-md-6 col-lg-3 mb-5 mb-lg-0">
            <div className="d-flex align-items-center justify-content-center mb-2">
              <strong className="number" data-number={550}>
                0
              </strong>
            </div>
            <span className="caption">Companies</span>
          </div>
        </div>
      </div>
    </section> */}
    <section className="site-section">
      <div className="container">
        <div className="row mb-5 justify-content-center">
          <div className="col-md-7 text-center">
            <h2 className="section-title mb-2">43,167 Job Listed</h2>
          </div>
        </div>
        <ul className="job-listings mb-5">
          <li className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center">
            <Link to="job-single.html" />
            <div className="job-listing-logo">
              <img
                src="images/job_logo_1.jpg"
                alt="Free Website Template by Free-Template.co"
                className="img-fluid"
              />
            </div>
            <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
              <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                <h2>Product Designer</h2>
                <strong>Adidas</strong>
              </div>
              <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                <span className="icon-room" /> New York, New York
              </div>
              <div className="job-listing-meta">
                <span className="badge badge-danger">Part Time</span>
              </div>
            </div>
          </li>
          <li className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center">
            <Link to="job-single.html" />
            <div className="job-listing-logo">
              <img
                src="images/job_logo_2.jpg"
                alt="Free Website Template by Free-Template.co"
                className="img-fluid"
              />
            </div>
            <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
              <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                <h2>Digital Marketing Director</h2>
                <strong>Sprint</strong>
              </div>
              <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                <span className="icon-room" /> Overland Park, Kansas
              </div>
              <div className="job-listing-meta">
                <span className="badge badge-success">Full Time</span>
              </div>
            </div>
          </li>
          <li className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center">
            <Link to="job-single.html" />
            <div className="job-listing-logo">
              <img
                src="images/job_logo_3.jpg"
                alt="Free Website Template by Free-Template.co"
                className="img-fluid"
              />
            </div>
            <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
              <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                <h2>Back-end Engineer (Python)</h2>
                <strong>Amazon</strong>
              </div>
              <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                <span className="icon-room" /> Overland Park, Kansas
              </div>
              <div className="job-listing-meta">
                <span className="badge badge-success">Full Time</span>
              </div>
            </div>
          </li>
          <li className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center">
            <Link to="job-single.html" />
            <div className="job-listing-logo">
              <img
                src="images/job_logo_4.jpg"
                alt="Free Website Template by Free-Template.co"
                className="img-fluid"
              />
            </div>
            <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
              <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                <h2>Senior Art Director</h2>
                <strong>Microsoft</strong>
              </div>
              <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                <span className="icon-room" /> Anywhere
              </div>
              <div className="job-listing-meta">
                <span className="badge badge-success">Full Time</span>
              </div>
            </div>
          </li>
          <li className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center">
            <Link to="job-single.html" />
            <div className="job-listing-logo">
              <img
                src="images/job_logo_5.jpg"
                alt="Free Website Template by Free-Template.co"
                className="img-fluid"
              />
            </div>
            <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
              <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                <h2>Product Designer</h2>
                <strong>Puma</strong>
              </div>
              <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                <span className="icon-room" /> San Mateo, CA
              </div>
              <div className="job-listing-meta">
                <span className="badge badge-success">Full Time</span>
              </div>
            </div>
          </li>
          <li className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center">
            <Link to="job-single.html" />
            <div className="job-listing-logo">
              <img
                src="images/job_logo_1.jpg"
                alt="Free Website Template by Free-Template.co"
                className="img-fluid"
              />
            </div>
            <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
              <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                <h2>Product Designer</h2>
                <strong>Adidas</strong>
              </div>
              <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                <span className="icon-room" /> New York, New York
              </div>
              <div className="job-listing-meta">
                <span className="badge badge-danger">Part Time</span>
              </div>
            </div>
          </li>
          <li className="job-listing d-block d-sm-flex pb-3 pb-sm-0 align-items-center">
            <Link to="job-single.html" />
            <div className="job-listing-logo">
              <img
                src="images/job_logo_2.jpg"
                alt="Free Website Template by Free-Template.co"
                className="img-fluid"
              />
            </div>
            <div className="job-listing-about d-sm-flex custom-width w-100 justify-content-between mx-4">
              <div className="job-listing-position custom-width w-50 mb-3 mb-sm-0">
                <h2>Digital Marketing Director</h2>
                <strong>Sprint</strong>
              </div>
              <div className="job-listing-location mb-3 mb-sm-0 custom-width w-25">
                <span className="icon-room" /> Overland Park, Kansas
              </div>
              <div className="job-listing-meta">
                <span className="badge badge-success">Full Time</span>
              </div>
            </div>
          </li>
        </ul>
        <div className="row pagination-wrap">
          <div className="col-md-6 text-center text-md-left mb-4 mb-md-0">
            <span>Showing 1-7 Of 43,167 Jobs</span>
          </div>
          <div className="col-md-6 text-center text-md-right">
            <div className="custom-pagination ml-auto">
              <Link to="#" className="prev">
                Prev
              </Link>
              <div className="d-inline-block">
                <Link to="#" className="active">
                  1
                </Link>
                <Link to="#">2</Link>
                <Link to="#">3</Link>
                <Link to="#">4</Link>
              </div>
              <Link to="#" className="next">
                Next
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section
      className="py-5 bg-image overlay-primary fixed overlay"
      style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-8">
            <h2 className="text-white">Looking For A Job?</h2>
            <p className="mb-0 text-white lead">
              Lorem ipsum dolor sit amet consectetur adipisicing elit tempora
              adipisci impedit.
            </p>
          </div>
          <div className="col-md-3 ml-auto">
            <Link to="register" className="btn btn-warning btn-block btn-lg">
              Register
            </Link>
          </div>
        </div>
      </div>
    </section>
    <section className="site-section py-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 text-center mt-4 mb-5">
            <div className="row justify-content-center">
              <div className="col-md-7">
                <h2 className="section-title mb-2">Company We've Helped</h2>
                <p className="lead">
                  Porro error reiciendis commodi beatae omnis similique
                  voluptate rerum ipsam fugit mollitia ipsum facilis expedita
                  tempora suscipit iste
                </p>
              </div>
            </div>
          </div>
          <div className="col-6 col-lg-3 col-md-6 text-center">
            <img
              src="images/logo_mailchimp.svg"
              alt="Image"
              className="img-fluid logo-1"
            />
          </div>
          <div className="col-6 col-lg-3 col-md-6 text-center">
            <img
              src="images/logo_paypal.svg"
              alt="Image"
              className="img-fluid logo-2"
            />
          </div>
          <div className="col-6 col-lg-3 col-md-6 text-center">
            <img
              src="images/logo_stripe.svg"
              alt="Image"
              className="img-fluid logo-3"
            />
          </div>
          <div className="col-6 col-lg-3 col-md-6 text-center">
            <img
              src="images/logo_visa.svg"
              alt="Image"
              className="img-fluid logo-4"
            />
          </div>
          <div className="col-6 col-lg-3 col-md-6 text-center">
            <img
              src="images/logo_apple.svg"
              alt="Image"
              className="img-fluid logo-5"
            />
          </div>
          <div className="col-6 col-lg-3 col-md-6 text-center">
            <img
              src="images/logo_tinder.svg"
              alt="Image"
              className="img-fluid logo-6"
            />
          </div>
          <div className="col-6 col-lg-3 col-md-6 text-center">
            <img
              src="images/logo_sony.svg"
              alt="Image"
              className="img-fluid logo-7"
            />
          </div>
          <div className="col-6 col-lg-3 col-md-6 text-center">
            <img
              src="images/logo_airbnb.svg"
              alt="Image"
              className="img-fluid logo-8"
            />
          </div>
        </div>
      </div>
    </section>
    <section className="bg-light pt-5 testimony-full">
      <div className="owl-carousel single-carousel">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 align-self-center text-center text-lg-left">
              <blockquote>
                <p>
                  “Soluta quasi cum delectus eum facilis recusandae nesciunt
                  molestias accusantium libero dolores repellat id in dolorem
                  laborum ad modi qui at quas dolorum voluptatem voluptatum
                  repudiandae.”
                </p>
                <p>
                  <cite> — Corey Woods, @Dribbble</cite>
                </p>
              </blockquote>
            </div>
            <div className="col-lg-6 align-self-end text-center text-lg-right">
              <img
                src="images/person_transparent_2.png"
                alt="Image"
                className="img-fluid mb-0"
              />
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-6 align-self-center text-center text-lg-left">
              <blockquote>
                <p>
                  “Soluta quasi cum delectus eum facilis recusandae nesciunt
                  molestias accusantium libero dolores repellat id in dolorem
                  laborum ad modi qui at quas dolorum voluptatem voluptatum
                  repudiandae.”
                </p>
                <p>
                  <cite> — Chris Peters, @Google</cite>
                </p>
              </blockquote>
            </div>
            <div className="col-lg-6 align-self-end text-center text-lg-right">
              <img
                src="images/person_transparent.png"
                alt="Image"
                className="img-fluid mb-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* <section
      className="pt-5 bg-image overlay-primary fixed overlay"
      style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-6 align-self-center text-center text-md-left mb-5 mb-md-0">
            <h2 className="text-white">Get The Mobile Apps</h2>
            <p className="mb-5 lead text-white">
              Lorem ipsum dolor sit amet consectetur adipisicing elit tempora
              adipisci impedit.
            </p>
            <p className="mb-0">
              <Link to="#" className="btn btn-dark btn-md px-4 border-width-2">
                <span className="icon-apple mr-3" />
                App Store
              </Link>
              <Link to="#" className="btn btn-dark btn-md px-4 border-width-2">
                <span className="icon-android mr-3" />
                Play Store
              </Link>
            </p>
          </div>
          <div className="col-md-6 ml-auto align-self-end">
            <img
              src="images/apps.png"
              alt="Free Website Template by Free-Template.co"
              className="img-fluid"
            />
          </div>
        </div>
      </div>
    </section> */}
    
  
</>




    );
}
export default Home