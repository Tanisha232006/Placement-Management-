import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ResultService from '../../services/ResultService'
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
    const editResult=async(el)=>{
        const { value: formValues } = await Swal.fire({
          title: "Public Results",
         html: `
<div style="text-align:left">

    <label style="display:block; font-weight:600; margin-bottom:5px;">
        Result
    </label>

    <select id="result" class="swal2-input">
        <option value="Selected" ${el.result === "Selected" ? "selected" : ""}>
            Selected
        </option>
        <option value="Rejected" ${el.result === "Rejected" ? "selected" : ""}>
            Rejected
        </option>
    </select>

    <label style="display:block; font-weight:600; margin-top:15px; margin-bottom:5px;">
        Remarks
    </label>

    <textarea
        id="remarks"
        class="swal2-textarea"
        placeholder="Enter Remarks"
    >${el.remarks || ""}</textarea>

</div>
`,
          focusConfirm: false,
           showCancelButton:true,
          preConfirm: () => {
           
            const result=document.getElementById("result").value
            const remarks=document.getElementById("remarks").value
             
        
                    return {
                        result,
                        remarks
                    };
                }
            });
         
if(!formValues){
    return 
}

let res=await ResultService.editResult(el.id,formValues)
if(res===1){
    toast.success("Result is Updated Successfully")
    fetchApplication()
}
else{
    toast.error("Something Went Wrong")
}

    }
    const deleteResult=async(id)=>{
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
 let res = await ResultService.deleteResult(id);

  if (res === 1) {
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
                style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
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

<div className="d-flex justify-content-between align-items-center mb-4">

<div>
<h2 className="fw-bold text-dark mb-1">
Manage Results
</h2>
<p className="text-muted mb-0">
View, edit and manage published interview results.
</p>
</div>

<span className="badge bg-success fs-6 px-3 py-2">
Total Results : {application.length}
</span>

</div>
                <div className="card shadow-lg border-0 rounded-4">

<div className="card-body">

<table className="table table-hover align-middle">
                   <thead className="table-success">
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Student Email</th>
                            <th scope="col">Job Title</th>
                            <th scope="col">Result</th>
                            <th scope="col">Remarks</th>
                            <th scope="col">Edit</th>
                            <th scope="col">Delete</th>



                           

                        </tr>
                    </thead>
                    <tbody>{
                        application.map((el,index) => (
                            <tr key={el.id}>
                                <td>{index + 1}</td>
                                <td>{el.studentEmail}</td>
                                <td>{el.jobTitle}</td>
                                <td>{el.result}</td>
                                <td>{el.remarks}</td>
                               <td>
                                <button className="btn btn-success" onClick={()=>{
                                    editResult(el)
                                }}>
                                  Edit
                                </button>
                               </td>
                               <td>
                                <button className="btn btn-danger" onClick={()=>{
                                    deleteResult(el.id)
                                }}>
                                    Delete
                                </button>
                               </td>



                            </tr>

                        ))

                    }




                    </tbody>
                </table>
</div>
</div>
            </div>

        </>
    )
}

export default ManageResults
