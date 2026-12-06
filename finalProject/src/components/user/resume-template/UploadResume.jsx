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
    const uploadingRef = useRef(false);

    const handleUpload = async () => {

        if (uploadingRef.current) return;

        // Check if resume is selected
        if (!resume) {
            toast.error("Please Select a Resume");
            return;
        }

        // Allowed file types
        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        const allowedExtensions = ["pdf", "doc", "docx"];

        const extension = resume.name
            .split(".")
            .pop()
            .toLowerCase();

        if (
            !allowedExtensions.includes(extension) ||
            (resume.type &&
                resume.type !== "application/octet-stream" &&
                !allowedTypes.includes(resume.type))
        ) {
            toast.error("Please upload PDF, DOC or DOCX file");
            return;
        }

        // Check empty file
        if (resume.size === 0) {
            toast.error("Selected file is empty");
            return;
        }

        // Check file size
        if (resume.size > 5 * 1024 * 1024) {
            toast.error("File size must not exceed 5 MB");
            return;
        }

        try {

            uploadingRef.current = true;
            setLoading(true);

            // Check authentication
            const user = await waitForAuth();

            if (!user) {
                toast.error("Please Login First");
                return;
            }

            // Upload resume to Cloudinary
            const resumeUrl =
                await CloudinaryServices.ResumeUpload(resume);

            if (
                typeof resumeUrl !== "string" ||
                !resumeUrl.trim()
            ) {
                toast.error("Failed to Upload Resume");
                return;
            }

            // Save resume details in Firestore
            const result = await ResumeServices.SaveResume(
                user,
                resumeUrl,
                resume.name
            );

            if (result === 1) {

                toast.success("Resume Uploaded Successfully");

                setResume(null);

                // Reset file input
                if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                }

            } else {
                toast.error("Failed to Save Resume");
            }

        } catch (error) {

            console.error("Resume Upload Error:", error);

            toast.error(
                error?.response?.data?.error?.message ||
                error?.message ||
                "Failed to Upload Resume"
            );

        } finally {

            uploadingRef.current = false;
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

                                <span className="mx-2 slash">
                                    /
                                </span>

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

                                {/* Card Header */}

                                <div
                                    className="card-header text-center py-4"
                                    style={{
                                        backgroundColor: "#e8f5e9"
                                    }}
                                >

                                    <i className="fas fa-file-upload fa-3x mb-3 text-success"></i>

                                    <h3 className="mb-0 text-success">
                                        Upload Your Resume
                                    </h3>

                                    <small className="text-muted">
                                        PDF, DOC or DOCX files are accepted
                                    </small>

                                </div>

                                {/* Card Body */}

                                <div className="card-body p-4">

                                    {/* Instructions */}

                                    <div className="alert alert-success">

                                        <strong>Instructions</strong>

                                        <ul className="mb-0 mt-2">

                                            <li>
                                                Upload your latest Resume.
                                            </li>

                                            <li>
                                                Maximum file size: 5 MB.
                                            </li>

                                            <li>
                                                Supported formats: PDF, DOC, DOCX.
                                            </li>

                                        </ul>

                                    </div>

                                    {/* File Input */}

                                    <div className="mb-4">

                                        <label
                                            htmlFor="resumeFile"
                                            className="font-weight-bold"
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

                                    {/* Selected File Details */}

                                    {resume && (

                                        <div className="card border-success mb-4">

                                            <div className="card-body">

                                                <h5 className="text-success">
                                                    Selected File
                                                </h5>

                                                <p className="mb-1 text-break">

                                                    <strong>Name: </strong>

                                                    {resume.name}

                                                </p>

                                                <p className="mb-1">

                                                    <strong>Type: </strong>

                                                    {resume.type ||
                                                        resume.name
                                                            .split(".")
                                                            .pop()
                                                            .toUpperCase()}

                                                </p>

                                                <p className="mb-3">

                                                    <strong>Size: </strong>

                                                    {(
                                                        resume.size /
                                                        1024 /
                                                        1024
                                                    ).toFixed(2)} MB

                                                </p>

                                                {/* Remove Selected File */}

                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger btn-sm"
                                                    disabled={loading}
                                                    onClick={() => {

                                                        setResume(null);

                                                        if (fileInputRef.current) {
                                                            fileInputRef.current.value = "";
                                                        }

                                                    }}
                                                >

                                                    <i className="fas fa-trash mr-2"></i>

                                                    Remove File

                                                </button>

                                            </div>

                                        </div>

                                    )}

                                    {/* Upload Button */}

                                    <button
                                        type="button"
                                        className="btn btn-success btn-lg btn-block"
                                        disabled={loading || !resume}
                                        onClick={handleUpload}
                                    >

                                        {loading ? (

                                            <>

                                                <span
                                                    className="spinner-border spinner-border-sm mr-2"
                                                    role="status"
                                                    aria-hidden="true"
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

                                {/* Card Footer */}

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