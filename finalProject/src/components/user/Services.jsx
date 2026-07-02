import { Link } from "react-router-dom"

function Services(){
    return(
        <>
        
  <section
    className="section-hero overlay inner-page bg-image"
    style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
    id="home-section"
  >
    <div className="container">
      <div className="row">
        <div className="col-md-7">
          <h1 className="text-white font-weight-bold">Our Services</h1>
       
          <div className="custom-breadcrumbs">
            <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
            <span className="text-white">
              <strong> Services</strong>
            </span>
            
          </div>
        </div>
      </div>
    </div>
  </section>
  <section
    className="site-section services-section bg-light block__62849"
    id="next-section"
  >
    <div className="container">
      <div className="row">
        <div className="col-6 col-md-6 col-lg-4 mb-4 mb-lg-5">
          <Link
            to="service-single.html"
            className="block__16443 text-center d-block"
          >
            <span className="custom-icon mx-auto">
              
              <span className=" d-block pt-3" >
                <i className="bi h2  text-light bi-lock-fill"></i>
              </span>
            </span>
            <h3>Student Portal </h3>
            <p>
             Manage Profiles,upload resumes,and apply for jobs with ease.
            </p>
          </Link>
        </div>
        <div className="col-6 col-md-6 col-lg-4 mb-4 mb-lg-5">
          <Link
            to="service-single.html"
            className="block__16443 text-center d-block"
          >
            <span className="custom-icon mx-auto">
              <span className="icon-trophy d-block" />
            </span>
            <h3>Job Oppurtunities</h3>
            <p>
              Explore and apply for the latest placement drives and internships.
            </p>
          </Link>
        </div>
        <div className="col-6 col-md-6 col-lg-4 mb-4 mb-lg-5">
          <Link
            to="service-single.html"
            className="block__16443 text-center d-block"
          >
            <span className="custom-icon mx-auto">
              <span className="icon-laptop d-block" />
            </span>
            <h3>Recruiter Dashboard</h3>
            <p>
              Post Jobs,review applications,and shortlist candidates efficiently.
            </p>
          </Link>
        </div>
        <div className="col-6 col-md-6 col-lg-4 mb-4 mb-lg-5">
          <Link
            to="service-single.html"
            className="block__16443 text-center d-block"
          >
            <span className="custom-icon mx-auto">
              <span className="icon-search d-block" />
            </span>
            <h3>Interview Management</h3>
            <p>
              Schedule Interviews and keep candidates updated throughout the hiring process.
            </p>
          </Link>
        </div>
        <div className="col-6 col-md-6 col-lg-4 mb-4 mb-lg-5">
          <Link
            to="service-single.html"
            className="block__16443 text-center d-block"
          >
            <span className="custom-icon mx-auto">
              <span className="icon-paper-plane d-block" />
            </span>
            <h3>Placement Analytics</h3>
            <p>
             Track Placement records and monitor recruitment performance.
            </p>
          </Link>
        </div>
        <div className="col-6 col-md-6 col-lg-4 mb-4 mb-lg-5">
          <Link
            to="service-single.html"
            className="block__16443 text-center d-block"
          >
            <span className="custom-icon mx-auto">
              <span className="icon-plug d-block" />
            </span>
            <h3>Secure Access</h3>
            <p className="d-sm-block">
             Role-based authentication for students,recruiters,and administrators.
            </p>
          </Link>
        </div>
      </div>
    </div>
  </section>
</>

        
        
    
    );
}
export default Services