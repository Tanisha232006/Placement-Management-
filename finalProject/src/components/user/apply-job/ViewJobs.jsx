import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import  "./CateJob.css"
import AddJobService from '../../../services/AddJobService';
import CategoryServices from '../../../services/CategoryServices';

function ViewJobs() {
  
      const [load, setLoad] = useState(false);
      const [Data, setData] = useState([])
  
      useEffect(() => {
          FetchData()
      }, [])
  
      const FetchData = async () => {
        //   let data = await CategoryServices.All()
        let data = await AddJobService.Show()    
  
          
          setData(data)
          setLoad(true)
      }
  
      
     FetchData()
      return (
          <>
              <section
                  className="section-hero overlay inner-page bg-image"
                  style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
                  id="home-section"
              >
                  <div className="container">
                      <div className="row">
                          <div className="col-md-7">
                              <h1 className="text-white font-weight-bold">View Jobs</h1>
                              <div className="custom-breadcrumbs">
                                  <Link to="/Admin_Home">Home</Link> <span className="mx-2 slash">/</span>
                                  <span className="text-white">
                                      <strong>View Jobs</strong>
                                  </span>
                              </div>
                          </div>
                      </div>
                  </div>
              </section>
  
              <section className="Cate-section">
                              <div className="container">
                                  <div className="row">
                                      {Data.map
                                      ((el,i) => (
                                          <div
                                              className="col-lg-4 col-md-6 mb-4"
                                              key={el.id}
                                          >
                                              <div className="card Cate-card h-100">
              
                                                  <div className="overflow-hidden">
                                                      <img
                                                          src={el.image}
                                                          alt={el.title}
                                                          className="Cate-img"
                                                      />
                                                  </div>
              
                                                  <div className="card-body text-center">
                                                      <small className="text-primary fw-bold">
                                                          {el.CreatedAt}
                                                      </small>
              
                                                      <h5 className="mt-3">
                                                          {el.title}
                                                      </h5>
              
                                                      <p>{el.description}</p>
              
                                                      <Link
                                                          to="/blog-single"
                                                          className="btn btn-outline-primary blog-btn px-4"
                                                      >
                                                         Related Jobs &rarr;
                                                      </Link>
                                                  </div>
              
                                              </div>
                                          </div>
                                      ))}
                                  </div>
              
                                  {/* Pagination */}
                                  <div className="text-center mt-5">
                                      <nav>
                                          <ul className="pagination justify-content-center">
                                              <li className="page-item">
                                                  <Link className="page-link" to="#">
                                                      Previous
                                                  </Link>
                                              </li>
              
                                              <li className="page-item active">
                                                  <Link className="page-link" to="#">
                                                      1
                                                  </Link>
                                              </li>
              
                                              <li className="page-item">
                                                  <Link className="page-link" to="#">
                                                      2
                                                  </Link>
                                              </li>
              
                                              <li className="page-item">
                                                  <Link className="page-link" to="#">
                                                      3
                                                  </Link>
                                              </li>
              
                                              <li className="page-item">
                                                  <Link className="page-link" to="#">
                                                      Next
                                                  </Link>
                                              </li>
                                          </ul>
                                      </nav>
                                  </div>
                              </div>
                          </section>
          </>
      )
}

export default ViewJobs
