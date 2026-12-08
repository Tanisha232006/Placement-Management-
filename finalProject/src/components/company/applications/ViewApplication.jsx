import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ApplicationService from "../../../services/ApplicationService";
import StudentProfileService from "../../../services/StudentProfileService";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import ApplicationStatCard from "./ApplicationStatCard";
import "./SwalApp.css";
import NotificationService from "../../../services/NotificationService";

function ViewApplication() {
  const [applications, setapplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    setLoading(true);
    let data = await ApplicationService.getCompanyApplications();
    setapplications(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const viewStudentProfile = async (studentId, fallbackEmail) => {
    Swal.fire({ title: "Loading Candidate Profile...", didOpen: () => Swal.showLoading() });
    const profile = await StudentProfileService.getProfileById(studentId);
    Swal.close();

    if (!profile) {
      toast.info("Student has not filled out their profile yet.");
      return;
    }

    Swal.fire({
      title: profile.FullName || "Candidate Profile",
      width: 650,
      confirmButtonColor: "#198754",
      html: `
        <div class="text-left">
          <p><b>Email:</b> ${profile.email || fallbackEmail}</p>
          <p><b>Phone:</b> ${profile.phone || "N/A"}</p>
          <p><b>College:</b> ${profile.college || "N/A"} (${profile.university || "N/A"})</p>
          <p><b>Course / Branch:</b> ${profile.course || "N/A"} - ${profile.branch || "N/A"} (Sem: ${profile.semester || "-"})</p>
          <p><b>CGPA:</b> ${profile.cgpa || "N/A"}</p>
          <p><b>Skills:</b> ${profile.skills || "N/A"}</p>
          <p><b>Project:</b> ${profile.projectName || "N/A"} ${profile.technologies ? `(${profile.technologies})` : ""}</p>
          ${profile.about ? `<p><b>About:</b> ${profile.about}</p>` : ""}
          <div class="mt-2">
            ${profile.github ? `<a href="${profile.github}" target="_blank" rel="noreferrer" class="btn btn-sm btn-dark mr-2">GitHub</a>` : ""}
            ${profile.linkedin ? `<a href="${profile.linkedin}" target="_blank" rel="noreferrer" class="btn btn-sm btn-primary">LinkedIn</a>` : ""}
          </div>
        </div>
      `,
    });
  };

  const ChangeStatus = async (id, status, studentId, jobTitle) => {
    if (status === "Rejected") {
      let res = await ApplicationService.changeStatus(id, "Rejected", "", "", "", "");
      if (res === 1) {
        await NotificationService.AddNotification({
          studentId: studentId,
          title: "Application Rejected",
          message: `Your application for "${jobTitle}" has been rejected.`,
          type: "Rejected",
        });
        toast.success("Application Rejected");
        fetchApplications();
      }
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    const { value: formValues } = await Swal.fire({
      title: "📅 Schedule Interview",
      width: 650,
      customClass: {
        popup: "interview-popup",
        title: "interview-title",
        htmlContainer: "interview-content",
      },
      confirmButtonColor: "#198754",
      confirmButtonText: "Schedule Interview",
      cancelButtonText: "Cancel",
      showCancelButton: true,
      html: `
        <div class="interview-box">
          <h5>Interview Details</h5>
          <p>Fill in the interview schedule for the selected candidate.</p>
        </div>
        <label class="interview-label">Interview Date</label>
        <input type="date" id="date" min="${today}" class="interview-input">
        <label class="interview-label">Interview Time</label>
        <input type="time" id="time" class="interview-input">
        <label class="interview-label">Interview Mode</label>
        <select id="mode" class="interview-select">
          <option value="">Select Mode</option>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>
        <label class="interview-label">Meeting Link / Address</label>
        <textarea id="location" rows="4" class="interview-textarea" placeholder="Enter Google Meet link or office address"></textarea>
      `,
      preConfirm: () => {
        const interviewDate = document.getElementById("date").value;
        const interviewTime = document.getElementById("time").value;
        const interviewMode = document.getElementById("mode").value;
        const interviewLocation = document.getElementById("location").value.trim();

        if (!interviewDate) {
          Swal.showValidationMessage("Please select interview date.");
          return false;
        }
        if (!interviewTime) {
          Swal.showValidationMessage("Please select interview time.");
          return false;
        }
        if (!interviewMode) {
          Swal.showValidationMessage("Please select interview mode.");
          return false;
        }
        if (!interviewLocation) {
          Swal.showValidationMessage("Please enter meeting link or address.");
          return false;
        }
        return { interviewDate, interviewTime, interviewMode, interviewLocation };
      },
    });

    if (!formValues) return;

    Swal.fire({
      title: "Scheduling Interview...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await ApplicationService.changeStatus(
      id,
      "Accepted",
      formValues.interviewDate,
      formValues.interviewTime,
      formValues.interviewMode,
      formValues.interviewLocation
    );

    Swal.close();

    if (res === 1) {
      await NotificationService.AddNotification({
        studentId: studentId,
        title: "Interview Scheduled",
        message: `Your interview for ${jobTitle} is scheduled on ${formValues.interviewDate} at ${formValues.interviewTime} (${formValues.interviewMode}).`,
        type: "Interview",
      });
      Swal.fire({
        icon: "success",
        title: "Interview Scheduled",
        html: `<b>Date:</b> ${formValues.interviewDate}<br><br><b>Time:</b> ${formValues.interviewTime}<br><br><b>Mode:</b> ${formValues.interviewMode}`,
        confirmButtonColor: "#198754",
      });
      fetchApplications();
    } else {
      Swal.fire({
        icon: "error",
        title: "Scheduling Failed",
        text: "Something went wrong.",
        confirmButtonColor: "#dc3545",
      });
    }
  };

  const filtered = applications.filter((a) => {
    const matchesStatus = statusFilter === "All" || a.status === statusFilter;
    const matchesSearch =
      a.studentEmail?.toLowerCase().includes(search.toLowerCase()) ||
      a.jobTitle?.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/company-hero.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">View Applications</h1>
              <div className="custom-breadcrumbs">
                <Link to="/company">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>View Applications</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container my-5">
        <ApplicationStatCard applications={applications} />

        <div className="d-flex justify-content-between align-items-center flex-wrap mb-3" style={{ gap: "10px" }}>
          <h3 className="mb-2 mb-md-0">Candidate Applications ({filtered.length})</h3>
          <div className="d-flex flex-wrap" style={{ gap: "8px", flex: "1 1 280px", justifyContent: "flex-end" }}>
            <input
              type="text"
              className="form-control"
              style={{ maxWidth: "260px", flex: "1 1 180px" }}
              placeholder="Search email or job title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="form-control"
              style={{ maxWidth: "170px", flex: "0 1 150px" }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status" />
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Candidate Email</th>
                  <th>Job Title</th>
                  <th>Status</th>
                  <th>Profile</th>
                  <th>Resume</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((el, index) => (
                    <tr key={el.id}>
                      <td>{index + 1}</td>
                      <td>{el.studentEmail}</td>
                      <td><strong>{el.jobTitle}</strong></td>
                      <td>
                        <span
                          className={`badge ${
                            el.status === "Accepted"
                              ? "badge-success"
                              : el.status === "Rejected"
                              ? "badge-danger"
                              : "badge-warning"
                          }`}
                        >
                          {el.status}
                        </span>
                        {el.interviewDate && (
                          <div className="small text-muted mt-1">
                            {el.interviewDate} {el.interviewTime} ({el.interviewMode})
                          </div>
                        )}
                      </td>
                      <td>
                        <button
                          className="btn btn-outline-info btn-sm"
                          onClick={() => viewStudentProfile(el.studentId, el.studentEmail)}
                        >
                          View Profile
                        </button>
                      </td>
                      <td>
                        <a
                          href={el.resumeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-success btn-sm"
                        >
                          View Resume
                        </a>
                      </td>
                      <td>
                        {el.status === "Pending" ? (
                          <div className="d-flex gap-1">
                            <button
                              className="btn btn-success btn-sm mr-2"
                              onClick={() =>
                                ChangeStatus(el.id, "Accepted", el.studentId, el.jobTitle)
                              }
                            >
                              Accept
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                ChangeStatus(el.id, "Rejected", el.studentId, el.jobTitle)
                              }
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-muted font-weight-bold">{el.status}</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No Applications Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default ViewApplication;
