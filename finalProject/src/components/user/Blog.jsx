import { Link } from "react-router-dom"

function Blog(){
    return(
<>


<>
  <section
    className="section-hero overlay inner-page bg-image"
    style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
    id="home-section"
  >
    <div className="container">
      <div className="row">
        <div className="col-md-7">
          <h1 className="text-white font-weight-bold">Our Blog</h1>
          <div className="custom-breadcrumbs">
            <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
            <span className="text-white">
              <strong>About Us</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="site-section">
    <div className="container">
      <div className="row mb-5">
        <div className="col-md-6 col-lg-4 mb-5">
          <Link to="blog-single.html">
            <img
              src="images/sq_img_1.jpg"
              alt="Image"
              className="img-fluid rounded mb-4"
            />
          </Link>
          <h3>
            <Link to="blog-single.html" className="text-black">
              7 Factors for Choosing Between Two Jobs
            </Link>
          </h3>
          <div>
            April 15, 2019 <span className="mx-2">|</span>{" "}
            <Link to="#">2 Comments</Link>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 mb-5">
          <Link to="blog-single.html">
            <img
              src="images/sq_img_2.jpg"
              alt="Image"
              className="img-fluid rounded mb-4"
            />
          </Link>
          <h3>
            <Link to="blog-single.html" className="text-black">
              How to Write a Creative Cover Letter
            </Link>
          </h3>
          <div>
            April 15, 2019 <span className="mx-2">|</span>{" "}
            <Link to="#">2 Comments</Link>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 mb-5">
          <Link to="blog-single.html">
            <img
              src="images/sq_img_4.jpg"
              alt="Image"
              className="img-fluid rounded mb-4"
            />
          </Link>
          <h3>
            <Link to="blog-single.html" className="text-black">
              The Right Way to Quit a Job You Started
            </Link>
          </h3>
          <div>
            April 15, 2019 <span className="mx-2">|</span>{" "}
            <Link to="#">2 Comments</Link>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 mb-5">
          <Link to="blog-single.html">
            <img
              src="images/sq_img_7.jpg"
              alt="Image"
              className="img-fluid rounded mb-4"
            />
          </Link>
          <h3>
            <Link to="blog-single.html" className="text-black">
              7 Factors for Choosing Between Two Jobs
            </Link>
          </h3>
          <div>
            April 15, 2019 <span className="mx-2">|</span>{" "}
            <Link to="#">2 Comments</Link>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 mb-5">
          <Link to="blog-single.html">
            <img
              src="images/sq_img_5.jpg"
              alt="Image"
              className="img-fluid rounded mb-4"
            />
          </Link>
          <h3>
            <Link to="blog-single.html" className="text-black">
              How to Write a Creative Cover Letter
            </Link>
          </h3>
          <div>
            April 15, 2019 <span className="mx-2">|</span>{" "}
            <Link to="#">2 Comments</Link>
          </div>
        </div>
        <div className="col-md-6 col-lg-4 mb-5">
          <Link to="blog-single.html">
            <img
              src="images/sq_img_6.jpg"
              alt="Image"
              className="img-fluid rounded mb-4"
            />
          </Link>
          <h3>
            <Link to="blog-single.html" className="text-black">
              The Right Way to Quit a Job You Started
            </Link>
          </h3>
          <div>
            April 15, 2019 <span className="mx-2">|</span>{" "}
            <Link to="#">2 Comments</Link>
          </div>
        </div>
      </div>
      <div className="row pagination-wrap mt-5">
        <div className="col-md-12 text-center ">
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
</>

</>
    )
}
export default Blog