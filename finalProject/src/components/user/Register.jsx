
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import StudentRegisterServices from "../../services/StudentRegisterServices";
import { toast } from "react-toastify";
import CompanyRegisterServices from "../../services/CompanyRegisterServices";

function Register() {
  const [student, setStudent] = useState(true);
const[fullName,setfullName]=useState("");
const[studentEmail,setstudentEmail]=useState("");
const[password,setpassword]=useState("");
const[confirmPassword,setconfirmPassword]=useState("");

const[companyName,setcompanyName]=useState("")
  const[ownerName,setownerName]=useState("" )
    const[companyEmail,setcompanyEmail]=useState("")
    const[address,setaddress]=useState("")
    const[companyPassword,setcompanyPassword]=useState("")
    const[confirmPass,setconfirmPass]=useState("")
    const [load, setLoad]= useState(false)
    
    const nav = useNavigate();



const HandleForm=async(e)=>{
  e.preventDefault()
  // console.log(student);
  setLoad(true)
  
if(student){
  let data={
    fullName:fullName,
    email:studentEmail,
    password:password,
    confirmPassword:confirmPassword
  }
   let Result= await StudentRegisterServices.Add(data)
          if(Result==1){
              toast.success("You has been Registered")
              nav("/")
          }else{
              toast.error("Failed to Register")
  
          }
        }
else{
  let data={
    companyName:companyName,
    ownerName:ownerName,
    email:companyEmail,
    address:address,
    companyPassword:companyPassword,
    confirmPass:confirmPass
    
  }
  let Result=await CompanyRegisterServices.Add(data)
  if(Result==1){
    toast.success("Your Company has been Registered")
    nav("/company")
  }
  else{
    toast.error("Failed to Register")
  }
}
  setLoad(false)
};


  return (
    <>

    <style>{`
    
      
.register-wrapper{
position:relative;
width:600px;
height:500px;
margin:auto;
overflow:hidden;
}

.register-form{
position:absolute;
width:100%;
transition:.6s;
}

.student-form{
left:0;
opacity:1;
transform:translateX(0);
}

.company-form{
left:100%;
opacity:0;
transform:translateX(100%);
}

.register-wrapper.active .student-form{
transform:translateX(-100%);
opacity:0;
}

.register-wrapper.active .company-form{
transform:translateX(-100%);
opacity:1;
}

    `}</style>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Registration</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link>
                <span className="mx-2 slash">/</span>
                <strong className="text-white">Register</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center mt-4 ">
        <button
          className={ student ? "btn btn-primary mx-2" : "btn btn-outline-primary mx-2"}
          onClick={() => setStudent(true)}
        >
          Student
        </button>

        <button
          className={!student ? "btn btn-primary" : "btn btn-outline-primary"}
          onClick={() => setStudent(false)}
        >
          Company
        </button>
      </div>

      <section className="site-section">
        <div className="container">
          <div className={`register-wrapper ${student ? "" : "active"}`}>

            {/* Student Form */}
            <div className="register-form student-form">
              <form className="p-4 border rounded bg-white" onSubmit={HandleForm}>
                <h2 className="mb-4">Register as Student</h2>

                <input className="form-control mb-3" placeholder="Full Name" 
                  value={fullName}
                  onChange={(e)=>{
                  setfullName(e.target.value)
                  }}
                  />
                <input className="form-control mb-3" placeholder="Email" 
                 value={studentEmail}
                  onChange={(e)=>{
                  setstudentEmail(e.target.value)
                  }}/>
                <input className="form-control mb-3" type="password" placeholder="Password"
                 value={password}
                  onChange={(e)=>{
                  setpassword(e.target.value)
                  }} />
                <input className="form-control mb-3" type="password" placeholder="Confirm Password"
                 value={confirmPassword}
                  onChange={(e)=>{
                  setconfirmPassword(e.target.value)
                  }} />

                <button className="btn btn-primary w-100" type="submit">
                  Register
                </button>
              </form>
            </div>

            {/* Company Form */}
            <div className="register-form company-form">
              <form className="p-4 border rounded bg-white"  onSubmit={HandleForm}>
                <h2 className="mb-4">Register as Company</h2>
                <input className="form-control mb-3" id="cn" placeholder="Company Name" 
                value={companyName}
                onChange={(e)=>{
                  setcompanyName(e.target.value)
                }}
                />
                <input className="form-control mb-3" placeholder="Owner Name" 
                value={ownerName}
                onChange={(e)=>{
                  setownerName(e.target.value)
                }}
                />
                <input className="form-control mb-3" placeholder="Company Email"
                value={companyEmail}
                onChange={(e)=>{
                  setcompanyEmail(e.target.value)
                }} />
                <input type="text"className="form-control mb-3" placeholder="Address"
                value={address}
                onChange={(e)=>{
                  setaddress(e.target.value)
                }} />

                <input className="form-control mb-3" type="password" placeholder="Password"
                value={companyPassword}
                onChange={(e)=>{
                  setcompanyPassword(e.target.value)
                }} />
                <input className="form-control mb-3"value={confirmPass}
                onChange={(e)=>{
                  setconfirmPass(e.target.value)
                }} type="password" placeholder="Confirm Password" 
                
                />

                <button className="btn btn-primary w-100" type="submit">
                  Register
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Register;
