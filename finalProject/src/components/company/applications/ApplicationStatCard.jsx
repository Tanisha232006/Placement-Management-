import React, { useEffect, useState } from "react";
import {
    FaUsers,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaUserGraduate
} from "react-icons/fa";

import ApplicationService from "../../../services/ApplicationService";

function ApplicationStatCard() {

    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        rejected: 0,
        accepted: 0
    });

    useEffect(() => {

        loadStats();

    }, []);

    const loadStats = async () => {

        const result = await ApplicationService.getApplicationStats();

        if (result) {
            setStats(result);
        }

    };

    const cards = [

        {
            title: "Applications",
            count: stats.total,
            subtitle: "Total Applications",
            icon: <FaUsers />,
            color: "#0d6efd",
            bg: "#e8f0ff",
        },

        {
            title: "Pending",
            count: stats.pending,
            subtitle: "Waiting Review",
            icon: <FaClock />,
            color: "#f39c12",
            bg: "#fff7df",
        },

        
        {
            title: "Accepted",
            count: stats.accepted,
            subtitle: "Final Selection",
            icon: <FaCheckCircle />,
            color: "#28a745",
            bg: "#e9f9ef",
        },

        {
            title: "Rejected",
            count: stats.rejected,
            subtitle: "Rejected",
            icon: <FaTimesCircle />,
            color: "#dc3545",
            bg: "#fdecec",
        }

    ];

    return (

        <div className="row g-4 mb-4">

            {cards.map((item, index) => (

                <div
                    className="col-xl-3 col-lg-4 col-md-6"
                    key={index}
                >

                    <div
                        className="card border-0 shadow-sm h-100"
                        style={{
                            borderRadius: "16px"
                        }}
                    >

                        <div className="card-body d-flex align-items-center">

                            <div
                                className="me-3 d-flex justify-content-center align-items-center"
                                style={{
                                    width: 70,
                                    height: 70,
                                    borderRadius: 18,
                                    background: item.bg,
                                    color: item.color,
                                    fontSize: 28
                                }}
                            >

                                {item.icon}

                            </div>

                            <div>

                                <h6 className="text-muted">
                                    {item.title}
                                </h6>

                                <h2 className="fw-bold">
                                    {item.count}
                                </h2>

                                <small className="text-secondary">
                                    {item.subtitle}
                                </small>

                            </div>

                        </div>

                    </div>

                </div>

            ))}

        </div>

    );

}

export default ApplicationStatCard;