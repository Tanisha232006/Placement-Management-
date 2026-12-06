import { useState } from "react";
import {
  FaBuilding,
  FaEnvelope,
  FaClipboardList,
  FaComments,
  FaPaperPlane,
} from "react-icons/fa";
import ContactServices from "../../../services/ContactServices";
import { toast } from "react-toastify";

export default function ComplaintDetails({ complaint, onReplied }) {
  const [reply, setReply] = useState(complaint?.AdminReply || "");
  const [sending, setSending] = useState(false);

  if (!complaint) {
    return (
      <div className="card details-card">
        <div className="card-body text-center py-5">
          <FaComments size={52} className="text-secondary mb-3" />
          <h5>No Complaint Selected</h5>
          <p className="text-muted mb-0">
            Click the View button to inspect complaint details and send a reply.
          </p>
        </div>
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return "-";
    if (date.toDate) return date.toDate().toLocaleString();
    return new Date(date).toLocaleString();
  };

  const badgeColor = (status) => {
    switch (status) {
      case "Pending":
        return "warning";
      case "In Progress":
        return "primary";
      case "Resolved":
        return "success";
      case "Closed":
        return "secondary";
      default:
        return "dark";
    }
  };

  const handleSendReply = async () => {
    if (!reply.trim()) return;
    setSending(true);
    const service = new ContactServices();
    const ok = await service.SendReply(complaint.id, reply.trim());
    setSending(false);
    if (ok) {
      toast.success("Reply sent and complaint marked Resolved!");
      if (onReplied) onReplied();
    } else {
      toast.error("Failed to send reply.");
    }
  };

  return (
    <div className="card details-card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">Complaint Details</h5>
        <span className={`badge badge-${badgeColor(complaint.Status)}`}>
          {complaint.Status}
        </span>
      </div>

      <div className="card-body">
        <div className="mb-3">
          <label className="text-muted small d-block mb-1">Complaint ID</label>
          <div className="fw-bold">{complaint.ComplaintId}</div>
        </div>

        <div className="mb-3">
          <label className="text-muted small d-block mb-1">
            <FaBuilding className="me-1" /> Organization
          </label>
          <div>{complaint.OrganizationName}</div>
        </div>

        <div className="mb-3">
          <label className="text-muted small d-block mb-1">
            <FaEnvelope className="me-1" /> Domain
          </label>
          <div>{complaint.Domain}</div>
        </div>

        <div className="mb-3">
          <label className="text-muted small d-block mb-1">
            <FaClipboardList className="me-1" /> Subject
          </label>
          <div className="fw-semibold">{complaint.Subject}</div>
        </div>

        <div className="mb-3">
          <label className="text-muted small d-block mb-1">Message</label>
          <div className="complaint-box" style={{ minHeight: "90px" }}>
            {complaint.Message}
          </div>
        </div>

        <div className="mb-3">
          <label className="text-muted small d-block mb-1">Submitted On</label>
          <div className="small text-muted">{formatDate(complaint.CreatedAt)}</div>
        </div>

        {complaint.AdminReply && (
          <div className="alert alert-success">
            <strong>Saved Reply:</strong>
            <p className="mb-0 mt-1">{complaint.AdminReply}</p>
          </div>
        )}

        <hr />

        <h6 className="fw-bold mb-2">Admin Reply</h6>

        <textarea
          className="form-control"
          rows="4"
          placeholder="Write your reply..."
          value={reply}
          onChange={(e) => setReply(e.target.value)}
        />

        <button
          className="btn btn-success mt-3 w-100 d-inline-flex align-items-center justify-content-center gap-2"
          disabled={reply.trim() === "" || sending}
          onClick={handleSendReply}
        >
          <FaPaperPlane />
          <span>{sending ? "Sending..." : "Send Reply"}</span>
        </button>
      </div>
    </div>
  );
}
