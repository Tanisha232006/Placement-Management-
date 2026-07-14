import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import  "./CateJob.css"
import AddJobService from '../../../services/AddJobService';
import CategoryServices from '../../../services/CategoryServices';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import ApplicationService from "../../../services/ApplicationService";
import Swal from 'sweetalert2';

function ViewJobs() {
  
      const [load, setLoad] = useState(false);
      const [Data, setData] = useState([])
  const nav=useNavigate()

   useEffect(() => {
    FetchData()
      }, [])
  
      const FetchData = async () => {
        //   let data = await CategoryServices.All()
        let data = await AddJobService.Show()    
  
          console.log(data)
          console.log(data[0])

          setData(data)
          setLoad(true)
      }
          const applyJob = async (job) => {
         const result=await Swal.fire({
  title: "Apply For Job",
  text: "Are You Sure You Want to Apply?",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, Apply for job!"
});
  if (!result.isConfirmed){
    return;
  }

    let response = await ApplicationService.ApplyJob(job);

    if(response == 1){
        toast.success("Application Submitted Successfully");
    }
    else if(response == 2){
        toast.warning("Please upload your resume first");
        nav("/uploadresume");
    }
    else if(response == 3){
        toast.error("You have already applied for this job");
    }

    else{

        toast.error("Something went wrong");

    }

}
      
  
      
     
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
                                                          src={el.Image}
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
              
                                                     <button 
                                                    onClick={()=>
                                                        applyJob(el)
                                                    }
                                                     className="btn btn-outline-primary blog-btn px-4">
                                                        Apply Now
                                                      </button>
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
