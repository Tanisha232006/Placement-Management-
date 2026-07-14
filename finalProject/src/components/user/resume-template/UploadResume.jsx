import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { auth } from '../../../Firebase'
import ResumeServices from '../../../services/ResumeServices'
import { toast } from 'react-toastify'
import CloudinaryServices from '../../../services/CloudinaryServices'

function UploadResume() {

const[resume,setresume]=useState(null)
const handleUpload=async()=>{

const user=auth.currentUser;
if(!user){
    alert("Please Login First")
}
if(!resume){
    alert("Please Select a File")
}
  const resumeUrl = await CloudinaryServices.ResumeUpload(resume);
//save in firestore
   console.log("Resume URL:", resumeUrl); 
await ResumeServices.SaveResume(user,resumeUrl,resume.name)
if(ResumeServices){
    toast.success("Resume Uploaded Successfully")
}
else{
    toast.error("Failed to Upload Resume")
}
}



  return (
   <>
<section
  className="section-hero overlay inner-page bg-image"
  style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
  id="home-section"
><div className="container">
    <div className="row">
      <div className="col-md-7">
        <h1 className="text-white font-weight-bold"><strong>Upload Your Resume</strong></h1>
        <div className="custom-breadcrumbs">
          <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
          {/* <Link to="#">Job</Link> <span className="mx-2 slash">/</span> */}
          <span className="text-white">
            <strong>Upload Your Resume</strong>
          </span>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="site-section">
  <div className="container">
    <div className="row align-items-center mb-5  ">
      <div className="col-lg-8 mb-4 mb-lg-0 ">
        <div className="d-flex align-items-center">
          <div className="">
            <h2><strong>Upload Your Resume</strong></h2>
          </div>
        </div>
      </div>
      
    </div>
     <div className="row mb-5">
      <div className="col-lg-12">
<input type="file"
  accept=".pdf,.doc,.docx"
onChange={(e)=>{
setresume(e.target.files[0])
}}

/>
<br/>
<button onClick={handleUpload}  className="btn btn-success my-4">Upload</button>
</div>
     </div>
  </div>
</section>
   </>
  )
}

export default UploadResume
