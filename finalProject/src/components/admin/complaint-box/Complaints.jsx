import React, { useState } from "react";
import StatCount from "./StatCount";
import ComplaintTable from "./ComplaintTable";
import ComplaintDetails from "./ComplaintDetails";
import "./complaints.css";
import { Link } from "react-router-dom";

const complaints = [
  {
    id: "CMP-2024-0132",
    user: "John Doe",
    email: "john@gmail.com",
    phone: "+91 9876543210",
    category: "Service",
    subject: "Water supply not available",
    status: "Pending",
    date: "15 May 2024",
    time: "10:30 AM",
    description:
      "There is no water supply in our area since last 2 days. Please resolve this issue.",
  },
  {
    id: "CMP-2024-0131",
    user: "Jane Smith",
    email: "jane@gmail.com",
    phone: "+91 9876543200",
    category: "Maintenance",
    subject: "Street light not working",
    status: "In Progress",
    date: "14 May 2024",
    time: "09:15 AM",
    description:
      "Street light has not been working for the past week.",
  },
  {
    id: "CMP-2024-0130",
    user: "Robert Brown",
    email: "robert@gmail.com",
    phone: "+91 9876543220",
    category: "Cleanliness",
    subject: "Garbage not collected",
    status: "Resolved",
    date: "13 May 2024",
    time: "04:45 PM",
    description:
      "Garbage has not been collected from our street.",
  },
];

export default function Complaints() {
  const [selectedComplaint, setSelectedComplaint] = useState(complaints[0]);

  return (
    <>
    <section
    className="section-hero overlay inner-page bg-image"
    style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
    id="home-section"
  >
    <div className="container">
      <div className="row">
        <div className="col-md-7">
          <h1 className="text-white font-weight-bold">Add Category</h1>
          <div className="custom-breadcrumbs">
            <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
            <span className="text-white">
              <strong>Add Category</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
    <div className="container-flow">

      {/* Heading */}

      {/* <div className="mb-4">
        <h2 className="fw-bold mb-1">Complaints</h2>

        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">Dashboard</li>
            <li className="breadcrumb-item active">
              Complaints
            </li>
          </ol>
        </nav>
      </div> */}

      {/* Cards */}

      <StatCount />

      {/* Content */}

      <div className="row mt-4">

        {/* Complaint Table */}

        <div className="col-xl-9 col-lg-8 mb-4">

          <ComplaintTable
            complaints={complaints}
            onSelect={setSelectedComplaint}
          />

        </div>

        {/* Right Side */}

        <div className="col-xl-3 col-lg-4">

          <ComplaintDetails
            complaint={selectedComplaint}
          />

        </div>

      </div>

    </div>
</>
  );
}