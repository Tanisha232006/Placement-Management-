import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import StatCount from "./StatCount";
import ComplaintTable from "./ComplaintTable";
import ComplaintDetails from "./ComplaintDetails";
import ContactServices from "../../../services/ContactServices";
import { Link } from "react-router-dom";
import "./complaints.css"



function Complaints() {
  const service = new ContactServices();

  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadComplaints = async () => {
    setLoading(true);

    const result = await service.GetAllComplaints();

    if (result.success) {
      setComplaints(result.data);

      if (result.data.length > 0) {
        setSelectedComplaint(result.data[0]);
      } else {
        setSelectedComplaint(null);
      }
    } else {
      toast.error("Unable to load complaints.");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadComplaints();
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
     <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Manage Complaint</h1>
              <div className="custom-breadcrumbs">
                <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Manage Complaint</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    <div className="container-fluid py-4">

      <StatCount complaints={complaints} />

      <div className="row mt-4">

        <div className="col-lg-8">

          {loading ? (
            <div className="card shadow-sm border-0">
              <div className="card-body text-center py-5">
                <div
                  className="spinner-border text-success"
                  role="status"
                ></div>

                <h5 className="mt-3">
                  Loading Complaints...
                </h5>
              </div>
            </div>
          ) : (
            <ComplaintTable
              complaints={complaints}
              onView={handleView}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          )}

        </div>

        <div className="col-lg-4">

          <ComplaintDetails
            complaint={selectedComplaint}
            onReplied={loadComplaints}
          />

        </div>

      </div>

    </div>
    </>
  );
  
}


export default Complaints;