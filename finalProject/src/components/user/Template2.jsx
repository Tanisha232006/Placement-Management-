import React from "react";
import "./Template2.css";

function Template2({ resume,preview}) {
  return (
    <div className="template2">
 {preview === "true" && (
        <div className="watermark">
          Placement Management
        </div>
      )}
      {/* Header */}

      <div className="t2-header">
        <h1>{resume.FullName}</h1>
       

        <div className="t2-contact">
          <span>📧 {resume.Email}</span>
          <span>📱 {resume.Phone_Number}</span>
          <span>📍 {resume.Address}</span>
        </div>

        <div className="t2-contact">
          <span>💼 {resume.Linkedin_Profile}</span>
          <span>💻 {resume.Github_Profile}</span>
        </div>
      </div>

      {/* Career Objective */}

      <div className="t2-card">
        <h2>Career Objective</h2>
        <p>{resume.Career_Objective}</p>
      </div>

      {/* Education & Skills */}

      <div className="t2-row">

        <div className="t2-card">

          <h2>Education</h2>

          <div className="education">

            <h4>{resume.Degree}</h4>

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

        <div className="t2-card">

          <h2>Skills</h2>

          <div className="skill-box">

            {resume.Skills &&
              resume.Skills.split(",").map((skill, index) => (
                <span className="skill-tag" key={index}>
                  {skill.trim()}
                </span>
              ))}

          </div>

        </div>

      </div>

      {/* Projects & Experience */}

      <div className="t2-row">

        <div className="t2-card">

          <h2>Projects</h2>

          <h4>{resume.Project_Title}</h4>

          <p>{resume.Project_Description}</p>

          <p>

            <strong>Technologies :</strong>{" "}

            {resume.Project_Technologies}

          </p>

        </div>

        <div className="t2-card">

          <h2>Experience</h2>

          <p>{resume.Experience}</p>

        </div>

      </div>

      {/* Certification & Achievement */}

      <div className="t2-row">

        <div className="t2-card">

          <h2>Certifications</h2>

          <p>{resume.Certifications}</p>

        </div>

        <div className="t2-card">

          <h2>Achievements</h2>

          <p>{resume.Achievements}</p>

        </div>

      </div>

      {/* Languages & Hobbies */}

      <div className="t2-row">

        <div className="t2-card">

          <h2>Languages</h2>

          <p>{resume.Languages}</p>

        </div>

        <div className="t2-card">

          <h2>Hobbies</h2>

          <p>{resume.Hobbies}</p>

        </div>

      </div>

      {/* Declaration */}

      <div className="t2-card">

        <h2>Declaration</h2>

        <p>
          I hereby declare that the information furnished above is true
          and correct to the best of my knowledge.
        </p>

        <div className="signature">

          <h4>{resume.FullName}</h4>

        </div>

      </div>

    </div>
  );
}

export default Template2;