import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ResultService from '../../../services/ResultService'
import ApplicationService from '../../../services/ApplicationService'
import NotificationService from '../../../services/NotificationService'
import Swal from 'sweetalert2'
import { toast } from 'react-toastify'

function ManageResults() {
    const [application, setapplication] = useState([])
    useEffect(() => {
        fetchApplication()
    }, [])

    const fetchApplication = async () => {

        let data = await ResultService.getCompanyResults()
        setapplication(data)
    }
   const editResult = async (el) => {
  const { value: formValues } = await Swal.fire({
    title: `<i class="bi bi-pencil-square text-success"></i> Edit Result`,
    width: "650px",
    showCancelButton: true,
    confirmButtonText: "Update Result",
    confirmButtonColor: "#198754",
    cancelButtonText: "Cancel",

    html: `
      <div class="container-fluid text-start">

        <div class="alert alert-primary">

          <h6 class="fw-bold mb-3">Student Details</h6>

          <div class="row">

            <div class="col-4"><b>Email</b></div>
            <div class="col-8">${el.studentEmail}</div>

            <div class="col-4"><b>Job</b></div>
            <div class="col-8">${el.jobTitle}</div>

          </div>

        </div>

        <div class="mb-3">

          <label class="form-label fw-bold">
            Result
          </label>

          <select id="result" class="form-select">

            <option value="Selected"
              ${el.result === "Selected" ? "selected" : ""}>
              🎉 Selected
            </option>

            <option value="Rejected"
              ${el.result === "Rejected" ? "selected" : ""}>
              ❌ Rejected
            </option>

          </select>

        </div>

        <div>

          <label class="form-label fw-bold">
            Remarks
          </label>

          <textarea
            id="remarks"
            rows="4"
            class="form-control"
            placeholder="Enter Remarks">${el.remarks || ""}</textarea>

        </div>

      </div>
    `,

    preConfirm: () => ({
      result: document.getElementById("result").value,
      remarks: document.getElementById("remarks").value,
    }),
  });

  if (!formValues) return;

  let res = await ResultService.editResult(el.id, formValues);

  if (res === 1) {
    if (el.studentId) {
      await NotificationService.AddNotification({
        studentId: el.studentId,
        title: `Result Updated: ${formValues.result}`,
        message: `Your interview result for "${el.jobTitle}" was updated to ${formValues.result}.`,
        type: formValues.result === "Selected" ? "Interview" : "Rejected",
      });
    }
    Swal.fire({
      icon: "success",
      title: "Updated Successfully",
      text: "Result has been updated.",
      confirmButtonColor: "#198754",
    });

    fetchApplication();
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong.",
    });
  }
};
    const deleteResult=async(el)=>{
  const confirm= await Swal.fire({
  title: "Delete Result?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
})
 if (!confirm.isConfirmed) return;
 let res = await ResultService.deleteResult(el.id);

  if (res === 1) {
    if (el.applicationId) {
      await ApplicationService.updateResultStatus(el.applicationId, false);
    }
    toast.success("Result Deleted Successfully");
    fetchApplication();
  } else {
    toast.error("Something Went Wrong");
  }
    }
    return (
        <>
            <section
                className="section-hero overlay inner-page bg-image"
                style={{ backgroundImage: 'url("/images/company-hero.jpg")' }}
                id="home-section"
            >
                <div className="container">


                    <div className="row">
                        <div className="col-md-7">
                            <h1 className="text-white font-weight-bold">Manage Results</h1>
                            <div className="custom-breadcrumbs">
                                <Link to="/company">Home</Link> <span className="mx-2 slash">/</span>

                                <span className="text-white">
                                    <strong>Manage Results</strong>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

           <div className="container mt-5">

<div className="card shadow border-0">

  <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">

    <h4 className="mb-0">
      <i className="bi bi-list-check me-2"></i>
      Published Results
    </h4>

    <span className="badge bg-light text-success fs-6 px-3 py-2">
      Total : {application.length}
    </span>

  </div>

  <div className="card-body">

    {application.length === 0 ? (

      <div className="text-center py-5">

        <i className="bi bi-inbox display-1 text-secondary"></i>

        <h4 className="mt-3">
          No Results Found
        </h4>

        <p className="text-muted">
          No interview results have been published yet.
        </p>

      </div>

    ) : (

      <div className="table-responsive">

        <table className="table table-hover align-middle">

          <thead className="table-success">

            <tr>

              <th>#</th>

              <th>Email</th>

              <th>Job Title</th>

              <th>Result</th>

              <th>Remarks</th>

              <th className="text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {application.map((el, index) => (

              <tr key={el.id}>

                <td>
                  <strong>{index + 1}</strong>
                </td>

                <td>{el.studentEmail}</td>

                <td>{el.jobTitle}</td>

                <td>

                  {el.result === "Selected" ? (

                    <span className="badge bg-success px-3 py-2">
                      🎉 Selected
                    </span>

                  ) : (

                    <span className="badge bg-danger px-3 py-2">
                      ❌ Rejected
                    </span>

                  )}

                </td>

                <td>

                  {el.remarks ? (
                    el.remarks
                  ) : (
                    <span className="text-muted">
                      No Remarks
                    </span>
                  )}

                </td>

                <td className="text-center">

                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => editResult(el)}
                  >
                    <i className="bi bi-pencil-square me-1"></i>
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteResult(el)}
                  >
                    <i className="bi bi-trash me-1"></i>
                    Delete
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
    )
}

export default ManageResults
