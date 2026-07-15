import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import MyApplicationsService from '../../services/MyApplicatonsService';

function MyApplications() {

  const [myApplications, setmyApplications] = useState([])
  useEffect(() => {
    fetchApplications();
  }, [])

  const fetchApplications = async () => {
    let data = await MyApplicationsService.getMyApplications()
   setmyApplications(data)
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
              <h1 className="text-white font-weight-bold">My Applications</h1>
              <div className="custom-breadcrumbs">
                <Link to="/company">Home</Link> <span className="mx-2 slash">/</span>

                <span className="text-white">
                  <strong>My Applications</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container mt-5">

        <h2 className="mb-4">
          My Applications
        </h2>
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Job Title</th>
              <th scope="col">Status</th>
              <th scope="col">Interview Date</th>
              <th scope="col">Time</th>
              <th scope="col">Mode</th>
              <th scope="col">Location</th>


            </tr>
          </thead>
          <tbody>
            {
            myApplications.length>0?
                myApplications.map((el, index) => (
                  <tr key={el.id}>
                    <td>{index + 1}</td>
                    {/* <td>{el.studentId}</td>
                    <td>{el.studentEmail}</td> */}
                    <td>{el.jobTitle}</td>
                    <td>{el.status}</td>
                    <td>{el.interviewDate}</td>
                    <td>{el.interviewTime}</td>
                    <td>{el.interviewMode}</td>
                    <td>{el.interviewLocation}</td>
                  </tr>

                ))

:
 <tr>

                  <td colSpan="7" className="text-center">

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

export default MyApplications
