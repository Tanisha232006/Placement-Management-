import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { waitForAuth } from "../../../Firebase";
import ResumeServices from "../../../services/ResumeServices";
import CloudinaryServices from "../../../services/CloudinaryServices";
import { toast } from "react-toastify";

function UploadResume() {

    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(false);

    const fileInputRef = useRef(null);

    const handleUpload = async () => {

        if (loading) return;

        if (!resume) {
            toast.error("Please Select a Resume");
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        if (!allowedTypes.includes(resume.type)) {
            toast.error("Please upload PDF, DOC or DOCX file");
            return;
        }

        if (resume.size === 0) {
            toast.error("Selected file is empty");
            return;
        }

        if (resume.size > 5 * 1024 * 1024) {
            toast.error("File size must be less than 5 MB");
            return;
        }

        try {
            setLoading(true);

            const user = await waitForAuth();

            if (!user) {
                toast.error("Please Login First");
                return;
            }

            const resumeUrl =
                await CloudinaryServices.ResumeUpload(resume);

            if (!resumeUrl) {
                toast.error("Failed to Upload Resume");
                return;
            }

<<<<<<< Updated upstream
            console.log("Uploaded Resume URL:", resumeUrl);
=======
                <div className="card-header  text-white text-center py-4">
>>>>>>> Stashed changes

            const result = await ResumeServices.SaveResume(
                user,
                resumeUrl,
                resume.name
            );

<<<<<<< Updated upstream
            if (result === 1) {
                toast.success("Resume Uploaded Successfully");

                setResume(null);
=======
                  <h3 className="mb-0">
                    Upload Your Resume
                  </h3>

                  <small className="text-black">
                    PDF, DOC or DOCX files are accepted
                  </small>
>>>>>>> Stashed changes

                if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                }

            } else {
                toast.error("Failed to Save Resume");
            }

        } catch (error) {
            console.error("Resume Upload Error:", error);

            toast.error(
                error.response?.data?.error?.message ||
                "Failed to Upload Resume"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Hero Section */}

            <section
                className="section-hero overlay inner-page bg-image"
                style={{
                    backgroundImage: 'url("/images/hero_1.jpg")'
                }}
                id="home-section"
            >
                <div className="container">
                    <div className="row">
                        <div className="col-md-8">

                            <h1 className="text-white font-weight-bold">
                                <strong>Upload Your Resume</strong>
                            </h1>

                            <div className="custom-breadcrumbs">
                                <Link to="/">Home</Link>

                                <span className="mx-2 slash">/</span>

<<<<<<< Updated upstream
                                <span className="text-white">
                                    <strong>Upload Resume</strong>
                                </span>
                            </div>
=======
                  {resume && (

                    <div className="card border-success mb-4">

                      <div className="card-body">

                        <h5 className="text-success">
                          Selected File
                        </h5>

                        <p className="mb-1">
                          <strong>Name :</strong> {resume.name}
                        </p>

                        <p className="mb-1">
                          <strong>Type :</strong> {resume.type}
                        </p>

                        <p className="mb-0">
                          <strong>Size :</strong>{" "}
                          {(resume.size / 1024 / 1024).toFixed(2)} MB
                        </p>

                      </div>
>>>>>>> Stashed changes

                        </div>
                    </div>
<<<<<<< Updated upstream
=======

                  )}

                  <button
                    className="btn btn-success btn-lg btn-block"
                    disabled={loading}
                    onClick={handleUpload}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm mr-2"
                          role="status"
                        ></span>

                        Uploading...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-cloud-upload-alt mr-2"></i>
                        Upload Resume
                      </>
                    )}
                  </button>

>>>>>>> Stashed changes
                </div>
            </section>

            {/* Upload Section */}

            <section className="site-section bg-light">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">

                            <div className="card shadow border-0">

                                <div className="card-header bg-primary text-white text-center py-4">

                                    <i className="fas fa-file-upload fa-3x mb-3"></i>

                                    <h3 className="mb-0 text-white">
                                        Upload Your Resume
                                    </h3>

                                    <small className="text-white-50">
                                        PDF, DOC or DOCX files are accepted
                                    </small>

                                </div>

                                <div className="card-body p-5">

                                    <div className="alert alert-info">

                                        <strong>Instructions</strong>

                                        <ul className="mb-0 mt-2">
                                            <li>Upload your latest Resume.</li>
                                            <li>Maximum file size: 5 MB.</li>
                                            <li>Supported formats: PDF, DOC, DOCX.</li>
                                        </ul>

                                    </div>

                                    <div className="mb-4">

                                        <label
                                            htmlFor="resumeFile"
                                            className="form-label font-weight-bold"
                                        >
                                            Select Resume
                                        </label>

                                        <input
                                            id="resumeFile"
                                            ref={fileInputRef}
                                            type="file"
                                            className="form-control"
                                            accept=".pdf,.doc,.docx"
                                            disabled={loading}
                                            onChange={(e) =>
                                                setResume(
                                                    e.target.files?.[0] || null
                                                )
                                            }
                                        />

                                    </div>

                                    {resume && (

                                        <div className="card border-primary mb-4">

                                            <div className="card-body">

                                                <h5 className="text-primary">
                                                    Selected File
                                                </h5>

                                                <p className="mb-1">
                                                    <strong>Name: </strong>
                                                    {resume.name}
                                                </p>

                                                <p className="mb-1">
                                                    <strong>Type: </strong>
                                                    {resume.type}
                                                </p>

                                                <p className="mb-0">
                                                    <strong>Size: </strong>

                                                    {(resume.size / 1024 / 1024).toFixed(2)} MB
                                                </p>

                                            </div>
                                        </div>
                                    )}

                                    <button
                                        type="button"
                                        className="btn btn-primary btn-lg btn-block"
                                        disabled={loading}
                                        onClick={handleUpload}
                                    >
                                        {loading ? (
                                            <>
                                                <span
                                                    className="spinner-border spinner-border-sm mr-2"
                                                    role="status"
                                                ></span>

                                                Uploading...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-cloud-upload-alt mr-2"></i>

                                                Upload Resume
                                            </>
                                        )}
                                    </button>

                                </div>

                                <div className="card-footer text-center">

                                    <small className="text-muted">
                                        Upload your resume for job applications.
                                    </small>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default UploadResume;
