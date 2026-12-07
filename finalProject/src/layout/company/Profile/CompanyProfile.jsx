
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CompanyProfile.css";

import {
  FaUserEdit,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaBuilding,
  FaUser,
  FaGlobe,
  FaLinkedin,
  FaUsers,
  FaCalendarAlt,
  FaIndustry,
} from "react-icons/fa";

import CompanyProfileService from "../../../services/CompanyProfileService";

function CompanyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async () => {
    try {
      const data = await CompanyProfileService.getProfile();
      setProfile(data);
    } catch (error) {
      console.log("Error loading profile:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  // Calculate profile completion
  const calculateProfileCompletion = () => {
    if (!profile) return 0;

    const fields = [
      profile.companyName,
      profile.ownerName,
      profile.email,
      profile.phone,
      profile.address,
      profile.website,
      profile.industry,
      profile.companySize,
      profile.establishedYear,
      profile.linkedin,
      profile.about,
      profile.logo,
    ];

    const filledFields = fields.filter(
      (field) => String(field ?? "").trim() !== ""
    ).length;

    return Math.round(
      (filledFields / fields.length) * 100
    );
  };

  const percentage = calculateProfileCompletion();

  // Display empty fields
  const displayValue = (value) => (
    <p className={value ? "text-dark" : "text-muted fst-italic"}>
      {value || "Not Added Yet"}
    </p>
  );

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-success" />
        <p className="mt-3">Loading Company Profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container py-5 text-center">
        <p>Unable to load company profile.</p>
        <button
          className="btn btn-success"
          onClick={loadProfile}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}

      <section
        className="section-hero overlay inner-page bg-image"
        style={{
          backgroundImage: 'url("/images/hero_1.jpg")',
        }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">
                Company Profile
              </h1>

              <div className="custom-breadcrumbs">
                <Link to="/company">Home</Link>

                <span className="mx-2 slash">/</span>

                <span className="text-white">
                  <strong>My Profile</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-5 company-profile-page">
        <div className="row">

          {/* LEFT SIDE */}

          <div className="col-lg-4">

            <div className="company-profile-card">

              {/* Company Logo */}

              {profile.logo ? (
                <img
                  src={profile.logo}
                  alt="Company Logo"
                  className="company-profile-img"
                  onError={() =>
                    setProfile((prev) => ({
                      ...prev,
                      logo: "",
                    }))
                  }
                />
              ) : (
                <div className="company-default-logo">
                  <FaBuilding />
                </div>
              )}

              <h3>{profile.companyName || "Company"}</h3>

              <p className="text-muted">
                {profile.industry || "Recruiter"}
              </p>

              <p className="text-muted">
                {profile.email}
              </p>

              {/* Profile Completion */}

              <div className="mt-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Profile Completion</span>
                  <span>{percentage}%</span>
                </div>

                <div className="progress">
                  <div
                    className="progress-bar bg-success"
                    style={{ width: `${percentage}%` }}
                    role="progressbar"
                    aria-valuenow={percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
              </div>

              <Link
                to="/company/editprofile"
                className="btn btn-success mt-4 w-100"
              >
                <FaUserEdit /> Edit Profile
              </Link>

            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="col-lg-8">

            {/* About Company */}

            <div className="card shadow-sm border-0 mb-4">

              <div className="card-header">
                <h5>
                  <FaBuilding /> About Company
                </h5>
              </div>

              <div className="card-body">
                {displayValue(profile.about)}
              </div>

            </div>

            {/* Basic Information */}

            <div className="card shadow-sm border-0 mb-4">

              <div className="card-header">
                <h5>Basic Information</h5>
              </div>

              <div className="card-body">
                <div className="row">

                  <div className="col-md-6 mb-3">
                    <strong>
                      <FaBuilding /> Company Name
                    </strong>

                    {displayValue(profile.companyName)}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>
                      <FaUser /> Owner Name
                    </strong>

                    {displayValue(profile.ownerName)}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>
                      <FaEnvelope /> Email
                    </strong>

                    {displayValue(profile.email)}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>
                      <FaPhoneAlt /> Phone Number
                    </strong>

                    {displayValue(profile.phone)}
                  </div>

                  <div className="col-md-12">
                    <strong>
                      <FaMapMarkerAlt /> Address
                    </strong>

                    {displayValue(profile.address)}
                  </div>

                </div>
              </div>

            </div>

            {/* Company Information */}

            <div className="card shadow-sm border-0 mb-4">

              <div className="card-header">
                <h5>Company Information</h5>
              </div>

              <div className="card-body">
                <div className="row">

                  <div className="col-md-6 mb-3">
                    <strong>
                      <FaIndustry /> Industry
                    </strong>

                    {displayValue(profile.industry)}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>
                      <FaUsers /> Company Size
                    </strong>

                    {displayValue(profile.companySize)}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>
                      <FaCalendarAlt /> Established Year
                    </strong>

                    {displayValue(profile.establishedYear)}
                  </div>

                </div>
              </div>

            </div>

            {/* Professional Links */}

            <div className="card shadow-sm border-0 mb-4">

              <div className="card-header">
                <h5>Professional Links</h5>
              </div>

              <div className="card-body">

                <strong>
                  <FaGlobe /> Company Website
                </strong>

                {displayValue(profile.website)}

                <strong>
                  <FaLinkedin /> LinkedIn
                </strong>

                {displayValue(profile.linkedin)}

              </div>

            </div>

            <Link
              to="/company/editprofile"
              className="btn btn-success w-100 mt-4"
            >
              <FaUserEdit /> Edit Profile
            </Link>

          </div>
        </div>
      </div>
    </>
  );
}

export default CompanyProfile;
