import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { FaReact } from "react-icons/fa";
import { IoLogoFirebase } from "react-icons/io5";
import { FaBootstrap } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import "./Home.css"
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
        <div className="col-lg-6 mb-5 mb-lg-0" data-aos="fade-right">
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
        <div className="col-lg-6 mb-5 mb-lg-0 order-md-2" data-aos="fade-right">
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
        <div className="col-lg-5 mr-auto order-md-1  mb-5 mb-lg-0"  data-aos="fade-up">
          <h2 className="section-title mb-3">Our Vision</h2>
          <p className="lead">
           We are committed to creating a smarter and more efficient placement ecosystem that helps students achieve their career goals and enables recruiters to discover talented candidates.By combining technology with an intuitive user experience,our platform makes recruitment faster,more organized,and accessible for everyone involved in the placement process.
          </p>
          
        </div>
      </div>
    </div>
  </section>
  <section className="site-section bg-light">
  <div className="container">

    <div className="row mb-5">
      <div className="col-12 text-center" data-aos="fade-up">
        <h2 className="section-title">Our Features</h2>
        <p className="lead">
          Everything you need for a smooth placement experience.
        </p>
      </div>
    </div>

    <div className="row">

      <div className="col-md-4 mb-4" data-aos="zoom-in">
        <div className="feature-card text-center p-4">
          <span className="icon-file-text feature-icon"></span>
          <h4 className="mt-3">Resume Upload</h4>
          <p>
            Upload and manage your professional resume securely.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4" data-aos="zoom-in" data-aos-delay="100">
        <div className="feature-card text-center p-4">
          <span className="icon-briefcase feature-icon"></span>
          <h4 className="mt-3">Apply for Jobs</h4>
          <p>
            Apply for multiple job opportunities with a single click.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4" data-aos="zoom-in" data-aos-delay="200">
        <div className="feature-card text-center p-4">
          <span className="icon-bell feature-icon"></span>
          <h4 className="mt-3">Notifications</h4>
          <p>
            Receive interview schedules and placement updates instantly.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4" data-aos="zoom-in">
        <div className="feature-card text-center p-4">
          <span className="icon-user feature-icon"></span>
          <h4 className="mt-3">Student Dashboard</h4>
          <p>
            Track applications, resumes, and placement progress easily.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4" data-aos="zoom-in" data-aos-delay="100">
        <div className="feature-card text-center p-4">
          <span className="icon-building feature-icon"></span>
          <h4 className="mt-3">Company Panel</h4>
          <p>
            Recruiters can post jobs and manage applicants efficiently.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4" data-aos="zoom-in" data-aos-delay="200">
        <div className="feature-card text-center p-4">
          <span className="icon-check-circle feature-icon"></span>
          <h4 className="mt-3">Placement Results</h4>
          <p>
            View interview results and final placement status in one place.
          </p>
        </div>
      </div>

    </div>

  </div>
</section>
<section className="site-section">
  <div className="container">

    <div className="row mb-5">
      <div className="col-12 text-center" data-aos="fade-up">
        <h2 className="section-title">Placement Process</h2>
        <p className="lead">
          Follow these simple steps to start your placement journey.
        </p>
      </div>
    </div>

    <div className="row text-center">

      <div className="col-md-2 col-6 mb-4" data-aos="fade-up">
        <div className="process-card">
          <div className="process-circle">1</div>
          <h5>Register</h5>
          <p>Create your account.</p>
        </div>
      </div>

      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="100">
        <div className="process-card">
          <div className="process-circle">2</div>
          <h5>Upload Resume</h5>
          <p>Add your latest resume.</p>
        </div>
      </div>

      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="200">
        <div className="process-card">
          <div className="process-circle">3</div>
          <h5>Apply Jobs</h5>
          <p>Apply to your favorite companies.</p>
        </div>
      </div>

      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="300">
        <div className="process-card">
          <div className="process-circle">4</div>
          <h5>Interview</h5>
          <p>Attend the interview.</p>
        </div>
      </div>

      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="400">
        <div className="process-card">
          <div className="process-circle">5</div>
          <h5>Results</h5>
          <p>Check your interview result.</p>
        </div>
      </div>

      <div className="col-md-2 col-6 mb-4" data-aos="fade-up" data-aos-delay="500">
        <div className="process-card">
          <div className="process-circle">6</div>
          <h5>Placed</h5>
          <p>Congratulations!</p>
        </div>
      </div>

    </div>

  </div>
</section>
  <section className="site-section team-section">
  <div className="container">

    <div className="row mb-5">
      <div className="col-12 text-center" data-aos="fade-up">
        <h2 className="section-title">Meet Our Team</h2>
        <p className="lead">
          Passionate developers dedicated to building an efficient Placement Management System.
        </p>
      </div>
    </div>

    <div className="row justify-content-center">

      {/* Team Member 1 */}
      <div className="col-lg-5 col-md-6 mb-4" data-aos="fade-right">
        <div className="team-card">

          <img
            src="/images/team member.jpeg"
            alt="Tanisha"
            className="team-image"
          />

          <h3>Tanisha</h3>

          <p className="team-role">
           Software Developer
          </p>

          <p className="team-description">
           Contributed to the design, development, implementation, and testing of the Placement Management System. Worked collaboratively to build a secure, scalable, and user-friendly web application that streamlines the campus recruitment process for students, recruiters, and administrators.
          </p>

          <div className="social-icons">
            <Link to="#"><span className="icon-facebook"></span></Link>
            <Link to="#"><span className="icon-twitter"></span></Link>
            <Link to="#"><span className="icon-instagram"></span></Link>
            <Link to="#"><span className="icon-linkedin"></span></Link>
          </div>

        </div>
      </div>

      {/* Team Member 2 */}
      <div className="col-lg-5 col-md-6 mb-4" data-aos="fade-left">
        <div className="team-card">

          <img
            src="/images/team member2.jpeg"
            alt="Gagandeep Singh"
            className="team-image"
          />

          <h3>Gagandeep Singh</h3>

          <p className="team-role">
           Software Developer
          </p>

          <p className="team-description">
          Contributed to the design, development, implementation, and testing of the Placement Management System. Worked collaboratively to build a secure, scalable, and user-friendly web application that streamlines the campus recruitment process for students, recruiters, and administrators.
          </p>

          <div className="social-icons">
            <Link to="#"><span className="icon-facebook"></span></Link>
            <Link to="#"><span className="icon-twitter"></span></Link>
            <Link to="#"><span className="icon-instagram"></span></Link>
            <Link to="#"><span className="icon-linkedin"></span></Link>
          </div>

        </div>
      </div>

    </div>

  </div>
