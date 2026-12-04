import React, { useEffect, useState } from "react";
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
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setReply(complaint?.AdminReply || "");
  }, [complaint]);

  if (!complaint) {
    return (
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body text-center py-5">
          <FaComments size={60} className="text-secondary mb-3" />
          <h5>No Complaint Selected</h5>
          <p className="text-muted">
            Click the View button to see complaint details.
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
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-header bg-white">
        <h4 className="fw-bold mb-0">Complaint Details</h4>
      </div>

      <div className="card-body">
        <div className="mb-4">
          <span className={`badge bg-${badgeColor(complaint.Status)}`}>
            {complaint.Status}
          </span>
        </div>

        <div className="mb-3">
          <label className="fw-bold">Complaint ID</label>
          <p>{complaint.ComplaintId}</p>
        </div>

        <div className="mb-3">
          <label className="fw-bold">
            <FaBuilding className="me-2" /> Organization
          </label>
          <p>{complaint.OrganizationName}</p>
        </div>

        <div className="mb-3">
          <label className="fw-bold">
            <FaEnvelope className="me-2" /> Domain
          </label>
          <p>{complaint.Domain}</p>
        </div>

        <div className="mb-3">
          <label className="fw-bold">
            <FaClipboardList className="me-2" /> Subject
          </label>
          <p>{complaint.Subject}</p>
        </div>

        <div className="mb-3">
          <label className="fw-bold">Message</label>
          <div className="p-3 rounded" style={{ background: "#f8f9fa", minHeight: "100px" }}>
            {complaint.Message}
          </div>
        </div>

        <div className="mb-4">
          <label className="fw-bold">Submitted On</label>
          <p>{formatDate(complaint.CreatedAt)}</p>
        </div>

        {complaint.AdminReply && (
          <div className="alert alert-success">
            <strong>Saved Reply:</strong>
            <p className="mb-0 mt-1">{complaint.AdminReply}</p>
          </div>
        )}

        <hr />

        <h5 className="fw-bold mb-3">Admin Reply</h5>

        <textarea
          className="form-control"
          rows="4"
          placeholder="Write your reply..."
          value={reply}
          onChange={(e) => setReply(e.target.value)}
        />

        <button
          className="btn btn-success mt-3 w-100"
          disabled={reply.trim() === "" || sending}
          onClick={handleSendReply}
        >
          <FaPaperPlane className="me-2" />
          {sending ? "Sending..." : "Send Reply"}
        </button>
      </div>
    </div>
  );
}
