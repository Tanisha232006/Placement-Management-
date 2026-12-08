import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer student-footer">
      <a href="#top" className="smoothscroll scroll-top" aria-label="Scroll to top">
        <span className="icon-keyboard_arrow_up" />
      </a>
      <div className="container">
        <div className="row mb-4">
          <div className="col-6 col-md-3 mb-4 mb-md-0">
            <h3>Opportunities</h3>
            <ul className="list-unstyled">
              <li>
                <Link to="/view-jobs">Browse All Jobs</Link>
              </li>
              <li>
                <Link to="/view-category">Job Categories</Link>
              </li>
              <li>
                <Link to="/saved-jobs">Saved Jobs</Link>
              </li>
              <li>
                <Link to="/results">Placement Results</Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-md-3 mb-4 mb-md-0">
            <h3>Career Tools</h3>
            <ul className="list-unstyled">
              <li>
                <Link to="/createresume">Resume Builder</Link>
              </li>
              <li>
                <Link to="/uploadresume">Upload Resume</Link>
              </li>
              <li>
                <Link to="/my-resumes">My Resumes</Link>
              </li>
              <li>
                <Link to="/myapplications">My Applications</Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-md-3 mb-4 mb-md-0">
            <h3>Platform</h3>
            <ul className="list-unstyled">
              <li>
                <Link to="/about">About Campus Portal</Link>
              </li>
              <li>
                <Link to="/faq">FAQs</Link>
              </li>
              <li>
                <Link to="/contact">Contact Placement Cell</Link>
              </li>
              <li>
                <Link to="/login">Portal Login</Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-md-3 mb-4 mb-md-0">
            <h3>Connect With Us</h3>
            <div className="footer-social">
              <Link to="#" aria-label="Facebook">
                <span className="icon-facebook" />
              </Link>
              <Link to="#" aria-label="Twitter">
                <span className="icon-twitter" />
              </Link>
              <Link to="#" aria-label="Instagram">
                <span className="icon-instagram" />
              </Link>
              <Link to="#" aria-label="LinkedIn">
                <span className="icon-linkedin" />
              </Link>
            </div>
          </div>
        </div>

        <div className="row text-center">
          <div className="col-12">
            <p className="copyright mb-0">
              <small>
                &copy; {year} CampusConnect Placement Management System &middot; Student Career Portal
              </small>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
