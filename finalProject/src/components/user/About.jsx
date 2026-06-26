import { Link } from "react-router-dom"

function About(){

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
            The Easiest Way To Get Your Dream Job
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Cupiditate, quas fugit ex!
          </p>
        </div>
        <form method="post" className="search-jobs-form">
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
        </form>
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
         <Link
            data-fancybox=""
            data-ratio={2}
            to="https://vimeo.com/317571768"
            className="block__96788"
          >
            <span className="play-icon">
              <span className="icon-play" />
            </span>
            <img
              src="images/sq_img_6.jpg"
              alt="Image"
              className="img-fluid img-shadow"
            />
         </Link>
        </div>
        <div className="col-lg-5 ml-auto">
          <h2 className="section-title mb-3">
            JobBoard For Freelancers, Web Developers
          </h2>
          <p className="lead">
            Eveniet voluptatibus voluptates suscipit minima, cum voluptatum ut
            dolor, sed facere corporis qui, ea quisquam quis odit minus nulla
            vitae. Sit, voluptatem.
          </p>
          <p>
            Ipsum harum assumenda in eum vel eveniet numquam, cumque vero vitae
            enim cupiditate deserunt eligendi officia modi consectetur. Expedita
            tempora quos nobis earum hic ex asperiores quisquam optio nostrum
            sit!
          </p>
        </div>
      </div>
    </div>
  </section>
  <section className="site-section pt-0">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6 mb-5 mb-lg-0 order-md-2">
         <Link
            data-fancybox=""
            data-ratio={2}
            to="https://vimeo.com/317571768"
            className="block__96788"
          >
            <span className="play-icon">
              <span className="icon-play" />
            </span>
            <img
              src="images/sq_img_8.jpg"
              alt="Image"
              className="img-fluid img-shadow"
            />
         </Link>
        </div>
        <div className="col-lg-5 mr-auto order-md-1  mb-5 mb-lg-0">
          <h2 className="section-title mb-3">JobBoard For Workers</h2>
          <p className="lead">
            Eveniet voluptatibus voluptates suscipit minima, cum voluptatum ut
            dolor, sed facere corporis qui, ea quisquam quis odit minus nulla
            vitae. Sit, voluptatem.
          </p>
          <p>
            Ipsum harum assumenda in eum vel eveniet numquam, cumque vero vitae
            enim cupiditate deserunt eligendi officia modi consectetur. Expedita
            tempora quos nobis earum hic ex asperiores quisquam optio nostrum
            sit!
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
            src="images/person_6.jpg"
            alt="Image"
            className="img-fluid mb-4 rounded"
          />
        </div>
        <div className="col-md-6">
          <h3>Elisabeth Smith</h3>
          <p className="text-muted">Creative Director</p>
          <p>
            Soluta quasi cum delectus eum facilis recusandae nesciunt molestias
            accusantium libero dolores repellat id in dolorem laborum ad modi
            qui at quas dolorum voluptatem voluptatum repudiandae voluptatibus
            ut? Ex vel ad explicabo iure ipsa possimus consectetur neque rem
            molestiae eligendi velit?.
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
            src="images/person_5.jpg"
            alt="Image"
            className="img-fluid mb-4 rounded"
          />
        </div>
        <div className="col-md-6">
          <h3>Chintan Patel</h3>
          <p className="text-muted">Creative Director</p>
          <p>
            Soluta quasi cum delectus eum facilis recusandae nesciunt molestias
            accusantium libero dolores repellat id in dolorem laborum ad modi
            qui at quas dolorum voluptatem voluptatum repudiandae voluptatibus
            ut? Ex vel ad explicabo iure ipsa possimus consectetur neque rem
            molestiae eligendi velit?.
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