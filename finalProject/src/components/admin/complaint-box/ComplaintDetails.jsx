import React, { useState } from "react";
import {
  FaUserCircle,
  FaPhoneAlt,
  FaPaperclip,
  FaPaperPlane,
  FaComments,
  FaTimes,
} from "react-icons/fa";

export default function ComplaintDetails({ complaint }) {
  const [reply, setReply] = useState("");

  if (!complaint) {
    return (
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body text-center py-5">
          <FaComments size={60} className="text-secondary mb-3" />
          <h5>Select a complaint</h5>
          <p className="text-muted">
            Click on the View button to see complaint details.
          </p>
        </div>
      </div>
    );
  }

  const statusColor = (status) => {
    switch (status) {
      case "Pending":
        return "warning";

      case "Resolved":
        return "success";

      case "Closed":
        return "secondary";

      case "In Progress":
        return "primary";

      default:
        return "dark";
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4">

      <div className="card-body">

        {/* Header */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h4 className="fw-bold mb-0">
            Complaint Details
          </h4>

          <FaTimes
            style={{
              cursor: "pointer",
              color: "#999",
            }}
          />

        </div>

        {/* Complaint Card */}

        <div
          className="p-3 rounded-4 mb-4"
          style={{
            background: "#f8fbef",
            border: "1px solid #e6efcb",
          }}
        >
          <div className="d-flex justify-content-between align-items-center">

            <h6 className="fw-bold mb-0">
              {complaint.id}
            </h6>

            <span
              className={`badge bg-${statusColor(
                complaint.status
              )}`}
            >
              {complaint.status}
            </span>

          </div>

          <small className="text-muted">
            {complaint.date}, {complaint.time}
          </small>

        </div>

        {/* User */}

        <h6 className="fw-bold mb-3">
          User Details
        </h6>

        <div className="d-flex align-items-center mb-4">

          <img
            src={`https://ui-avatars.com/api/?name=${complaint.user}`}
            alt=""
            width="55"
            className="rounded-circle me-3"
          />

          <div>

            <h6 className="mb-1">
              {complaint.user}
            </h6>

            <small className="text-muted d-block">
              {complaint.email}
            </small>

            <small className="text-muted">
              <FaPhoneAlt className="me-1" />
              {complaint.phone}
            </small>

          </div>

        </div>

        {/* Category */}

        <div className="mb-3">

          <h6 className="fw-bold">
            Category
          </h6>

          <span className="badge bg-primary">
            {complaint.category}
          </span>

        </div>

        {/* Subject */}

        <div className="mb-3">

          <h6 className="fw-bold">
            Subject
          </h6>

          <p className="mb-0">
            {complaint.subject}
          </p>

        </div>

        {/* Description */}

        <div className="mb-4">

          <h6 className="fw-bold">
            Description
          </h6>

          <p className="text-muted">
            {complaint.description}
          </p>

        </div>

        <hr />

        {/* Reply */}

        <h6 className="fw-bold mb-3">
          Admin Reply
        </h6>

        <textarea
          className="form-control mb-3"
          rows="5"
          placeholder="Type your reply here..."
          value={reply}
          onChange={(e) =>
            setReply(e.target.value)
          }
        />

        <div className="d-flex gap-2 mb-4">

          <button className="btn btn-outline-secondary flex-fill">

            <FaPaperclip className="me-2" />

            Attach File

          </button>

          <button
            className="btn flex-fill text-white"
            style={{
              background: "#96c11f",
              borderColor: "#96c11f",
            }}
          >
            <FaPaperPlane className="me-2" />
            Send Reply
          </button>

        </div>

        <hr />

        {/* Previous Replies */}

        <h6 className="fw-bold mb-3">
          Previous Replies
        </h6>

        <div className="text-center py-4">

          <FaComments
            size={55}
            className="text-secondary mb-3"
          />

          <p className="text-muted mb-0">
            No replies yet.
          </p>

          <small className="text-muted">
            Be the first to reply.
          </small>

        </div>

      </div>

    </div>
  );
}