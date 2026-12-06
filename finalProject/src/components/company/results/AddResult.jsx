import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ApplicationService from "../../../services/ApplicationService";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import ResultService from "../../../services/ResultService";
import NotificationService from "../../../services/NotificationService";
import "./swal.css";

function AddResult() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    let data = await ApplicationService.getCompanyApplications();

    if (!data) {
      setApplications([]);
      return;
    }

    let accepted = data.filter(
      (e) => e.status === "Accepted" && !e.resultPublished
    );

    setApplications(accepted);
  };

const PublishResult = async (application) => {

const { value: formValues } = await Swal.fire({

title: "Publish Result",

width: 650,

showCancelButton: true,

confirmButtonText: "Publish",

cancelButtonText: "Cancel",

confirmButtonColor: "#198754",

customClass:{

popup:"my-popup",

title:"my-title",

htmlContainer:"my-html"

},

html:`

<div class="detail-box">

<table>

<tr>

<td>Student ID</td>

<td>${application.studentId}</td>

</tr>

<tr>

<td>Email</td>

<td>${application.studentEmail}</td>

</tr>

<tr>

<td>Job</td>

<td>${application.jobTitle}</td>

</tr>

<tr>

<td>Status</td>

<td>

<span class="status-badge">

${application.status}

</span>

</td>

</tr>

</table>

</div>

<label class="swal-label">

Interview Result

</label>

<select id="publish_result" class="my-select">

<option value="">

Select Result

</option>

<option value="Selected">

🎉 Selected

</option>

<option value="Rejected">

❌ Rejected

</option>

</select>

<label class="swal-label">

Remarks

</label>

<textarea

id="publish_remarks"

rows="4"

maxlength="250"

class="my-textarea"

placeholder="Enter Remarks">

</textarea>

<div class="counter">

<span id="publish_counter">

0 / 250

</span>

</div>

`,

didOpen:()=>{

const textarea=document.getElementById("publish_remarks");

const counter=document.getElementById("publish_counter");

textarea.addEventListener("input",()=>{

counter.innerHTML=`${textarea.value.length} / 250`;

});

},

preConfirm:()=>{

const result=document.getElementById("publish_result").value;

const remarks=document.getElementById("publish_remarks").value;

if(!result){

Swal.showValidationMessage("Please select a result.");

return false;

}

return{

result,

remarks

};

}

});

if(!formValues) return;

const data={

applicationId:application.id,

companyId:application.companyId,

studentId:application.studentId,

studentEmail:application.studentEmail,

jobId:application.jobId,

jobTitle:application.jobTitle,

result:formValues.result,

remarks:formValues.remarks,

createdAt:new Date()

};

const res=await ResultService.AddResult(data);

if(res===1){

await ApplicationService.updateResultStatus(application.id);

await NotificationService.AddNotification({
  studentId: application.studentId,
  title: `Result Published: ${formValues.result}`,
  message: `Your interview result for "${application.jobTitle}" is: ${formValues.result}.${formValues.remarks ? " Remarks: " + formValues.remarks : ""}`,
  type: formValues.result === "Selected" ? "Interview" : "Rejected",
});

Swal.fire({

icon:"success",

title:"Published Successfully",

text:"Interview result has been published."

});

fetchApplications();

}
else{

Swal.fire({

icon:"error",

title:"Error",

text:"Something went wrong."

});

}

}
  return (
    <>
      {/* Hero Section */}

      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/company-hero.jpg")' }}
      >
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-8">
              <h1 className="text-white fw-bold">
                <i className="bi bi-award-fill me-2"></i>
                Publish Results
              </h1>

              <div className="custom-breadcrumbs">
                <Link to="/company">Home</Link>

                <span className="mx-2">/</span>

                <span className="text-white fw-bold">
                  Publish Results
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}

      <div className="container my-5">

        {/* Top Card */}

        <div className="card shadow border-0">

          <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">

            <h4 className="mb-0">
              <i className="bi bi-list-check me-2"></i>
              Eligible Applications
            </h4>

            <span className="badge bg-light text-success fs-6 px-3 py-2">
              Total : {applications.length}
            </span>

          </div>

          <div className="card-body">

            {applications.length === 0 ? (
              <div className="text-center py-5">

                <i
                  className="bi bi-inbox display-1 text-secondary"
                ></i>

                <h4 className="mt-3">
                  No Applications Found
                </h4>

                <p className="text-muted">
                  All accepted students already have published results.
                </p>

              </div>
            ) : (
              <div className="table-responsive">

                <table className="table table-hover align-middle">

                  <thead className="table-success">

                    <tr>

                      <th>#</th>

                      <th>Student ID</th>

                      <th>Email</th>

                      <th>Job Title</th>

                      <th>Status</th>

                      <th className="text-center">
                        Action
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {applications.map((el, index) => (

                      <tr key={el.id}>

                        <td>
                          <strong>{index + 1}</strong>
                        </td>

                        <td>{el.studentId}</td>

                        <td>{el.studentEmail}</td>

                        <td>{el.jobTitle}</td>

                        <td>

                          <span className="badge bg-success px-3 py-2">
                            {el.status}
                          </span>

                        </td>

                        <td className="text-center">

                          <button
                            className="btn btn-success btn-sm px-3"
                            onClick={() => PublishResult(el)}
                          >
                            <i className="bi bi-check-circle me-2"></i>

                            Publish

                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default AddResult;