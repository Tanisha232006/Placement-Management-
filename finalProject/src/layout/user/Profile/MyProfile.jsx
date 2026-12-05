import { useEffect, useState } from "react";
import "./MyProfile.css";
import { Link, useNavigate } from "react-router-dom";

import {
  FaUserEdit,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaUniversity,
  FaCode,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import AuthServices from "../../../services/AuthServices";
import StudentProfileService from "../../../services/StudentProfileService";

function MyProfile() {
  const nav = useNavigate();
  const name = AuthServices.getName();
  const email = AuthServices.getEmail();

  const [profile, setprofile] = useState(null);

  const loadProfile = async () => {
    let data = await StudentProfileService.getProfile();
    if (data) {
      setprofile(data);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);
const calculateProfileCompletion = () => {

    if (!profile) return 0;

    const fields = [
        profile.photo,
        profile.phone,
        profile.gender,
        profile.dob,
        profile.address,
        profile.college,
        profile.university,
        profile.course,
        profile.branch,
        profile.semester,
        profile.cgpa,
        profile.skills,
        profile.projectName,
        profile.technologies,
        profile.projectDescription,
        profile.github,
        profile.linkedin,
        profile.about
    ];

    const filledFields = fields.filter(field => field && field !== "").length;
    return Math.round((filledFields / fields.length) * 100);
   
};
const percentage = profile ? calculateProfileCompletion() : 0;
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
              <h1 className="text-white font-weight-bold">My Profile</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>My Profile</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container py-5">

      <div className="row">

        {/* LEFT SIDE */}

        <div className="col-lg-4">

          <div className="profile-card">

            <img
    src={
        profile?.photo
            ? profile.photo
            : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
    }
    alt="Profile"
    className="profile-img"
/>
              
            <h3>{name} </h3>

            <p className="text-muted">
             {profile?.course}
            </p>

            <p className="text-muted">
          {email}
            </p>

            <div className="mt-4">

              <div className="d-flex justify-content-between mb-2">
                <span>Profile Completion</span>
                <span>{percentage}%</span>
              </div>

              <div className="progress">
                <div
                  className="progress-bar bg-success"
                 style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>

<Link to="/editprofile" > 
            <button className="edit-profile-btn mt-4">
              <FaUserEdit /> Edit Profile
            </button>
              </Link>


          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="col-lg-8">
               {/* About */}

          <div className="card shadow-sm border-0 mb-4">

            <div className="profile-section-header">
              <h5 className="mb-0"> <FaUserEdit className="me-2" /> About Me</h5>
            </div>

            <div className="card-body">

          <p className={profile?.about ? "text-dark" : "text-muted fst-italic"}>
  {profile?.about || "Not Added Yet"}
</p>
            </div>

          </div>


          {/* Personal Information */}

          <div className="card shadow-sm border-0 mb-4 ">

            <div className="profile-section-header">
              <h5 className="mb-0">Personal Information</h5>
            </div>

            <div className="card-body">

              <div className="row">

                <div className="col-md-6 mb-3">
                  <strong><FaEnvelope /> Email</strong>
                  <p>{email}</p>
                </div>

                <div className="col-md-6 mb-3">
                  <strong><FaPhoneAlt /> Phone</strong>
                  <p className={profile?.phone ? "text-dark" : "text-muted fst-italic"}>
  {profile?.phone || "Not Added Yet"}
</p>
                </div>

                <div className="col-md-6 mb-3">
                  <strong>Gender</strong>
                  <p className={profile?.gender ? "text-dark" : "text-muted fst-italic"}>
  {profile?.gender || "Not Added Yet"}
</p>
                </div>

                <div className="col-md-6 mb-3">
                  <strong>DOB</strong>
                  <p className={profile?.dob ? "text-dark" : "text-muted fst-italic"}>
  {profile?.dob || "Not Added Yet"}
</p>
                </div>

                <div className="col-md-12">
                  <strong><FaMapMarkerAlt /> Address</strong>
                  <p className={profile?.address ? "text-dark" : "text-muted fst-italic"}>
  {profile?.address || "Not Added Yet"}
</p>
                </div>

              </div>

            </div>

          </div>

          {/* Academic */}

          <div className="card shadow-sm border-0 mb-4">

            <div className="profile-section-header">
              <h5 className="mb-0">Academic Information</h5>
            </div>

            <div className="card-body">

              <div className="row">

                <div className="col-md-6">
                  <strong><FaUniversity /> College</strong>
                  <p className={profile?.college ? "text-dark" : "text-muted fst-italic"}>
  {profile?.college || "Not Added Yet"}
</p>
                </div>

                <div className="col-md-6">
                  <strong>University</strong>
                  <p className={profile?.university ? "text-dark" : "text-muted fst-italic"}>
  {profile?.university || "Not Added Yet"}
</p>
                </div>

                <div className="col-md-6">
                  <strong>Course</strong>
                   <p className={profile?.course ? "text-dark" : "text-muted fst-italic"}>
  {profile?.course || "Not Added Yet"}
</p>
                </div>

                <div className="col-md-6">
                  <strong>Branch</strong>
                 <p className={profile?.branch ? "text-dark" : "text-muted fst-italic"}>
  {profile?.branch || "Not Added Yet"}
</p>
                </div>

                <div className="col-md-6">
                  <strong>Semester</strong>
                  <p className={profile?.semester ? "text-dark" : "text-muted fst-italic"}>
  {profile?.semester || "Not Added Yet"}
</p>
                </div>

                <div className="col-md-6">
                  <strong>CGPA</strong>
                  <p className={profile?.cgpa ? "text-dark" : "text-muted fst-italic"}>
  {profile?.cgpa || "Not Added Yet"}
</p>
                </div>

              </div>

            </div>

          </div>

          {/* Skills */}

          <div className="card shadow-sm border-0 mb-4">
            <div className="profile-section-header">
              <h5 className="mb-0"><FaCode /> Skills</h5>
            </div>
            <div className="card-body">
              <p className={profile?.skills ? "text-dark" : "text-muted fst-italic"}>
  {profile?.skills || "Not Added Yet"}
</p>
            </div>

          </div>

          {/* Resume */}

          {/* <div className="card shadow-sm border-0 mb-4">

            <div className="card-header text-success ">
              <h5><FaFilePdf /> Resume</h5>
            </div>

            <div className="card-body">

              <button className="btn btn-outline-success">
                View Resume
              </button>

            </div>

          </div> */}
          
          <div className="card shadow-sm border-0 mb-4">
            <div className="profile-section-header">
              <h5 className="mb-0"><FaCode /> Projects </h5>
            </div>
            <div className="card-body">
      <h5>Project Name</h5>   <p className={profile?.projectName ? "text-dark" : "text-muted fst-italic"}>
  {profile?.projectName || "Not Added Yet"}
</p>
      <br/>
      <br/>

         <h5>Project Description</h5>    <p className={profile?.projectDescription ? "text-dark" : "text-muted fst-italic"}>
  {profile?.projectDescription || "Not Added Yet"}
</p>
      <br/>
      <br/>
       <h5>Technologies Used</h5>      <p className={profile?.technologies ? "text-dark" : "text-muted fst-italic"}>
  {profile?.technologies || "Not Added Yet"}
</p>

             
            </div>

          </div>


          {/* Links */}

          <div className="card shadow-sm border-0 mb-4">

            <div className="profile-section-header">
              <h5 className="mb-0">Professional Links</h5>
            </div>

            <div className="card-body">

              <p><FaGithub color="black"/> <span className="text-black">Github Link : </span>{ <p className={profile?.github ? "text-dark" : "text-muted fst-italic"}>
  {profile?.github || "Not Added Yet"}
</p>}</p>

              <p><FaLinkedin color="black" /><span className="text-black"> Linkedin: </span> <p className={profile?.linkedin ? "text-dark" : "text-muted fst-italic"}>
  {profile?.linkedin || "Not Added Yet"}
</p></p>

            </div>

          </div>

       <button
    className="edit-profile-btn mt-4"
    onClick={() => nav("/editprofile")}
>
    <FaUserEdit className="me-2"/>
    Edit Profile
</button>
        </div>

      </div>

    </div>
    </>
  );
}

export default MyProfile;