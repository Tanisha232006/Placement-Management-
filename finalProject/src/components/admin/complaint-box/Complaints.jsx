import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaSyncAlt } from "react-icons/fa";

import StatCount from "./StatCount";
import ComplaintTable from "./ComplaintTable";
import ComplaintDetails from "./ComplaintDetails";
import ContactServices from "../../../services/ContactServices";
import "./complaints.css";

function Complaints() {
  const service = new ContactServices();

  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  const applyComplaintsResult = (result) => {
    if (result.success) {
      setComplaints(result.data);
      setSelectedComplaint(result.data.length > 0 ? result.data[0] : null);
    } else {
      toast.error("Unable to load complaints.");
    }
  };

  const loadComplaints = async () => {
    setLoading(true);
    const result = await service.GetAllComplaints();
    applyComplaintsResult(result);
    setLoading(false);
  };

  useEffect(() => {
    let active = true;
    const contactService = new ContactServices();
    contactService.GetAllComplaints().then((result) => {
      if (!active) return;
      applyComplaintsResult(result);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleView = (complaint) => {
    setSelectedComplaint(complaint);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;

    const result = await service.DeleteComplaint(id);

    if (result) {
      toast.success("Complaint Deleted");
      loadComplaints();
    } else {
      toast.error("Delete Failed");
    }
  };

  const handleStatusChange = async (id, status) => {
    const result = await service.UpdateStatus(id, status);

    if (result) {
      toast.success("Status Updated");
      loadComplaints();
    } else {
      toast.error("Unable to Update");
    }
  };

  return (
    <>
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">Complaints &amp; Support</h2>
          <p className="admin-page-subtitle">
            Track, triage, and reply to support tickets submitted by companies and users.
          </p>
        </div>
        <button
          type="button"
          onClick={loadComplaints}
          disabled={loading}
          className="btn btn-outline-secondary d-inline-flex align-items-center gap-2"
        >
          <FaSyncAlt />
          <span>Refresh</span>
        </button>
      </div>

      <StatCount complaints={complaints} />

      <div className="row mt-2">
        <div className="col-lg-8 mb-4">
          {loading ? (
            <div className="card">
              <div className="card-body text-center py-5">
                <div className="spinner-border text-primary" role="status" />
                <p className="mt-3 mb-0 text-muted">Loading complaints...</p>
              </div>
            </div>
          ) : (
            <ComplaintTable
              complaints={complaints}
              selectedId={selectedComplaint?.id}
              onView={handleView}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          )}
        </div>

        <div className="col-lg-4 mb-4">
          <ComplaintDetails
            key={selectedComplaint?.id || "none"}
            complaint={selectedComplaint}
            onReplied={loadComplaints}
          />
        </div>
      </div>
    </>
  );
}

export default Complaints;
