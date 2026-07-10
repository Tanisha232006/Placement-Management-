import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      title: "Student Portal",
      icon: "bi-person-circle",
      description:
        "Manage profiles, upload resumes, and apply for jobs with ease.",
    },
    {
      title: "Job Opportunities",
      icon: "bi-briefcase-fill",
      description:
        "Explore and apply for the latest placement drives and internships.",
    },
    {
      title: "Recruiter Dashboard",
      icon: "bi-building",
      description:
        "Post jobs, review applications, and shortlist candidates efficiently.",
    },
    {
      title: "Interview Management",
      icon: "bi-calendar-check-fill",
      description:
        "Schedule interviews and keep candidates updated throughout the hiring process.",
    },
    {
      title: "Placement Analytics",
      icon: "bi-bar-chart-fill",
      description:
        "Track placement records and monitor recruitment performance.",
    },
    {
      title: "Secure Access",
      icon: "bi-shield-lock-fill",
      description:
        "Role-based authentication for students, recruiters, and administrators.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white fw-bold">Our Services</h1>

              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-white fw-bold">Services</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Cards */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {services.map((service, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="card shadow border-0 h-100 text-center p-4 service-card">
                  <div className="card-body">
                    <div className="icon-box mb-3">
                      <i
                        className={`bi ${service.icon}`}
                        style={{
                          fontSize: "55px",
                          color: "#0d6efd",
                        }}
                      ></i>
                    </div>

                    <h4 className="fw-bold mb-3">{service.title}</h4>

                    <p className="text-muted">
                      {service.description}
                    </p>

                    <Link
                      to="/service-single"
                      className="btn btn-primary mt-2"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;