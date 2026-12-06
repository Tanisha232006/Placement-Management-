import { useState } from "react";
import { Link } from "react-router-dom";
import AuthServices from "../../services/AuthServices";
import { toast } from "react-toastify";
import { FaLock, FaEnvelope } from "react-icons/fa";

function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            await AuthServices.forgotPassword(email);

            toast.success(
                "If an account exists, a password reset link will be sent to your email."
            );

            setEmail("");

        } catch (error) {
            console.log(error);

            if (error.code === "auth/invalid-email") {
                toast.error("Please enter a valid email");
            } else if (error.code === "auth/user-not-found") {
                toast.success(
                    "If an account exists, a reset link will be sent."
                );
            } else {
                toast.error("Unable to send reset link. Try again.");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <section
                className="section-hero overlay inner-page bg-image"
                style={{
                    backgroundImage: 'url("/images/hero_1.jpg")'
                }}
            >
                <div className="container">
                    <h1 className="text-white font-weight-bold">
                        Forgot Password
                    </h1>

                    <Link to="/">Home</Link>
                    <span className="text-white">
                        {" / Forgot Password"}
                    </span>
                </div>
            </section>

            <section className="site-section bg-light">
                <div className="container">

                    <div className="row justify-content-center">

                        <div className="col-md-6">

                            <div className="card shadow border-0 p-5">

                                <div className="text-center mb-4">

                                    <FaLock
                                        size={45}
                                        color="#28a745"
                                    />

                                    <h3 className="mt-3">
                                        Forgot Password?
                                    </h3>

                                    <p className="text-muted">
                                        Enter your registered email
                                        to reset your password.
                                    </p>

                                </div>

                                <form onSubmit={handleSubmit}>

                                    <div className="form-group">

                                        <label>
                                            <FaEnvelope /> Email Address
                                        </label>

                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                            required
                                        />

                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-block"
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Sending..."
                                            : "Send Reset Link"}
                                    </button>

                                    <div className="text-center mt-4">

                                        <Link to="/login">
                                            ← Back to Login
                                        </Link>

                                    </div>

                                </form>

                            </div>

                        </div>

                    </div>

                </div>
            </section>
        </>
    );
}

export default ForgotPassword;