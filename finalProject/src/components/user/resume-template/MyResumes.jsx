import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ResumeServices from "../../../services/ResumeServices";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

import {
    FaFilePdf,
    FaTrash,
    FaPlus,
    FaUpload,
    FaEye
} from "react-icons/fa";

function MyResumes() {

    const [uploaded, setUploaded] = useState([]);
    const [created, setCreated] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadResumes = async () => {

        try {
            setLoading(true);

            const [u, c] = await Promise.all([
                ResumeServices.getMyUploadedResumes(),
                ResumeServices.getMyCreatedResumes()
            ]);

            setUploaded(u || []);
            setCreated(c || []);

        } catch (error) {
            console.error(error);
            toast.error("Failed to Load Resumes");

        } finally {
            setLoading(false);
        }
    };

<<<<<<< Updated upstream
    useEffect(() => {
        loadResumes();
    }, []);

    // Delete Uploaded Resume

    const handleDeleteUploaded = async (id) => {

        const confirm = await Swal.fire({
            title: "Delete Uploaded Resume?",
            text: "Are you sure you want to delete this resume?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            confirmButtonText: "Delete"
        });

        if (!confirm.isConfirmed) return;

        const res = await ResumeServices.deleteUploadedResume(id);

        if (res === 1) {
            toast.success("Resume Deleted");
            loadResumes();

        } else {
            toast.error("Failed to Delete Resume");
        }
    };

    // Delete Created Resume

    const handleDeleteCreated = async (id) => {

        const confirm = await Swal.fire({
            title: "Delete Built Resume?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            confirmButtonText: "Delete"
        });

        if (!confirm.isConfirmed) return;

        const res = await ResumeServices.deleteCreatedResume(id);

        if (res === 1) {
            toast.success("Resume Deleted");
            loadResumes();

        } else {
            toast.error("Failed to Delete Resume");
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
                        <div className="col-md-7">

                            <h1 className="text-white font-weight-bold">
                                My Resumes
                            </h1>

                            <div className="custom-breadcrumbs">

                                <Link to="/">Home</Link>

                                <span className="mx-2 slash">/</span>

                                <span className="text-white">
                                    <strong>My Resumes</strong>
                                </span>
=======
      <section className="site-section bg-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
            <h3 className="mb-2">Manage Your Resumes</h3>
            <div className="d-flex gap-2">
              <Link to="/uploadresume" className="btn btn-success mr-2">
                <FaUpload className="mr-1" /> Upload Resume PDF
              </Link>
              <Link to="/createresume" className="btn btn-primary">
                <FaPlus className="mr-1" /> Build New Resume
              </Link>
            </div>
          </div>
>>>>>>> Stashed changes

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Resume Section */}

            <section className="site-section bg-light">

                <div className="container">

                    <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

                        <h3 className="mb-2">
                            Manage Your Resumes
                        </h3>

                        <div className="d-flex gap-2">

                            <Link
                                to="/uploadresume"
                                className="btn btn-outline-primary mr-2"
                            >
                                <FaUpload className="mr-1" />
                                Upload Resume
                            </Link>

                            <Link
                                to="/createresume"
                                className="btn btn-primary"
                            >
                                <FaPlus className="mr-1" />
                                Build New Resume
                            </Link>

                        </div>
                    </div>

                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            />

                        </div>

                    ) : (

                        <div className="row">

                            {/* Uploaded Resumes */}

                            <div className="col-lg-6 mb-4">

                                <div className="card border-0 shadow-sm h-100">

                                    <div className="card-header bg-white">

                                        <h5 className="mb-0">
                                            Uploaded Resumes
                                        </h5>

                                    </div>

                                    <div className="card-body">

                                        {uploaded.length === 0 ? (

                                            <p className="text-muted">
                                                No uploaded resume found.
                                                Upload a resume to apply for jobs!
                                            </p>

                                        ) : (

                                            <ul className="list-group list-group-flush">

                                                {uploaded.map((item) => (

                                                    <li
                                                        key={item.id}
                                                        className="list-group-item d-flex justify-content-between align-items-center px-0"
                                                    >

                                                        <div>

                                                            <FaFilePdf className="text-danger mr-2" />

                                                            <strong>
                                                                {item.fileName}
                                                            </strong>

                                                        </div>

                                                        <div>

                                                            {item.resumeUrl?.startsWith("https://") ? (

                                                                <a
                                                                    href={item.resumeUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="btn btn-outline-primary btn-sm mr-2"
                                                                >
                                                                    <FaEye /> View
                                                                </a>

                                                            ) : (

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-secondary btn-sm mr-2"
                                                                    disabled
                                                                >
                                                                    Invalid URL
                                                                </button>

                                                            )}

                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm"
                                                                onClick={() =>
                                                                    handleDeleteUploaded(item.id)
                                                                }
                                                            >
                                                                <FaTrash />
                                                            </button>

                                                        </div>

                                                    </li>

                                                ))}

                                            </ul>

                                        )}

                                    </div>
                                </div>
                            </div>

                            {/* Created Resumes */}

                            <div className="col-lg-6 mb-4">

                                <div className="card border-0 shadow-sm h-100">

                                    <div className="card-header bg-white">

                                        <h5 className="mb-0">
                                            Resume Builder Drafts
                                        </h5>

                                    </div>

                                    <div className="card-body">

                                        {created.length === 0 ? (

                                            <p className="text-muted">
                                                You haven't created a resume yet.
                                            </p>

                                        ) : (

                                            <ul className="list-group list-group-flush">

                                                {created.map((item) => (

                                                    <li
                                                        key={item.id}
                                                        className="list-group-item d-flex justify-content-between align-items-center px-0"
                                                    >

                                                        <div>

                                                            <strong>
                                                                {item.FullName || "Untitled Resume"}
                                                            </strong>

                                                            <div className="small text-muted">
                                                                {item.Degree} • {item.College_Name}
                                                            </div>

                                                        </div>

                                                        <div>

                                                            <Link
                                                                to={`/choosetemplate/${item.id}`}
                                                                className="btn btn-outline-success btn-sm mr-2"
                                                            >
                                                                Templates / PDF
                                                            </Link>

                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm"
                                                                onClick={() =>
                                                                    handleDeleteCreated(item.id)
                                                                }
                                                            >
                                                                <FaTrash />
                                                            </button>

                                                        </div>

                                                    </li>

                                                ))}

                                            </ul>

                                        )}

                                    </div>
                                </div>
                            </div>

                        </div>

                    )}

                </div>
            </section>
        </>
    );
}

export default MyResumes;