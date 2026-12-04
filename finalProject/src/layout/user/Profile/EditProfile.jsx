import { useEffect, useState } from "react";
import "./EditProfile.css";
import AOS from "aos";
import "aos/dist/aos.css";
import StudentProfileService from "../../../services/StudentProfileService";
import CloudinaryServices from "../../../services/CloudinaryServices";
import { toast } from "react-toastify";
import AuthServices from "../../../services/AuthServices";
import { Link, useNavigate } from "react-router-dom";
function EditProfile() {
    const nav = useNavigate();
    const [saving, setSaving] = useState(false);

    const name=AuthServices.getName();
    const email=AuthServices.getEmail();
const[photo,setphoto]=useState(null);

const[phoneNumber,setphoneNumber]=useState("");
const[gender,setgender]=useState("");
const[dob,setdob]=useState("");
const[address,setaddress]=useState("")
const[college,setcollege]=useState("")
const[university,setuniversity]=useState("")
const[course,setcourse]=useState("")
const[branch,setbranch]=useState("")
const[semester,setsemester]=useState("")
const[cgpa,setcgpa]=useState("")
const[skills,setskills]=useState("")
const[projectName,setprojectName]=useState("")
const[projectDes,setprojectDes]=useState("")
const[technologies,settechnologies]=useState("")
const[github,setgithub]=useState("")
const[linkedin,setlinkedin]=useState("")
const[about,setabout]=useState("")

const loadProfile = async () => {

  let data = await StudentProfileService.getProfile();

  if (!data) return;

  setphoneNumber(data.phone || "");
  setgender(data.gender || "");
  setdob(data.dob || "");
  setaddress(data.address || "");

  setcollege(data.college || "");
  setuniversity(data.university || "");
  setcourse(data.course || "");
  setbranch(data.branch || "");
  setsemester(data.semester || "");
  setcgpa(data.cgpa || "");

  setskills(data.skills || "");

  setprojectName(data.projectName || "");
  setprojectDes(data.projectDescription || "");
  settechnologies(data.technologies || "");

  setgithub(data.github || "");
  setlinkedin(data.linkedin || "");

  setabout(data.about || "");

  if (data.photo) {
    setphoto(data.photo);
  }
};

    useEffect(() => {
  AOS.init({
    duration: 1000,   
  });
   loadProfile();
}, []);


const HandleSave=async(e)=>{
e.preventDefault();
setSaving(true);
try {
 let url = photo;

// Upload only if the user selected a new file
if (photo && typeof photo !== "string") {
    url = await CloudinaryServices.ImgUpload(photo);
}
  
let data={
    phoneNumber:phoneNumber,
    gender:gender,
    dob:dob,
    address:address,
    college:college,
    university:university,
    course:course,
    branch:branch,
    semester:semester,
    cgpa:cgpa,
    skills:skills,
    projectName:projectName,
    projectDes:projectDes,
    technologies:technologies,
    github:github,
    linkedin:linkedin,
    about:about,
    photo:url,
}
let res=await StudentProfileService.saveProfile(data);
if(res===1){
    toast.success("Profile is Updated Successfully");
    nav("/profile");
}else{
    toast.error("Something Went Wrong")
}
} finally {
  setSaving(false);
}
}

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Edit Profile</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <Link to="/profile">My Profile</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Edit Profile</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    <div className="container py-5">

      <div className="edit-profile-card">

        <h2 className="text-center mb-4 profile-title">
          Edit Profile
        </h2>

        {/* Profile Photo */}

        <div className="text-center mb-5" data-aos="zoom-in">


    {photo ? (
  <img
    src={
      typeof photo === "string"
        ? photo
        : URL.createObjectURL(photo)
    }
    alt="Profile"
    className="profile-image"
  />
) : (
    <div className="no-photo">
      <h6>No Photo Uploaded</h6>
    </div>
  )}

  <div className="mt-3">
    <input
      type="file"
      className="form-control"
      accept="image/*"
      onChange={(e) => setphoto(e.target.files[0])}
    />
  </div>

</div>

        {/* Personal Information */}

        <div className="section-card " data-aos="fade-right">

          <div className="section-title bg-success text-white" >
            👤 Personal Information
          </div>

          <div className="row text-black">

            <div className="col-md-6 mb-3 ">
              <label>Full Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                readOnly

              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                readOnly
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Phone Number</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter phone number"
                value={phoneNumber}
                onChange={(e)=>{
                setphoneNumber(e.target.value)
                }}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Gender</label>

              <select className="form-select"
                value={gender}
                onChange={(e)=>{
                setgender(e.target.value)
                }}>
                <option>Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

            </div>

            <div className="col-md-6 mb-3">
              <label>Date of Birth</label>

              <input
                type="date"
                className="form-control"
                  value={dob}
                onChange={(e)=>{
                setdob(e.target.value)
                }}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Address</label>

              <textarea
                rows="2"
                className="form-control"
                placeholder="Enter Address"
                  value={address}
                onChange={(e)=>{
                setaddress(e.target.value)
                }}
              ></textarea>
            </div>

          </div>

        </div>

        {/* Academic Information */}

        <div className="section-card " data-aos="fade-left">

          <div className="section-title  bg-success text-white">
            🎓 Academic Information
          </div>

          <div className="row text-black">

            <div className="col-md-6 mb-3">
              <label>College</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter College Name"
                  value={college}
                onChange={(e)=>{
                setcollege(e.target.value)
                }}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>University</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter University"
                  value={university}
                onChange={(e)=>{
                setuniversity(e.target.value)
                }}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Course</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Course"
                  value={course}
                onChange={(e)=>{
                setcourse(e.target.value)
                }}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Branch</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Branch"
                  value={branch}
                onChange={(e)=>{
                setbranch(e.target.value)
                }}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Semester</label>

              <select className="form-select"
                value={semester}
                onChange={(e)=>{
                setsemester(e.target.value)
                }}>
                <option>Select Semester</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
              </select>

            </div>

            <div className="col-md-6 mb-3">
              <label>CGPA</label>

              <input
                type="number"
                className="form-control"
                placeholder="Enter CGPA"
                  value={cgpa}
                onChange={(e)=>{
                setcgpa(e.target.value)
                }}
              />
            </div>

          </div>

        </div>

        {/* Skills */}

        <div className="section-card" data-aos="fade-right">

          <div className="section-title  bg-success text-white">
            💻 Skills
          </div>

          <textarea
            rows="3"
            className="form-control"
            placeholder="Example: React, Firebase, HTML, CSS"
              value={skills}
                onChange={(e)=>{
                setskills(e.target.value)
                }}
          ></textarea>

        </div>

        {/* Projects */}

        <div className="section-card" data-aos="fade-left">

          <div className="section-title  bg-success text-white">
            📂 Projects
          </div>

          <div className="mb-3 text-black">
            <label>Project Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Placement Management System"
                value={projectName}
                onChange={(e)=>{
                setprojectName(e.target.value)
                }}
            />
          </div>

          <div className="mb-3 text-black">
            <label>Technologies Used</label>
            <input
              type="text"
              className="form-control"
              placeholder="React, Firebase, Bootstrap"
                value={technologies}
                onChange={(e)=>{
                settechnologies(e.target.value)
                }}
            />
          </div>

          <div className=" text-black">
            <label>Project Description</label>
            <textarea
              rows="3"
              className="form-control"
                value={projectDes}
                onChange={(e)=>{
                setprojectDes(e.target.value)
                }}
            ></textarea>
          </div>

        </div>

        {/* Professional Links */}

        <div className="section-card" data-aos="fade-right">

          <div className="section-title  bg-success text-white">
            🔗 Professional Links
          </div>

          <div className="row  text-black">

            <div className="col-md-6 mb-3">
              <label>GitHub</label>
              <input
                type="text"
                className="form-control"
                placeholder="GitHub Profile Link"
                  value={github}
                onChange={(e)=>{
                setgithub(e.target.value)
                }}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>LinkedIn</label>
              <input
                type="text"
                className="form-control"
                placeholder="LinkedIn Profile Link"
                  value={linkedin}
                onChange={(e)=>{
                setlinkedin(e.target.value)
                }}
              />
            </div>

          </div>

        </div>

        {/* About */}

        <div className="section-card" data-aos="fade-left">

          <div className="section-title  bg-success text-white">
            📝 About Me
          </div>

          <textarea
            rows="4"
            className="form-control"
            placeholder="Write something about yourself..."
              value={about}
                onChange={(e)=>{
                setabout(e.target.value)
                }}
          ></textarea>

        </div>

        <button className="save-btn mt-4  bg-success text-white" disabled={saving} onClick={HandleSave} >
          {saving ? "Saving..." : "Save Profile"}
        </button>

      </div>

    </div>
    </>
  );
}

export default EditProfile;