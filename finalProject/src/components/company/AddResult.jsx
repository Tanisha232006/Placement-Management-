import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ApplicationService from '../../services/ApplicationService';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import ResultService from '../../services/ResultService';

function AddResult() {


    const[applications,setapplications]=useState([])
useEffect(()=>{
fetchApplications();
},[])

const fetchApplications = async () => {
    let data = await ApplicationService.getCompanyApplications();

    console.log("Applications:", data);

    if (!data) {
        setapplications([]);
        return;
    }

    let accepted = data.filter((e) => e.status === "Accepted"&&!e.resultPublished)
    setapplications(accepted);
};
const PublishResult=async(application)=>{

const { value: formValues } = await Swal.fire({
  title: "Public Results",
  html: `
   <select id="result" class="swal2-input">
                <option value="">Select Result</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
            </select>

            <textarea
                id="remarks"
                class="swal2-textarea"
                placeholder="Enter Remarks">
            </textarea>
  `,
  focusConfirm: false,
   showCancelButton:true,
  preConfirm: () => {
   
    const result=document.getElementById("result").value
    const remarks=document.getElementById("remarks").value
     if (!result) {
                Swal.showValidationMessage("Please select a result");
                return false;
            }

            return {
                result,
                remarks
            };
        }
    });
 
if (!formValues) 
    return;
let data={
    applicationId: application.id,
        companyId: application.companyId,
        studentId: application.studentId,
        studentEmail: application.studentEmail,
        jobId: application.jobId,
        jobTitle: application.jobTitle,
        result: formValues.result,
        remarks: formValues.remarks,
        createdAt: new Date()
}

  let res = await ResultService.AddResult(data);

    if (res === 1) {
        await ApplicationService.updateResultStatus(application.id);
        toast.success("Result Published Successfully");
        fetchApplications();
    } else {
        toast.error("Something Went Wrong");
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
              <h1 className="text-white font-weight-bold">Add Results</h1>
              <div className="custom-breadcrumbs">
                <Link to="/company">Home</Link> <span className="mx-2 slash">/</span>

                <span className="text-white">
                  <strong>Add Results</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>


<div className="container mt-5">

        <h2 className="mb-4">
          Add Results
        </h2>

 <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Student ID</th>
              <th scope="col">Email ID</th>
              <th scope="col">Job</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>


            </tr>
          </thead>
          <tbody>

            {
   applications.map((el,index)=>(
<tr key={el.id}>
<td>{index+1}</td>
<td>{el.studentId}</td>
<td>{el.studentEmail}</td>
<td>{el.jobTitle}</td>
<td>{el.status}</td>
<td>
<button className="btn btn-success"
 onClick={()=>{
PublishResult(el);
}}>
Add Result
</button>
</td>
</tr>
))}
           </tbody>

</table>
   </div>
   </>
  )
}

export default AddResult
