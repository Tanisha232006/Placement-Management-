import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import ResumeServices from "../../../services/ResumeServices";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

import {
    FaFilePdf,
    FaFileWord,
    FaTrash,
    FaPlus,
    FaUpload,
    FaEye
} from "react-icons/fa";

function MyResumes() {

    const [uploaded, setUploaded] = useState([]);
    const [created, setCreated] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);

    // Load all resumes
    const loadResumes = useCallback(async () => {

        try {

            setLoading(true);

            const [u, c] = await Promise.all([
                ResumeServices.getMyUploadedResumes(),
                ResumeServices.getMyCreatedResumes()
            ]);

            setUploaded(Array.isArray(u) ? u : []);
            setCreated(Array.isArray(c) ? c : []);

        } catch (error) {

            console.error("Load Resumes Error:", error);
            toast.error("Failed to Load Resumes");

        } finally {

            setLoading(false);

        }
    }, []);

    useEffect(() => {

        loadResumes();

    }, [loadResumes]);

    // Delete Uploaded Resume
    const handleDeleteUploaded = async (id) => {

        if (!id || deleting) return;

        try {

            const confirm = await Swal.fire({
                title: "Delete Uploaded Resume?",
                text: "Are you sure you want to delete this resume?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#6c757d",
                confirmButtonText: "Delete",
                cancelButtonText: "Cancel"
            });

            if (!confirm.isConfirmed) return;

            setDeleting(true);

            const res =
                await ResumeServices.deleteUploadedResume(id);

            if (res === 1) {

                toast.success("Resume Deleted Successfully");

                setUploaded((prev) =>
                    prev.filter((item) => item.id !== id)
                );

            } else {

                toast.error("Failed to Delete Resume");

            }

        } catch (error) {

            console.error("Delete Uploaded Resume Error:", error);

            toast.error(
                error?.message || "Failed to Delete Resume"
            );

        } finally {

            setDeleting(false);

        }
    };

    // Delete Created Resume
    const handleDeleteCreated = async (id) => {

        if (!id || deleting) return;

        try {

            const confirm = await Swal.fire({
                title: "Delete Built Resume?",
                text: "This resume will be permanently deleted.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#6c757d",
                confirmButtonText: "Delete",
                cancelButtonText: "Cancel"
            });

            if (!confirm.isConfirmed) return;

            setDeleting(true);

            const res =
                await ResumeServices.deleteCreatedResume(id);

            if (res === 1) {

                toast.success("Resume Deleted Successfully");

                setCreated((prev) =>
                    prev.filter((item) => item.id !== id)
                );

            } else {

                toast.error("Failed to Delete Resume");

            }

        } catch (error) {

            console.error("Delete Created Resume Error:", error);

            toast.error(
                error?.message || "Failed to Delete Resume"
            );

        } finally {

            setDeleting(false);

        }
    };

    // Validate Resume URL
    const isValidUrl = (url) => {

        if (typeof url !== "string") return false;

        try {

            const parsedUrl = new URL(url);

            return parsedUrl.protocol === "https:";

        } catch {

            return false;

        }
    };

    // Display icon according to file type
    const getFileIcon = (fileName) => {

        const extension = String(fileName || "")
            .split(".")
            .pop()
            .toLowerCase();

        if (extension === "doc" || extension === "docx") {

            return <FaFileWord className="text-primary mr-2" />;

        }

        return <FaFilePdf className="text-danger mr-2" />;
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

                                <span className="mx-2 slash">
                                    /
                                </span>

                                <span className="text-white">
                                    <strong>My Resumes</strong>
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Resume Section */}

            <section className="site-section bg-light">

                <div className="container">

                    {/* Heading and Buttons */}

                    <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

                        <h3 className="mb-3">
                            Manage Your Resumes
                        </h3>

                        <div className="d-flex flex-wrap">

                            <Link
                                to="/uploadresume"
                                className="btn btn-outline-success mr-2 mb-2"
                            >

                                <FaUpload className="mr-1" />

                                Upload Resume

                            </Link>

                            <Link
                                to="/createresume"
                                className="btn btn-success mb-2"
                            >

                                <FaPlus className="mr-1" />

                                Build New Resume

                            </Link>

                        </div>

                    </div>

                    {/* Loading */}

                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border text-success"
                                role="status"
                            />

                            <p className="text-muted mt-3">
                                Loading Your Resumes...
                            </p>

                        </div>

                    ) : (

                        <div className="row">

                            {/* Uploaded Resumes */}

                            <div className="col-lg-6 mb-4">

                                <div className="card border-0 shadow-sm h-100">

                                    <div
                                        className="card-header"
                                        style={{
                                            backgroundColor: "#e8f5e9"
                                        }}
                                    >

                                        <h5 className="mb-0 text-success">

                                            <FaUpload className="mr-2" />

                                            Uploaded Resumes ({uploaded.length})

                                        </h5>

                                    </div>

                                    <div className="card-body">

                                        {uploaded.length === 0 ? (

                                            <div className="text-center py-4">

                                                <FaFilePdf
                                                    size={40}
                                                    className="text-muted mb-3"
                                                />

                                                <p className="text-muted">
                                                    No uploaded resume found.
                                                </p>

                                                <Link
                                                    to="/uploadresume"
                                                    className="btn btn-outline-success btn-sm"
                                                >
                                                    Upload Your Resume
                                                </Link>

                                            </div>

                                        ) : (

                                            <ul className="list-group list-group-flush">

                                                {uploaded.map((item) => (

                                                    <li
                                                        key={item.id}
                                                        className="list-group-item d-flex justify-content-between align-items-center flex-wrap px-0"
                                                    >

                                                        {/* File Details */}

                                                        <div
                                                            className="mb-2 mr-2 text-break"
                                                            style={{
                                                                minWidth: 0
                                                            }}
                                                        >

                                                            {getFileIcon(
                                                                item.fileName
                                                            )}

                                                            <strong>

                                                                {item.fileName ||
                                                                    "Untitled Resume"}

                                                            </strong>

                                                        </div>

                                                        {/* Action Buttons */}

                                                        <div className="mb-2">

                                                            {isValidUrl(
                                                                item.resumeUrl
                                                            ) ? (

                                                                <a
                                                                    href={item.resumeUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="btn btn-outline-success btn-sm mr-2"
                                                                >

                                                                    <FaEye className="mr-1" />

                                                                    View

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
                                                                title="Delete Resume"
                                                                aria-label="Delete uploaded resume"
                                                                disabled={deleting}
                                                                onClick={() =>
                                                                    handleDeleteUploaded(
                                                                        item.id
                                                                    )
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

                                    <div
                                        className="card-header"
                                        style={{
                                            backgroundColor: "#e8f5e9"
                                        }}
                                    >

                                        <h5 className="mb-0 text-success">

                                            <FaFilePdf className="mr-2" />

                                            Resume Builder Drafts ({created.length})

                                        </h5>

                                    </div>

                                    <div className="card-body">

                                        {created.length === 0 ? (

                                            <div className="text-center py-4">

                                                <FaFilePdf
                                                    size={40}
                                                    className="text-muted mb-3"
                                                />

                                                <p className="text-muted">

                                                    You haven't created a resume yet.

                                                </p>

                                                <Link
                                                    to="/createresume"
                                                    className="btn btn-outline-success btn-sm"
                                                >

                                                    Create Your Resume

                                                </Link>

                                            </div>

                                        ) : (

                                            <ul className="list-group list-group-flush">

                                                {created.map((item) => (

                                                    <li
                                                        key={item.id}
                                                        className="list-group-item d-flex justify-content-between align-items-center flex-wrap px-0"
                                                    >

                                                        {/* Resume Details */}

                                                        <div className="mb-2 mr-2">

                                                            <strong>

                                                                {item.FullName ||
                                                                    item.fullName ||
                                                                    "Untitled Resume"}

                                                            </strong>

                                                            <div className="small text-muted">

                                                                {[
                                                                    item.Degree ||
                                                                        item.degree,

                                                                    item.College_Name ||
                                                                        item.collegeName
                                                                ]
                                                                    .filter(Boolean)
                                                                    .join(" • ")}

                                                            </div>

                                                        </div>

                                                        {/* Action Buttons */}

                                                        <div className="mb-2">

                                                            <Link
                                                                to={`/choosetemplate/${item.id}`}
                                                                className="btn btn-outline-success btn-sm mr-2"
                                                            >

                                                                Templates / PDF

                                                            </Link>

                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm"
                                                                title="Delete Resume"
                                                                aria-label="Delete created resume"
                                                                disabled={deleting}
                                                                onClick={() =>
                                                                    handleDeleteCreated(
                                                                        item.id
                                                                    )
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