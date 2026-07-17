import React, { useEffect, useState } from 'react'
import ResultService from '../../services/ResultService'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
import { FaReact } from 'react-icons/fa'
import { FaTrophy } from "react-icons/fa";
function Results() {

    const[result,setresult]=useState([])
    useEffect(()=>{
        fetchResult();
    },[])

    const fetchResult=async()=>{
        let data=await ResultService.getMyResults();
        setresult(data)
    }
   
    

  return(
    <>
     <section
            className="section-hero overlay inner-page bg-image"
            style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
            id="home-section"
          >
            <div className="container">
    
    
              <div className="row">
                <div className="col-md-7">
                  <h1 className="text-white font-weight-bold">My Results</h1>
                  <div className="custom-breadcrumbs">
                    <Link to="/company">Home</Link> <span className="mx-2 slash">/</span>
    
                    <span className="text-white">
                      <strong>My Results</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
    <div className="container mt-5">

        <h2 className="mb-4">
          My Results
        </h2>


<table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Job Title</th>
              <th scope="col">Result</th>
              <th scope="col">Remark</th>
            </tr>
          </thead>
          <tbody>
{
            result.map((el,index)=>(
<tr key={el.id}>
<td>{index+1}</td>
<td>{el.jobTitle}</td>
<td>{el.result}</td>
<td><FaTrophy className="me-2 text-success"></FaTrophy>{el.remarks}</td>
</tr>

            ))

}
          </tbody>
          </table>
        </div>
    </>
  )
}

export default Results
