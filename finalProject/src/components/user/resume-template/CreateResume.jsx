import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ResumeServices from "../../../services/ResumeServices";

function CreateResume() {

    const nav = useNavigate();

    const [loading, setLoading] = useState(false);

    const [data, setData] = useState({
        fullName: "",
        email: "",
        phoneNumber: "",
        address: "",
        linkedinprofile: "",
        githubprofile: "",
        careerObjective: "",
        education: "",
        degree: "",
        collegeName: "",
        uniName: "",
        passingYear: "",
        cgpa: "",
        skills: "",
        projectTitle: "",
        projectDescription: "",
        projectTechnologies: "",
        experience: "",
        certifications: "",
        achievements: "",
        languages: "",
        hobbies: ""
    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const HandleForm = async (e) => {

        e.preventDefault();

        if (loading) return;

        try {
            setLoading(true);

            const id = await ResumeServices.Add(data);

            if (id) {
                toast.success("Resume is Created Successfully");

                nav(`/choosetemplate/${id}`);

            } else {
                toast.error("Failed to Create Resume");
            }

        } catch (error) {
            console.error(error);
            toast.error("Something Went Wrong");

        } finally {
            setLoading(false);
        }
    };

    const renderInput = (
        name,
        label,
        placeholder,
        type = "text",
        required = false
    ) => (

        <div className="form-group">

            <label htmlFor={name}>
                {label}
            </label>

            <input
                id={name}
                name={name}
                type={type}
                className="form-control"
                placeholder={placeholder}
                value={data[name]}
                onChange={handleChange}
                required={required}
            />

        </div>
    );

    const renderTextarea = (
        name,
        placeholder,
        rows = 6
    ) => (

        <div className="form-group">

            <textarea
                id={name}
                name={name}
                aria-label={placeholder}
                className="form-control"
                rows={rows}
                placeholder={placeholder}
                value={data[name]}
                onChange={handleChange}
            />

        </div>
    );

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
                                <strong>Create Resume</strong>
                            </h1>

                            <div className="custom-breadcrumbs">

                                <Link to="/">Home</Link>

                                <span className="mx-2 slash">/</span>

                                <span className="text-white">
                                    <strong>Create Resume</strong>
                                </span>

                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Resume Form */}

            <section className="site-section">

                <div className="container">

                    <h2 className="mb-5">
                        <strong>Create Resume</strong>
                    </h2>

                    <form
                        className="p-4 p-md-5 border rounded"
                        onSubmit={HandleForm}
                    >

                        {/* Personal Information */}

                        <h3 className="text-black mb-4 border-bottom pb-2">
                            <strong>1. Personal Information</strong>
                        </h3>

                        {renderInput(
                            "fullName",
                            "Full Name",
                            "Enter Your Full Name",
                            "text",
                            true
                        )}

                        {renderInput(
                            "email",
                            "Email",
                            "you@yourdomain.com",
                            "email",
                            true
                        )}

                        {renderInput(
                            "phoneNumber",
                            "Phone Number",
                            "Enter Your Phone Number",
                            "tel",
                            true
                        )}

                        {renderInput(
                            "address",
                            "Address",
                            "Enter Your Address",
                            "text",
                            true
                        )}

                        {renderInput(
                            "linkedinprofile",
                            "LinkedIn Profile (Optional)",
                            "https://linkedin.com/in/yourname"
                        )}

                        {renderInput(
                            "githubprofile",
                            "GitHub Profile (Optional)",
                            "https://github.com/yourusername"
                        )}

                        {/* Career Objective */}

                        <h3 className="text-black my-4 border-bottom pb-2">
                            <strong>2. Career Objective</strong>
                        </h3>

                        {renderTextarea(
                            "careerObjective",
                            "Write a short Career Objective..."
                        )}

                        {/* Education */}

                        <h3 className="text-black my-4 border-bottom pb-2">
                            <strong>3. Education</strong>
                        </h3>

                        {renderInput(
                            "degree",
                            "Degree",
                            "e.g. B.Tech Computer Science"
                        )}

                        {renderInput(
                            "collegeName",
                            "College Name",
                            "Enter Your College Name"
                        )}

                        {renderInput(
                            "uniName",
                            "University Name",
                            "Enter Your University Name"
                        )}

                        <div className="row">

                            <div className="col-md-6">

                                {renderInput(
                                    "passingYear",
                                    "Passing Year",
                                    "e.g. 2028"
                                )}

                            </div>

                            <div className="col-md-6">

                                {renderInput(
                                    "cgpa",
                                    "CGPA / Percentage",
                                    "e.g. 8.5 CGPA or 85%"
                                )}

                            </div>

                        </div>

                        {/* Skills */}

                        <h3 className="text-black my-4 border-bottom pb-2">
                            <strong>4. Skills</strong>
                        </h3>

                        {renderTextarea(
                            "skills",
                            "Write Your Technical Skills..."
                        )}

                        {/* Projects */}

                        <h3 className="text-black my-4 border-bottom pb-2">
                            <strong>5. Projects</strong>
                        </h3>

                        {renderInput(
                            "projectTitle",
                            "Project Title",
                            "Write Project Title"
                        )}

                        {renderTextarea(
                            "projectDescription",
                            "Write About Your Project"
                        )}

                        {renderInput(
                            "projectTechnologies",
                            "Technologies Used",
                            "e.g. React, JavaScript, Firebase"
                        )}

                        {/* Experience */}

                        <h3 className="text-black my-4 border-bottom pb-2">
                            <strong>6. Experience</strong>
                        </h3>

                        {renderTextarea(
                            "experience",
                            "Describe Your Work Experience or Write Fresher"
                        )}

                        {/* Certifications */}

                        <h3 className="text-black my-4 border-bottom pb-2">
                            <strong>7. Certifications</strong>
                        </h3>

                        {renderTextarea(
                            "certifications",
                            "Write About Your Certifications"
                        )}

                        {/* Achievements */}

                        <h3 className="text-black my-4 border-bottom pb-2">
                            <strong>8. Achievements</strong>
                        </h3>

                        {renderTextarea(
                            "achievements",
                            "Write About Your Achievements"
                        )}

                        {/* Additional Information */}

                        <h3 className="text-black my-4 border-bottom pb-2">
                            <strong>9. Additional Information</strong>
                        </h3>

                        {renderInput(
                            "languages",
                            "Languages Known",
                            "e.g. Hindi, English, Punjabi"
                        )}

                        {renderInput(
                            "hobbies",
                            "Hobbies",
                            "e.g. Reading, Playing"
                        )}

                        {/* Submit Button */}

                        <div className="text-right mt-4">

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >

                                {loading
                                    ? "Creating Resume..."
                                    : "Create Resume"
                                }

                            </button>

                        </div>

                    </form>
                </div>
            </section>
        </>
    );
}

export default CreateResume;