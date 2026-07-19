import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
function About(){
useEffect(() => {
        AOS.init({
          duration: 1000,   
        });
      }, []);
    return(
        
<>
<>
<section
  className="section-hero home-section overlay inner-page bg-image"
  style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
  id="home-section"
>
  <div className="container">
    <div className="row align-items-center justify-content-center">
      <div className="col-md-12">
        <div className="mb-5 text-center">
          <h1 className="text-white font-weight-bold">
            About our Platform
          </h1>
          <p>
            Connecting Students with career oppurtunities through a smart,secure,and efficient placement management system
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
                  <a href="#" className="">
                    UI Designer
                  </a>
                </li>
                <li>
                  <a href="#" className="">
                    Python
                  </a>
                </li>
                <li>
                  <a href="#" className="">
                    Developer
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </form> */}
      </div>
    </div>
  </div>
  <a href="#next" className="scroll-button smoothscroll">
    <span className=" icon-keyboard_arrow_down" />
  </a>
</section>

  <section className="site-section pb-0">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6 mb-5 mb-lg-0">
         {/* <Link
            data-fancybox=""
            data-ratio={2}
            to="https://vimeo.com/317571768"
            className="block__96788"
          >
            <span className="play-icon">
              <span className="icon-play" />
            </span> */}
            <img 
              src="images/sq_img_6.jpg"
              alt="Image"
              className="img-fluid img-shadow"
            />
         {/* </Link> */}
        </div>
        <div className="col-lg-5 ml-auto" data-aos="fade-up">
          <h2 className="section-title mb-3">
          Why Choose Our Placement Management System?
          </h2>
          <p className="lead">
           Our Placement Management System is designed to simplify the campus recruitment process by connecting students,recruiters,and administrators on a single platform.Students can create profiles,upload resumes,and apply for jobs,while recruiters can post oppurtunities and manage applications efficiently.The Platform improves communication,reduces manual work,and ensure a smooth and transparent placement experience.
          </p>
          
        </div>
      </div>
    </div>
  </section>
  <section className="site-section pt-0">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6 mb-5 mb-lg-0 order-md-2">
         {/* <Link
            data-fancybox=""
            data-ratio={2}
            to="https://vimeo.com/317571768"
            className="block__96788"
          >
            <span className="play-icon">
              <span className="icon-play" />
            </span> */}
            <img
              src="images/sq_img_8.jpg"
              alt="Image"
              className="img-fluid img-shadow"
            />
         {/* </Link> */}
        </div>
        <div className="col-lg-5 mr-auto order-md-1  mb-5 mb-lg-0">
          <h2 className="section-title mb-3">Our Vision</h2>
          <p className="lead">
           We are committed to creating a smarter and more efficient placement ecosystem that helps students achieve their career goals and enables recruiters to discover talented candidates.By combining technology with an intuitive user experience,our platform makes recruitment faster,more organized,and accessible for everyone involved in the placement process.
          </p>
          
        </div>
      </div>
    </div>
  </section>
  <section className="site-section">
    <div className="container">
      <div className="row mb-5">
        <div className="col-12 text-center" data-aos="fade">
          <h2 className="section-title mb-3">Our Team</h2>
        </div>
      </div>
      <div className="row align-items-center block__69944">
        <div className="col-md-6">
          <img
            src="./public/images/team member.jpeg"
            alt="Image"
            className="img-fluid mb-4 rounded"
          />
        </div>
        <div className="col-md-6">
          <h3>Tanisha</h3>
          <p className="text-muted">Project Collaborator</p>
          <p>
           Collaborated in designing,developing,testing,and improving the Placement Management System,contributed equally to creating a secure,efficient and user-friendly platform.
          </p>
          <div className="social mt-4">
           <Link to="#">
              <span className="icon-facebook" />
           </Link>
           <Link to="#">
              <span className="icon-twitter" />
           </Link>
           <Link to="#">
              <span className="icon-instagram" />
           </Link>
           <Link to="#">
              <span className="icon-linkedin" />
           </Link>
          </div>
        </div>
        <div className="col-md-6 order-md-2 ml-md-auto">
          <img
            src="./public/images/team member2.jpeg"
            
            alt="Image"
            className="img-fluid mb-4 rounded"style={{ width: "450px", height: "450px", objectFit: "cover" }}
          />
        </div>
        <div className="col-md-6">
          <h3>Gagandeep Singh</h3>
          <p className="text-muted">Project Collaborator</p>
          <p>
           Collaborated in designing,developing,testing,and improving the Placement Management System,contributed equally to creating a secure,efficient and user-friendly platform.
          </p>
          <div className="social mt-4">
           <Link to="#">
              <span className="icon-facebook" />
           </Link>
           <Link to="#">
              <span className="icon-twitter" />
           </Link>
           <Link to="#">
              <span className="icon-instagram" />
           </Link>
           <Link to="#">
              <span className="icon-linkedin" />
           </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
</>



</>

    )
}
export default About