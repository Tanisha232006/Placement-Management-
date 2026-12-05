import React, { useState } from "react";
import { Link } from "react-router-dom";
import { waitForAuth } from "../../../Firebase";
import ResumeServices from "../../../services/ResumeServices";
import CloudinaryServices from "../../../services/CloudinaryServices";
import { toast } from "react-toastify";

function UploadResume() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    const user = await waitForAuth();

    if (!user) {
      toast.error("Please Login First");
      return;
    }

    if (!resume) {
      toast.error("Please Select a Resume");
      return;
    }

    try {
      setLoading(true);

      const resumeUrl = await CloudinaryServices.ResumeUpload(resume);

      await ResumeServices.SaveResume(
        user,
        resumeUrl,
        resume.name
      );

      toast.success("Resume Uploaded Successfully");
      setResume(null);
    } catch (error) {
      console.log(error);
      toast.error("Failed to Upload Resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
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

                <span className="text-white">
                  <strong>Upload Resume</strong>
                </span>
              </div>
            </div>
          </div>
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
                      <li>Maximum recommended size: 5 MB.</li>
                      <li>Supported formats: PDF, DOC, DOCX.</li>
                    </ul>

                  </div>

                  <div className="mb-4">

                    <label className="form-label font-weight-bold">
                      Select Resume
                    </label>

                    <input
                      type="file"
                      className="form-control"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResume(e.target.files[0])}
                    />

                  </div>

                  {resume && (

                    <div className="card border-primary mb-4">

                      <div className="card-body">

                        <h5 className="text-primary">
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

                    </div>

                  )}

                  <button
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
                    Your resume will be securely stored and can be viewed by
                    recruiters.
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