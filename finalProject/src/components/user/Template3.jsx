import React from "react";
import "./Template3.css";

function Template3({ resume,preview }) {
  return (
    <div className="template3">
 {preview === "true" && (
        <div className="watermark">
          Placement Management
        </div>
      )}
      {/* Left Sidebar */}

      <div className="left-panel">


        <div className="sidebar-section">
          <h3>Contact</h3>

          <p><strong>Email</strong></p>
          <p>{resume.Email}</p>

          <p><strong>Phone</strong></p>
          <p>{resume.Phone_Number}</p>

          <p><strong>Address</strong></p>
          <p>{resume.Address}</p>

          <p><strong>LinkedIn</strong></p>
          <p>{resume.Linkedin_Profile}</p>

          <p><strong>GitHub</strong></p>
          <p>{resume.Github_Profile}</p>
        </div>

        <div className="sidebar-section">
          <h3>Skills</h3>

          <div className="skill">
            <span>{resume.Skills}</span>
          </div>

        </div>

        <div className="sidebar-section">
          <h3>Languages</h3>

          <p>{resume.Languages}</p>

        </div>

        <div className="sidebar-section">
          <h3>Hobbies</h3>

          <p>{resume.Hobbies}</p>

        </div>

      </div>

      {/* Right Section */}

      <div className="right-panel">

        <div className="header">

          <h1>{resume.FullName}</h1>

          

        </div>

        <div className="section">

          <h2>Career Objective</h2>

          <p>{resume.Career_Objective}</p>

        </div>

        <div className="section">

          <h2>Education</h2>

          <div className="education-card">

            <h3>{resume.Degree}</h3>

            <p>{resume.College_Name}</p>

            <p>{resume.University_Name}</p>

            <p>
              <strong>Passing Year :</strong> {resume.Passing_Year}
            </p>

            <p>
              <strong>CGPA :</strong> {resume.CGPA}
            </p>

          </div>

        </div>
                {/* Projects */}

        <div className="section">

          <h2>Project</h2>

          <div className="project-card">

            <h3>{resume.Project_Title}</h3>

            <p>{resume.Project_Description}</p>

            <p>
              <strong>Technologies :</strong>{" "}
              {resume.Project_Technologies}
            </p>

          </div>

        </div>

        {/* Experience */}

        <div className="section">

          <h2>Experience</h2>

          <div className="experience-card">

            <p>{resume.Experience}</p>

          </div>

        </div>

        {/* Certifications & Achievements */}

        <div className="two-column">

          <div className="section">

            <h2>Certifications</h2>

            <div className="info-card">

              <p>{resume.Certifications}</p>

            </div>

          </div>

          <div className="section">

            <h2>Achievements</h2>

            <div className="info-card">

              <p>{resume.Achievements}</p>

            </div>

          </div>

        </div>

        {/* Declaration */}

        <div className="section">

          <h2>Declaration</h2>

          <div className="declaration">

            <p>
              I hereby declare that the information provided above is true and
              correct to the best of my knowledge and belief.
            </p>

            <div className="signature">

              <h4>{resume.FullName}</h4>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Template3;