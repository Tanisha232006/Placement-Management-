import { Link } from "react-router-dom"

function Gallery(){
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
          <h1 className="text-white font-weight-bold">Gallery</h1>
          <div className="custom-breadcrumbs">
            <Link to="index.html">Home</Link> <span className="mx-2 slash">/</span>
            <span className="text-white">
              <strong>Gallery</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="site-section" id="next-section">
    <div className="container">
      <div className="row">
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_1.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_1.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_2.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_2.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_3.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_3.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_4.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_4.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_5.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_5.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_6.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_6.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-6 item">
          <Link
            to="images/sq_img_11.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_11.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-6 item">
          <Link
            to="images/sq_img_2.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_2.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_7.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_7.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_8.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_8.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_9.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_9.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_10.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_10.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_11.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_11.jpg" />
          </Link>
        </div>
        <div className="col-md-6 col-lg-4 item">
          <Link
            to="images/sq_img_12.jpg"
            className="item-wrap fancybox"
            data-fancybox="gallery2"
          >
            <span className="icon-search2" />
            <img className="img-fluid" src="images/sq_img_12.jpg" />
          </Link>
        </div>
      </div>
    </div>
  </section>
</>

</>


    )
}
export default Gallery