</section>
<section className="site-section bg-light">
  <div className="container">

    <div className="row mb-5">
      <div className="col-12 text-center" data-aos="fade-up">
        <h2 className="section-title">Technologies We Use</h2>
        <p className="lead">
          Modern technologies powering our Placement Management System.
        </p>
      </div>
    </div>

    <div className="row justify-content-center">

      <div className="col-lg-2 col-md-3 col-6 mb-4" data-aos="zoom-in">
        <div className="tech-card">
         <FaReact className="tech-icon react" />
          <h5>React</h5>
        </div>
      </div>

      <div className="col-lg-2 col-md-3 col-6 mb-4" data-aos="zoom-in" data-aos-delay="100">
        <div className="tech-card">
         <IoLogoFirebase className="tech-icon firebase" />
          <h5>Firebase</h5>
        </div>
      </div>

      <div className="col-lg-2 col-md-3 col-6 mb-4" data-aos="zoom-in" data-aos-delay="200">
        <div className="tech-card">
         <FaBootstrap className="tech-icon bootstrap" />
          <h5>Bootstrap</h5>
        </div>
      </div>

      <div className="col-lg-2 col-md-3 col-6 mb-4" data-aos="zoom-in" data-aos-delay="300">
        <div className="tech-card">
         <IoLogoJavascript className="tech-icon javascript" />
          <h5>JavaScript</h5>
        </div>
      </div>

      <div className="col-lg-2 col-md-3 col-6 mb-4" data-aos="zoom-in" data-aos-delay="400">
        <div className="tech-card">
         
         <FaHtml5 className="tech-icon html5" />
          <h5>HTML5</h5>
        </div>
      </div>

      <div className="col-lg-2 col-md-3 col-6 mb-4" data-aos="zoom-in" data-aos-delay="500">
        <div className="tech-card">
         
         <FaCss3Alt className="tech-icon css" />
          <h5>CSS3</h5>
        </div>
      </div>

    </div>

  </div>
</section>
  <section className="site-section cta-section">
  <div className="container">
    <div className="row justify-content-center text-center">
      <div className="col-lg-8" data-aos="zoom-in">
        <h2 className="text-white mb-3">
          Ready to Start Your Placement Journey?
        </h2>

        <p className="text-white mb-4">
          Join our Placement Management System to explore job opportunities,
          upload your resume, and connect with leading recruiters.
        </p>

        <Link to="/register" className="btn btn-light btn-lg cta-btn mr-3">
          Register Now
        </Link>

      </div>
    </div>
  </div>
</section>
<section className="site-section bg-light">
  <div className="container">

    <div className="row mb-5">
      <div className="col-12 text-center" data-aos="fade-up">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="lead">
          Find answers to some common questions about our Placement Management System.
        </p>
      </div>
    </div>

    <div className="accordion" id="faqAccordion">

      <div className="card faq-card">
        <div className="card-header" id="headingOne">
          <button
            className="btn btn-link btn-block text-left"
            type="button"
            data-toggle="collapse"
            data-target="#collapseOne"
          >
            How can students apply for jobs?
          </button>
        </div>

        <div
          id="collapseOne"
          className="collapse show"
          data-parent="#faqAccordion"
        >
          <div className="card-body">
            Students can upload their resume, browse available jobs, and apply directly through the platform.
          </div>
        </div>
      </div>

      <div className="card faq-card">
        <div className="card-header">
          <button
            className="btn btn-link btn-block text-left collapsed"
            type="button"
            data-toggle="collapse"
            data-target="#collapseTwo"
          >
            Can companies manage applications?
          </button>
        </div>

        <div
          id="collapseTwo"
          className="collapse"
          data-parent="#faqAccordion"
        >
          <div className="card-body">
            Yes. Companies can post jobs, review applications, schedule interviews, and publish results.
          </div>
        </div>
      </div>

      <div className="card faq-card">
        <div className="card-header">
          <button
            className="btn btn-link btn-block text-left collapsed"
            type="button"
            data-toggle="collapse"
            data-target="#collapseThree"
          >
            Is my data secure?
          </button>
        </div>

        <div
          id="collapseThree"
          className="collapse"
          data-parent="#faqAccordion"
        >
          <div className="card-body">
            Yes. The system uses Firebase Authentication and Firestore to securely manage user accounts and data.
          </div>
        </div>
      </div>

      <div className="card faq-card">
        <div className="card-header">
          <button
            className="btn btn-link btn-block text-left collapsed"
            type="button"
            data-toggle="collapse"
            data-target="#collapseFour"
          >
            How are placement results shared?
          </button>
        </div>

        <div
          id="collapseFour"
          className="collapse"
          data-parent="#faqAccordion"
        >
          <div className="card-body">
            Placement results are published by companies and are available for students to view in their dashboard.
          </div>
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