import "./Template1.css";

function Template1({resume,preview}){

    return(
        <>
          <div className="resume" id="resume">

       {preview === "true" && (
        <div className="watermark">
          Placement Management
        </div>
      )}
      {/* LEFT SIDE */}

      <div className="left">

        <div className="profile">
          <h1>{resume.FullName}</h1>
          <h3>Resume</h3>
        </div>

        <div className="box">
          <h2>Contact</h2>

          <p><b>Email</b></p>
          <p>{resume.Email}</p>

          <p><b>Phone</b></p>
          <p>{resume.Phone_Number}</p>

          <p><b>Address</b></p>
          <p>{resume.Address}</p>

          <p><b>LinkedIn</b></p>
          <p>{resume.Linkedin_Profile}</p>

          <p><b>GitHub</b></p>
          <p>{resume.Github_Profile}</p>
        </div>

        <div className="box">
          <h2>Skills</h2>
          <p>{resume.Skills}</p>
        </div>

        <div className="box">
          <h2>Languages</h2>
          <p>{resume.Languages}</p>
        </div>

        <div className="box">
          <h2>Hobbies</h2>
          <p>{resume.Hobbies}</p>
        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="right">

        <div className="section">
          <h2>Career Objective</h2>
          <p>{resume.Career_Objective}</p>
        </div>

        <div className="section">
          <h2>Education</h2>

          <div className="item">
            <h3>{resume.Degree}</h3>

            <h4>{resume.College_Name}</h4>

            <p>{resume.University_Name}</p>

            <p>
              Passing Year : {resume.Passing_Year}
            </p>

            <p>
              CGPA : {resume.CGPA}
            </p>
          </div>

        </div>

        <div className="section">
          <h2>Project</h2>

          <div className="item">

            <h3>{resume.Project_Title}</h3>

            <p>{resume.Project_Description}</p>

            <p>
              <b>Technologies :</b>{" "}
              {resume.Project_Technologies}
            </p>

          </div>

        </div>

        <div className="section">
          <h2>Experience</h2>

          <p>{resume.Experience}</p>

        </div>

        <div className="section">
          <h2>Certifications</h2>

          <p>{resume.Certifications}</p>

        </div>

        <div className="section">
          <h2>Achievements</h2>

          <p>{resume.Achievements}</p>

        </div>

        <div className="section">
          <h2>Declaration</h2>

          <p>
            I hereby declare that the information
            furnished above is true and correct to the
            best of my knowledge.
          </p>

          <div className="signature">
            <h3>{resume.FullName}</h3>
          </div>

        </div>

      </div>

    </div>
        
        </>
    )


}
export default Template1