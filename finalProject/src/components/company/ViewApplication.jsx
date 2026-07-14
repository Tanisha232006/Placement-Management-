import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ApplicationService from '../../services/ApplicationService';

function ViewApplication() {

    const[applications,setapplications]=useState([])
    useEffect(()=>{
   fetchApplications();
    },[])

    const fetchApplications= async ()=>{
        let data=await ApplicationService.getCompanyApplications()
        setapplications(data)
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
              <h1 className="text-white font-weight-bold">View Application</h1>
              <div className="custom-breadcrumbs">
                <Link to="/company">Home</Link> <span className="mx-2 slash">/</span>
                
                <span className="text-white">
                  <strong>View Application</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
       <div className="container mt-5">

            <h2 className="mb-4">
                View Applications
            </h2>
   <table className="table table-bordered table-hover">
  <thead className="table-light">
    <tr>
      <th scope="col">#</th>
      <th scope="col">Student ID</th>
      <th scope="col">Job Title</th>
      <th scope="col">Status</th>
      <th scope="col">Resume</th>

    </tr>
  </thead>
  <tbody>
    {
                        applications.length > 0 ?

                            applications.map((el, index) => (
                                <tr key={el.id}>
                                    <td>{index + 1}</td>
                                    <td>{el.studentId}</td>
                                    <td>{el.jobTitle}</td>
                                    <td>{el.status}</td>
                                   
                                <td>

                                       <a
                                            href={el.resumeUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-success btn-sm"
                                        >
                                            View Resume
                                        </a>

                                    </td>

                                </tr>

                            ))

                            :

                            <tr>

                                <td colSpan="5" className="text-center">

                                    No Applications Found

                                </td>

                            </tr>

                    }
  </tbody>
</table>
   </div>
   
   </>
  )
}

export default ViewApplication
