import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ApplicationService from '../../../services/ApplicationService';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import ApplicationStatCard from './ApplicationStatCard';

function ViewApplication() {

  const [applications, setapplications] = useState([])
  useEffect(() => {
    fetchApplications();
  }, [])

  const fetchApplications = async () => {
    let data = await ApplicationService.getCompanyApplications()
    setapplications(data)
  }
  const ChangeStatus = async (id,status) => {
if(status==="Rejected"){
  let res=await ApplicationService.changeStatus(id, "Rejected","", "","", "")
  if(res===1){
    toast.success("Application Rejeceted");
    fetchApplications()
  }
   return;
}
const { value: formValues } = await Swal.fire({
  title: "Schedule Interview",
  html: `
    <input id="date" type="date" class="swal2-input">
    <input id="time" type="time" class="swal2-input">
    <input id="mode" type="text" class="swal2-input" placeholder="Online/Offline">
    <input id="location"  class="swal2-input" placeholder="Meeting Link/Address">

  `,
  focusConfirm: false,
  showCancelButton:true,
  preConfirm: () => {
    return {
   interviewDate: document.getElementById("date").value,
     interviewTime: document.getElementById("time").value,
   interviewMode:document.getElementById("mode").value,
   interviewLocation:document.getElementById("location").value
  }
}
});
if (!formValues) {
  return
}

        let res = await ApplicationService.changeStatus(id, "Accepted",formValues.interviewDate,formValues.interviewTime,formValues.interviewMode,formValues.interviewLocation)

        if (res == 1) {
            toast.success("Interview Scheduled Successfully")
            fetchApplications()
        } else {
            toast.error("Something Went Wrong")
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

      <div className="container-fluid mt-5">

        <h2 className="mb-4">
          View Applications
        </h2>
        <ApplicationStatCard applications={applications}/>

        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Student ID</th>
              <th scope="col">Email ID</th>
              <th scope="col">Job Title</th>
              <th scope="col">Status</th>
              <th scope="col">Resume</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {
              applications.length > 0 ?

                applications.map((el, index) => (
                  <tr key={el.id}>
                    <td>{index + 1}</td>
                    <td>{el.studentId}</td>
                    <td>{el.studentEmail}</td>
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
                    <td>
                     <td>
  {el.status === "Pending" ? (
    <>
      <button
        className="btn btn-success btn-sm me-2"
        onClick={() => ChangeStatus(el.id, "Accepted")}
      >
        Accept
      </button>

      <button
        className="btn btn-danger btn-sm"
        onClick={() => ChangeStatus(el.id, "Rejected")}
      >
        Reject
      </button>
    </>
  ) : (
    <span>{el.status}</span>
  )}
</td>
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
