import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PacmanLoader } from "react-spinners";
import { toast } from "react-toastify";
import UserServices from "../../services/UserServices";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [load, setLoad] = useState(false);

  const nav = useNavigate();

  const redirectByRole = (userType) => {
    if (userType === 1) {
      toast.success("Admin Login successfully");
      nav("/admin");
    } else if (userType === 2) {
      toast.success("Company Login successfully");
      nav("/company");
    } else if (userType === 3) {
      toast.success("Student Login successfully");
      nav("/");
    }
  };

  const handleForm = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.warning("Please enter both email and password.");
      return;
    }

    setLoad(true);
    const res = await UserServices.login(email.trim(), password);
    setLoad(false);

    if (res?.ok) {
      redirectByRole(res.userType);
    } else {
      toast.error(res?.message || "Failed to Login");
    }
  };

  const handleGoogleLogin = async () => {
    setLoad(true);
    const res = await UserServices.GoogleLogin();
    setLoad(false);

    if (res?.ok) {
      redirectByRole(res.userType);
    } else {
      toast.error(res?.message || "Google sign-in failed.");
    }
  };

  return (
    <>
      {load ? (
        <div className="d-flex justify-content-center align-items-center vh-100">
          <PacmanLoader color="#8DB600" />
        </div>
      ) : (
        <>
          <section
            className="section-hero overlay inner-page bg-image"
            style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
            id="home-section"
          >
            <div className="container">
              <div className="row">
                <div className="col-md-7">
                  <h1 className="text-white font-weight-bold">Login</h1>
                  <div className="custom-breadcrumbs">
                    <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                    <span className="text-white">
                      <strong>Log In</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="site-section">
            <div className="container">
              <div className="row d-flex justify-content-center">
                <div className="col-lg-6">
                  <h2 className="mb-4">Log In To CampusConnect</h2>
                  <form className="p-4 border rounded" onSubmit={handleForm}>
                    <div className="row form-group">
                      <div className="col-md-12 mb-3 mb-md-0">
                        <label className="text-black" htmlFor="loginEmail">
                          Email
                        </label>
                        <input
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          type="email"
                          id="loginEmail"
                          className="form-control"
                          placeholder="Email address"
                          required
                        />
                      </div>
                    </div>
                    <div className="row form-group mb-4">
                      <div className="col-md-12 mb-3 mb-md-0">
                        <label className="text-black" htmlFor="loginPassword">
                          Password
                        </label>
                        <input
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          type="password"
                          id="loginPassword"
                          className="form-control"
                          placeholder="Password"
                          required
                        />
                        
                      </div>
                    </div>
                    <div className="text-right mb-3">
    <Link
        to="/forgot-password"
        style={{
            color: "#28a745",
            fontWeight: "500"
        }}
    >
        Forgot Password?
    </Link>
</div>
                    <div className="row form-group mb-3">
                      <div className="col-md-12">
                        <button
                          type="submit"
                          className="btn px-4 btn-primary text-white w-100"
                        >
                          Log In
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-light btn-lg d-flex align-items-center justify-content-center shadow-sm border rounded-pill px-4 py-2 w-100"
                      onClick={handleGoogleLogin}
                    >
                      <img
                        src="https://img.icons8.com/color/48/000000/google-logo.png"
                        alt="Google Logo"
                        className="me-2"
                        width={24}
                        height={24}
                      />
                      <span className="submitting ml-2">Continue with Google</span>
                    </button>

                    <div className="text-center mt-3">
                      <span className="text-muted">Don&apos;t have an account? </span>
                      <Link to="/register">Register here</Link>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}

export default Login;
