import { Link } from "react-router-dom";

function Blog() {
  const blogs = [
    {
      image: "images/sq_img_1.jpg",
      title: "7 Tips to Crack Campus Placements",
      date: "10 July 2026",
      desc: "Learn how to prepare for aptitude tests, coding rounds, and HR interviews.",
    },
    {
      image: "images/sq_img_2.jpg",
      title: "How to Build an ATS-Friendly Resume",
      date: "8 July 2026",
      desc: "Create a professional resume that increases your chances of getting shortlisted.",
    },
    {
      image: "images/sq_img_4.jpg",
      title: "Top Interview Questions",
      date: "5 July 2026",
      desc: "Prepare confidently with the most frequently asked technical and HR questions.",
    },
    {
      image: "images/sq_img_5.jpg",
      title: "Internship vs Full-Time Job",
      date: "2 July 2026",
      desc: "Understand the differences and choose the right career path.",
    },
    {
      image: "images/sq_img_6.jpg",
      title: "Communication Skills",
      date: "30 June 2026",
      desc: "Improve your communication and presentation skills for interviews.",
    },
    {
      image: "images/sq_img_7.jpg",
      title: "Career Growth Tips",
      date: "28 June 2026",
      desc: "Discover practical strategies to grow your career after placement.",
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
              <h1 className="text-white fw-bold">Our Blog</h1>

              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-white fw-bold">Blog</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Cards */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {blogs.map((blog, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="card blog-card h-100 shadow border-0">

                  <div className="overflow-hidden">
                    <img
                      src={blog.image}
                      className="card-img-top blog-img"
                      alt={blog.title}
                    />
                  </div>

                  <div className="card-body">
                    <small className="text-primary fw-bold">
                      {blog.date}
                    </small>

                    <h4 className="mt-2">{blog.title}</h4>

                    <p className="text-muted">
                      {blog.desc}
                    </p>

                    <Link
                      to="/blog-single"
                      className="btn btn-outline-primary"
                    >
                      Read More →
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

export default Blog;