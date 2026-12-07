
import { useEffect, useState } from "react";
import "./EditCompanyProfile.css";
import AOS from "aos";
import "aos/dist/aos.css";

import CompanyProfileService from "../../../services/CompanyProfileService";
import CloudinaryServices from "../../../services/CloudinaryServices";

import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { FaBuilding, FaSave } from "react-icons/fa";

function EditCompanyProfile() {
  const nav = useNavigate();

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [logo, setLogo] = useState(null);
  const [preview, setPreview] = useState("");

  const [companyName, setCompanyName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [website, setWebsite] = useState("");
  const [industry, setIndustry] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [establishedYear, setEstablishedYear] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [about, setAbout] = useState("");

  // Load existing company profile

  const loadProfile = async () => {
    setLoading(true);
    setLoadError(false);

    try {
      const data = await CompanyProfileService.getProfile();

      if (!data) {
        throw new Error("Unable to load profile");
      }

      setCompanyName(data.companyName || "");
      setOwnerName(data.ownerName || "");
      setEmail(data.email || "");
      setPhone(data.phone || "");
      setAddress(data.address || "");
      setWebsite(data.website || "");
      setIndustry(data.industry || "");
      setCompanySize(data.companySize || "");
      setEstablishedYear(data.establishedYear || "");
      setLinkedin(data.linkedin || "");
      setAbout(data.about || "");
      setLogo(data.logo || null);

    } catch (error) {
      console.log(error);
      setLoadError(true);
      toast.error("Unable to load company profile");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    loadProfile();
  }, []);

  // Company logo preview

  useEffect(() => {
    if (!logo) {
      setPreview("");
      return;
    }

    if (typeof logo === "string") {
      setPreview(logo);
      return;
    }

    const objectUrl = URL.createObjectURL(logo);

    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [logo]);

  // Validate selected image

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5 MB");
      e.target.value = "";
      return;
    }

    setLogo(file);
  };

  // Save company profile

  const HandleSave = async (e) => {
    e.preventDefault();

    if (saving || loading || loadError) return;

    setSaving(true);

    try {
      let url = logo || "";

      // Upload only if a new image is selected

      if (logo && typeof logo !== "string") {
        url = await CloudinaryServices.ImgUpload(logo);

        if (typeof url !== "string" || !url.startsWith("https://")) {
          throw new Error("Company logo upload failed");
        }
      }

      const data = {
        companyName: companyName.trim(),
        ownerName: ownerName.trim(),
        email: email,
        phone: phone.trim(),
        address: address.trim(),
        website: website.trim(),
        industry: industry,
        companySize: companySize,
        establishedYear: establishedYear,
        linkedin: linkedin.trim(),
        about: about.trim(),
        logo: url,
      };

      const res = await CompanyProfileService.saveProfile(data);

      if (res === 1) {
        toast.success("Company Profile Updated Successfully");

        // Notify company header about updated profile

        window.dispatchEvent(
          new Event("companyProfileUpdated")
        );

        nav("/company/profile");

      } else {
        toast.error("Something Went Wrong");
      }

    } catch (error) {
      console.log("Profile update error:", error);

      toast.error(
        error.message || "Unable to update company profile"
      );

    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-success" />
        <p className="mt-3">Loading Profile...</p>
      </div>
    );
  }

  if (loadError) {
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
                Edit Company Profile
              </h1>

              <div className="custom-breadcrumbs">

                <Link to="/company">Home</Link>

                <span className="mx-2 slash">/</span>

                <Link to="/company/profile">
                  My Profile
                </Link>

                <span className="mx-2 slash">/</span>

                <span className="text-white">
                  <strong>Edit Profile</strong>
                </span>

              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-5">

        <form
          className="edit-company-profile-card"
          onSubmit={HandleSave}
        >

          <h2 className="company-edit-title text-center mb-4">
            Edit Company Profile
          </h2>

          <fieldset disabled={saving}>

            {/* Company Logo */}

            <div className="text-center mb-5" data-aos="zoom-in">

              {preview ? (
                <img
                  src={preview}
                  alt="Company Logo"
                  className="company-edit-logo"
                />
              ) : (
                <div className="company-no-logo">
                  <FaBuilding />
                </div>
              )}

              <h6 className="mt-3">Company Logo</h6>

              <div className="company-logo-upload mt-3">

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleLogoChange}
                />

                <small className="text-muted">
                  Select an image up to 5 MB
                </small>

              </div>
            </div>

            {/* Basic Information */}

            <div
              className="company-edit-section"
              data-aos="fade-right"
            >

              <div className="company-edit-section-title">
                🏢 Basic Information
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Company Name</label>

                  <input
                    type="text"
                    className="form-control"
                    value={companyName}
                    readOnly
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Owner Name</label>

                  <input
                    type="text"
                    className="form-control"
                    value={ownerName}
                    onChange={(e) =>
                      setOwnerName(e.target.value)
                    }
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Email</label>

                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    readOnly
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter contact number"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <label>Company Address</label>

                  <textarea
                    rows="3"
                    className="form-control"
                    placeholder="Enter company address"
                    value={address}
                    onChange={(e) =>
                      setAddress(e.target.value)
                    }
                  />
                </div>

              </div>
            </div>

            {/* Company Information */}

            <div
              className="company-edit-section"
              data-aos="fade-left"
            >

              <div className="company-edit-section-title">
                📊 Company Information
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Industry</label>

                  <select
                    className="form-control"
                    value={industry}
                    onChange={(e) =>
                      setIndustry(e.target.value)
                    }
                  >
                    <option value="">Select Industry</option>
                    <option>Information Technology</option>
                    <option>Software Development</option>
                    <option>Education</option>
                    <option>Healthcare</option>
                    <option>Banking and Finance</option>
                    <option>Manufacturing</option>
                    <option>Marketing</option>
                    <option>Telecommunication</option>
                    <option>E-Commerce</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Company Size</label>

                  <select
                    className="form-control"
                    value={companySize}
                    onChange={(e) =>
                      setCompanySize(e.target.value)
                    }
                  >
                    <option value="">Select Company Size</option>
                    <option>1-10 Employees</option>
                    <option>11-50 Employees</option>
                    <option>51-200 Employees</option>
                    <option>201-500 Employees</option>
                    <option>501-1000 Employees</option>
                    <option>1000+ Employees</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Established Year</label>

                  <input
                    type="number"
                    className="form-control"
                    placeholder="Example: 2015"
                    min="1800"
                    max={new Date().getFullYear()}
                    value={establishedYear}
                    onChange={(e) =>
                      setEstablishedYear(e.target.value)
                    }
                  />
                </div>

              </div>
            </div>

            {/* Professional Links */}

            <div
              className="company-edit-section"
              data-aos="fade-right"
            >

              <div className="company-edit-section-title">
                🔗 Professional Links
              </div>

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Company Website</label>

                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://www.company.com"
                    value={website}
                    onChange={(e) =>
                      setWebsite(e.target.value)
                    }
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>LinkedIn</label>

                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://www.linkedin.com/company/..."
                    value={linkedin}
                    onChange={(e) =>
                      setLinkedin(e.target.value)
                    }
                  />
                </div>

              </div>
            </div>

            {/* About Company */}

            <div
              className="company-edit-section"
              data-aos="fade-left"
            >

              <div className="company-edit-section-title">
                📝 About Company
              </div>

              <textarea
                rows="5"
                className="form-control"
                placeholder="Write about your company, services, mission and work culture..."
                value={about}
                onChange={(e) =>
                  setAbout(e.target.value)
                }
              />

            </div>

            {/* Save Button */}

            <button
              type="submit"
              className="company-profile-save-btn mt-4"
              disabled={saving}
            >
              {saving ? (
                "Saving Profile..."
              ) : (
                <>
                  <FaSave /> Save Profile
                </>
              )}
            </button>

            <Link
              to="/company/profile"
              className="btn btn-outline-secondary w-100 mt-3"
            >
              Cancel
            </Link>

          </fieldset>
        </form>
      </div>
    </>
  );
}

export default EditCompanyProfile;
