import { useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"
import ResumeServices from "../../services/ResumeServices"

function CreateResume(){
const[fullName,setfullName]=useState("")
const[email,setemail]=useState("")
const[phoneNumber,setphoneNumber]=useState("")
const[address,setaddress]=useState("")
const[linkedinprofile,setlinkedinProfile]=useState("")
const[githubprofile,setgithubProfile]=useState("")
const[careerObjective,setcareerObjective]=useState("")
const[education,seteducation]=useState("")
const[degree,setdegree]=useState("")
const[collegeName,setcollegeName]=useState("")
const[uniName,setuniName]=useState("")
const[passingYear,setpassingYear]=useState("")
const[cgpa,setcgpa]=useState("")

const[skills,setskills]=useState("")
const[projectTitle,setprojectTitle]=useState("")
const[projectDescription,setprojectDescription]=useState("")
const[projectTechnologies,setprojectTechnologies]=useState("")
const[experience,setexperience]=useState("")
const[certifications,setcertifications]=useState("")
const[achievements,setachievements]=useState("")
const[languages,setlanguages]=useState("")
// const[languages,setlanguages]=useState("")
const[hobbies,sethobbies]=useState("")

const HandleForm=async (e)=>{
e.preventDefault()
console.log("form submit")
let data={
    fullName:fullName,
    email:email,
    phoneNumber:phoneNumber,
address:address,
linkedinprofile:linkedinprofile,
githubprofile:githubprofile,
careerObjective:careerObjective,
education:education,
degree:degree,
collegeName:collegeName,
uniName:uniName,
passingYear:passingYear,
cgpa:cgpa,
skills:skills,
projectTitle:projectTitle,
projectDescription:projectDescription,
projectTechnologies:projectTechnologies,
experience:experience,
certifications:certifications,
achievements:achievements,
languages:languages,
hobbies:hobbies
}
let result=await ResumeServices.Add(data)
if(result==1){
    toast.success("Resume is Created Successfully")
}
else{
    toast.error("Failed to Create Resume")
}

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
        <h1 className="text-white font-weight-bold"><strong>Create Resume</strong></h1>
        <div className="custom-breadcrumbs">
          <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
          {/* <Link to="#">Job</Link> <span className="mx-2 slash">/</span> */}
          <span className="text-white">
            <strong>Create Resume</strong>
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
            <h2><strong>Create Resume</strong></h2>
          </div>
        </div>
      </div>
      
    </div>
    <div className="row mb-5">
      <div className="col-lg-12">
        <form className="p-4 p-md-5 border rounded" method="post" onSubmit={HandleForm} >
          <h3 className="text-black mb-5 border-bottom pb-2"><strong>1. Personal Information</strong></h3>
         
          <div className="form-group">
            <label htmlFor="email">Full Name</label>
            <input
              type="text"
              required
              className="form-control"
              id="email"
              placeholder="Enter Your Full Name"
              value={fullName}
              onChange={(e)=>{
               setfullName(e.target.value)
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              required
              className="form-control"
              id="email"
              placeholder="you@yourdomain.com"
               value={email}
              onChange={(e)=>{
               setemail(e.target.value)
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="job-title">Phone Number</label>
            <input
              type="text"
              required
              className="form-control"
              id="job-title"
              placeholder="Enter your Phone Number"
               value={phoneNumber}
              onChange={(e)=>{
               setphoneNumber(e.target.value)
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="job-location">Address</label>
            <input
              type="text"
              required
              className="form-control"
              id="job-location"
              placeholder="Enter your Address"
               value={address}
              onChange={(e)=>{
               setaddress(e.target.value)
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="job-region">Linkedin Profile(Optional)</label>
             <input
              type="text"
              
              className="form-control"
              id="job-region"
              placeholder="https://linkedin.com/in/yourname"
               value={linkedinprofile}
              onChange={(e)=>{
               setlinkedinProfile(e.target.value)
              }}
            />
              
          </div>
          <div className="form-group">
            <label htmlFor="job-region">Github Profile(Optional)</label>
             <input
              type="text"
              
              className="form-control"
              id="job-region"
              placeholder="https://github.com/yourusername"
               value={githubprofile}
              onChange={(e)=>{
               setgithubProfile(e.target.value)
              }}
            />
              
          </div>
          
          {/* Career Objective */}
          <div className="form-group">
          <h3 className="text-black mb-2  pb-2"><strong>2. Career Objective</strong></h3>
            <textarea className=" form-control " rows={12} cols={110} placeholder="Write a short Career Objective..."
            value={careerObjective}
              onChange={(e)=>{
               setcareerObjective(e.target.value)
              }}></textarea>

            </div>
        {/* Education */}
          <h3 className="text-black my-4 border-bottom pb-2">
           <strong>3. Education</strong> 
          </h3>
          <div className="form-group ">
            <label htmlFor="company-name">Degree</label>
            <input
              type="text"
              className="form-control"
              id="company-name"
              placeholder="e.g. Bachelor of Computer Application"
              value={degree}
              onChange={(e)=>{
               setdegree(e.target.value)
              }}
            />
            
          </div>
          <div className="form-group">
            <label htmlFor="company-tagline">College Name</label>
            <input
              type="text"
              className="form-control"
              id="company-tagline"
              placeholder="Enter Your College Name"
              value={collegeName}
              onChange={(e)=>{
               setcollegeName(e.target.value)
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="job-description">
              University Name
            </label>
           <input
              type="text"
              className="form-control"
              id="company-tagline"
              placeholder="Enter Your University Name"
              value={uniName}
              onChange={(e)=>{
               setuniName(e.target.value)
              }}
            />
          </div>
          <div className="form-group">
            <div className="d-flex">
                <div  > <label htmlFor="company-website">Passing Year</label>
            <input
              type="text"
              className="form-control"
              id="company-website"
              placeholder="e.g. 2028"
              value={passingYear}
              onChange={(e)=>{
               setpassingYear(e.target.value)
              }}
            /></div>
           <div className="mx-5"> <label htmlFor="company-website">CGPA/Percentage</label>
            <input
              type="text"
              className="form-control"
              id="company-website"
              placeholder="e.g. 8.5 CGPA or 85%"
              value={cgpa}
              onChange={(e)=>{
               setcgpa(e.target.value)
              }}
            /></div>
           
          </div>
          <h3 className="text-black my-4 border-bottom pb-2">
           <strong>4. Skills</strong> 
          </h3>
           <label htmlFor="company-website">Technical Skills</label>
            <textarea className=" form-control " rows={8} cols={110} placeholder="Write your Technical Skills..."
            value={skills}
              onChange={(e)=>{
               setskills(e.target.value)
              }} ></textarea>
           
          </div>
          <h3 className="text-black my-4 border-bottom pb-2">
           <strong>5. Projects</strong> 
          </h3>
          
          <div className="form-group">
            <label htmlFor="company-website-fb">
              Project Title
            </label>
            <input
              type="text"
              className="form-control"
              id="company-website-fb"
              placeholder="Write project title"
               value={projectTitle}
              onChange={(e)=>{
               setprojectTitle(e.target.value)
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="company-website-tw">
              Project Description
            </label>
            <input
              type="text"
              className="form-control"
              id="company-website-tw"
              placeholder="Write about your project"
               value={projectDescription}
              onChange={(e)=>{
               setprojectDescription(e.target.value)
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="company-website-tw">
              Technologies Used
            </label>
            <input
              type="text"
              className="form-control"
              id="company-website-tw"
              placeholder="e.g. React,Javascript,HTML etc"
               value={projectTechnologies}
              onChange={(e)=>{
               setprojectTechnologies(e.target.value)
              }}
            />
          </div>
         
          <button className="btn btn-success" >+ Add Project</button>

 <h3 className="text-black my-4  pb-2">
         
           <strong>6. Experience</strong>  </h3>
           <textarea  className=" form-control " rows={8} cols={110} placeholder="Describe your work Experience or write Fresher " 
           value={experience}
              onChange={(e)=>{
               setexperience(e.target.value)
              }} ></textarea>
 <h3 className="text-black my-4  pb-2">
         
           <strong>7. Certifications</strong>  </h3>
           <label htmlFor="company-website-tw">
              Upload Your Certificates here!
            </label>
            <input
              type="file"
              className="form-control"
              id="company-website-tw"
               value={certifications}
              onChange={(e)=>{
               setcertifications(e.target.value)
              }}
            />
          <button className="btn btn-success  mt-4" >+ Add Certificate</button>
<h3 className="text-black my-4  pb-2">
         
           <strong>7. Achievements</strong>  </h3>
           <textarea  className=" form-control mb-3 " rows={8} cols={110} placeholder="write about your achievements  " 
            value={achievements}
              onChange={(e)=>{
               setachievements(e.target.value)
              }}></textarea>
    <div className="form-group">
      <h3> <strong>8. Additional Information</strong>  </h3>
       <label htmlFor="company-website-tw">
             Languages Known
            </label>
            <input
              type="text"
              className="form-control"
              id="company-website-tw"
              placeholder="eg. Hindi,English,French etc"
               value={languages}
              onChange={(e)=>{
               setlanguages(e.target.value)
              }}
            />
        <label htmlFor="company-website-tw">
             Hobbies
            </label>
            <input
              type="text"
              className="form-control"
              id="company-website-tw"
              placeholder="eg. Book Reading,Playing etc"
               value={hobbies}
              onChange={(e)=>{
               sethobbies(e.target.value)
              }}
            />
            </div>
             <div className="row align-items-center mb-5">
      <div className="col-lg-4 ml-auto">
        <div className="row">
          <div className="col-6">
            <Link to={"PreviewResume/"+id} className="btn btn-block btn-light btn-md">
              <span className="icon-open_in_new mr-2" />
              Preview
           </Link>
          </div>
          <div className="col-6">
            <button className="btn btn-success">
              Create resume
           </button>
          </div>
        </div>
      </div>
    </div>
        </form>
      </div>
    </div>
   
  </div>
</section>


</>

    )
}
export default CreateResume