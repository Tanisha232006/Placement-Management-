import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ApplicationService from '../../../services/ApplicationService';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import ApplicationStatCard from './ApplicationStatCard';
import "./SwalApp.css"
import NotificationService from '../../../services/NotificationService';

function ViewApplication() {

  const [applications, setapplications] = useState([])
  useEffect(() => {
    fetchApplications();
  }, [])

  const fetchApplications = async () => {
    let data = await ApplicationService.getCompanyApplications()
    setapplications(data)
  }
 const ChangeStatus = async (
    id,
    status,
    studentId,
    jobTitle
) => {
if(status==="Rejected"){
  let res=await ApplicationService.changeStatus(id, "Rejected","", "","", "")
  if(res===1){

        await NotificationService.AddNotification({
            studentId: studentId,
            title: "Application Rejected",
            message: `Your application for "${jobTitle}" has been rejected.`,
            type: "Rejected"

        });

    toast.success("Application Rejeceted");
    fetchApplications()
  }
   return;
}
const today = new Date().toISOString().split("T")[0];

const { value: formValues } = await Swal.fire({

    title: "📅 Schedule Interview",

    width: 650,

    customClass:{

        popup:"interview-popup",

        title:"interview-title",

        htmlContainer:"interview-content"

    },

    confirmButtonColor:"#198754",

    confirmButtonText:"Schedule Interview",

    cancelButtonText:"Cancel",

    showCancelButton:true,

    html:`

<div class="interview-box">

<h5>Interview Details</h5>

<p>
Fill in the interview schedule for the selected candidate.
</p>

</div>

<label class="interview-label">
Interview Date
</label>

<input
type="date"
id="date"
min="${today}"
class="interview-input">

<label class="interview-label">
Interview Time
</label>

<input
type="time"
id="time"
class="interview-input">

<label class="interview-label">
Interview Mode
</label>

<select
id="mode"
class="interview-select">

<option value="">
Select Mode
</option>

<option value="Online">
Online
</option>

<option value="Offline">
Offline
</option>

</select>

<label class="interview-label">
Meeting Link / Address
</label>

<textarea
id="location"
rows="4"
class="interview-textarea"
placeholder="Enter Google Meet link or office address">
</textarea>

`,

preConfirm:()=>{

const interviewDate=document.getElementById("date").value;
const interviewTime=document.getElementById("time").value;
const interviewMode=document.getElementById("mode").value;
const interviewLocation=document.getElementById("location").value.trim();
if(!interviewDate){
Swal.showValidationMessage("Please select interview date.");
return false;

}

if(!interviewTime){
Swal.showValidationMessage("Please select interview time.");
return false;
}

if(!interviewMode){
Swal.showValidationMessage("Please select interview mode.");
return false;
}

if(!interviewLocation){
Swal.showValidationMessage("Please enter meeting link or address.");
return false;

}

return{
interviewDate,
interviewTime,
interviewMode,
interviewLocation
};

}

});

if(!formValues) return;
Swal.fire({
title:"Scheduling Interview...",
allowOutsideClick:false,
didOpen:()=>{
Swal.showLoading();
}
});

const res=await ApplicationService.changeStatus(

id,
"Accepted",
formValues.interviewDate,
formValues.interviewTime,
formValues.interviewMode,
formValues.interviewLocation
);

Swal.close();

if(res===1){
await NotificationService.AddNotification({

    studentId: studentId,

    title: "Interview Scheduled",

    message:
        `Your interview for ${jobTitle} is scheduled on ${formValues.interviewDate} at ${formValues.interviewTime}.`,

    type: "Interview"

});
Swal.fire({

icon:"success",

title:"Interview Scheduled",

html:`
<b>Date:</b> ${formValues.interviewDate}<br><br>

<b>Time:</b> ${formValues.interviewTime}<br><br>

<b>Mode:</b> ${formValues.interviewMode}
`,

confirmButtonColor:"#198754"

});

fetchApplications();

}else{

Swal.fire({

icon:"error",

title:"Scheduling Failed",

text:"Something went wrong.",

confirmButtonColor:"#dc3545"

});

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
       onClick={() =>
    ChangeStatus(
        el.id,
        "Accepted",
        el.studentId,
        el.jobTitle
    )
}
      >
        Accept
      </button>

      <button
        className="btn btn-danger btn-sm"
        onClick={() => ChangeStatus(el.id, "Rejected", el.studentId,
      el.jobTitle)}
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
