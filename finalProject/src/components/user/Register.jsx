import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import StudentRegisterServices from "../../services/StudentRegisterServices";
import { toast } from "react-toastify";
import CompanyRegisterServices from "../../services/CompanyRegisterServices";
import { PacmanLoader } from "react-spinners";

function Register() {
  const [student, setStudent] = useState(true);
  const [fullName, setfullName] = useState("");
  const [studentEmail, setstudentEmail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");

  const [companyName, setcompanyName] = useState("");
  const [ownerName, setownerName] = useState("");
  const [companyEmail, setcompanyEmail] = useState("");
  const [address, setaddress] = useState("");
  const [companyPassword, setcompanyPassword] = useState("");
  const [confirmPass, setconfirmPass] = useState("");
  const [load, setLoad] = useState(false);

  const nav = useNavigate();

  const HandleForm = async (e) => {
    e.preventDefault();

    if (student) {
      if (!fullName.trim() || !studentEmail.trim() || !password) {
        toast.warning("Please fill in all required fields.");
        return;
      }
      if (password.length < 6) {
        toast.warning("Password must be at least 6 characters.");
        return;
      }
      if (password !== confirmPassword) {
        toast.error("Passwords do not match.");
        return;
      }

      setLoad(true);
      let data = {
        fullName: fullName.trim(),
        email: studentEmail.trim(),
        password: password,
        confirmPassword: confirmPassword,
      };
      let res = await StudentRegisterServices.Add(data);
      setLoad(false);

      if (res?.ok) {
        toast.success("You have been registered successfully!");
        nav("/");
      } else {
        toast.error(res?.message || "Failed to register.");
      }
    } else {
      if (!companyName.trim() || !ownerName.trim() || !companyEmail.trim() || !address.trim() || !companyPassword) {
        toast.warning("Please fill in all required company fields.");
        return;
      }
      if (companyPassword.length < 6) {
        toast.warning("Password must be at least 6 characters.");
        return;
      }
      if (companyPassword !== confirmPass) {
        toast.error("Passwords do not match.");
        return;
      }

      setLoad(true);
      let data = {
        companyName: companyName.trim(),
        ownerName: ownerName.trim(),
        email: companyEmail.trim(),
        address: address.trim(),
        companyPassword: companyPassword,
        confirmPass: confirmPass,
      };
      let res = await CompanyRegisterServices.Add(data);
      setLoad(false);

      if (res?.ok) {
        toast.success("Your company has been registered successfully!");
        nav("/company");
      } else {
        toast.error(res?.message || "Failed to register company.");
      }
    }
  };

  if (load) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <PacmanLoader color="#8DB600" />
      </div>
    );
  }

  return (
    <>
      <style>{`
        .register-wrapper {
          position: relative;
          max-width: 600px;
          margin: auto;
          overflow: hidden;
        }
        .register-form {
          width: 100%;
          transition: opacity .35s ease, transform .35s ease;
        }
        .student-form {
          position: relative;
          opacity: 1;
          transform: translateX(0);
        }
        .company-form {
          position: absolute;
          top: 0;
          left: 0;
          opacity: 0;
          pointer-events: none;
          visibility: hidden;
          transform: translateX(30px);
        }
        .register-wrapper.active .student-form {
          position: absolute;
          top: 0;
          left: 0;
          opacity: 0;
          pointer-events: none;
          visibility: hidden;
          transform: translateX(-30px);
        }
        .register-wrapper.active .company-form {
          position: relative;
          opacity: 1;
          pointer-events: auto;
          visibility: visible;
          transform: translateX(0);
        }
      `}</style>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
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

      <div className="text-center mt-4">
        <button
          type="button"
          className={student ? "btn btn-primary mx-2" : "btn btn-outline-primary mx-2"}
          onClick={() => setStudent(true)}
        >
          Student
        </button>

        <button
          type="button"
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

                <input
                  className="form-control mb-3"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setfullName(e.target.value)}
                  required
                />
                <input
                  className="form-control mb-3"
                  type="email"
                  placeholder="Email"
                  value={studentEmail}
                  onChange={(e) => setstudentEmail(e.target.value)}
                  required
                />
                <input
                  className="form-control mb-3"
                  type="password"
                  placeholder="Password (min 6 characters)"
                  value={password}
                  onChange={(e) => setpassword(e.target.value)}
                  required
                />
                <input
                  className="form-control mb-3"
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setconfirmPassword(e.target.value)}
                  required
                />

                <button className="btn btn-primary w-100" type="submit">
                  Register
                </button>
                <div className="text-center mt-3">
                  <span className="text-muted">Already registered? </span>
                  <Link to="/login">Log In</Link>
                </div>
              </form>
            </div>

            {/* Company Form */}
            <div className="register-form company-form">
              <form className="p-4 border rounded bg-white" onSubmit={HandleForm}>
                <h2 className="mb-4">Register as Company</h2>
                <input
                  className="form-control mb-3"
                  id="cn"
                  placeholder="Company Name"
                  value={companyName}
                  onChange={(e) => setcompanyName(e.target.value)}
                  required
                />
                <input
                  className="form-control mb-3"
                  placeholder="Owner Name"
                  value={ownerName}
                  onChange={(e) => setownerName(e.target.value)}
                  required
                />
                <input
                  className="form-control mb-3"
                  type="email"
                  placeholder="Company Email"
                  value={companyEmail}
                  onChange={(e) => setcompanyEmail(e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setaddress(e.target.value)}
                  required
                />
                <input
                  className="form-control mb-3"
                  type="password"
                  placeholder="Password (min 6 characters)"
                  value={companyPassword}
                  onChange={(e) => setcompanyPassword(e.target.value)}
                  required
                />
                <input
                  className="form-control mb-3"
                  value={confirmPass}
                  onChange={(e) => setconfirmPass(e.target.value)}
                  type="password"
                  placeholder="Confirm Password"
                  required
                />

                <button className="btn btn-primary w-100" type="submit">
                  Register
                </button>
                <div className="text-center mt-3">
                  <span className="text-muted">Already registered? </span>
                  <Link to="/login">Log In</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Register;
