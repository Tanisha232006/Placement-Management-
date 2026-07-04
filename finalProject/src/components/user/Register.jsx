
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [student, setStudent] = useState(true);

  return (
    <>

    <style>{`
    
      
.register-wrapper{
position:relative;
width:600px;
height:420px;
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
              <form className="p-4 border rounded bg-white">
                <h2 className="mb-4">Register as Student</h2>

                <input className="form-control mb-3" placeholder="Full Name" />
                <input className="form-control mb-3" placeholder="Email" />
                <input className="form-control mb-3" type="password" placeholder="Password" />
                <input className="form-control mb-3" type="password" placeholder="Confirm Password" />

                <button className="btn btn-primary w-100">
                  Register
                </button>
              </form>
            </div>

            {/* Company Form */}
            <div className="register-form company-form">
              <form className="p-4 border rounded bg-white">
                <h2 className="mb-4">Register as Company</h2>

                <input className="form-control mb-3" placeholder="Company Name" />
                <input className="form-control mb-3" placeholder="Owner Name" />
                <input className="form-control mb-3" placeholder="Company Email" />
                <input type=""className="form-control mb-3" placeholder="Address" />

                <input className="form-control mb-3" type="password" placeholder="Password" />
                <input className="form-control mb-3" type="password" placeholder="Confirm Password" />

                <button className="btn btn-primary w-100">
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
