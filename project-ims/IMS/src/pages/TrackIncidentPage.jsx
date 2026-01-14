import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/TrackIncidentPage.css";
import { useNavigate } from "react-router-dom";
import UserLogNavbar from "../components/UserLogNavbar";

const TrackIncidentPage = () => {
  const navigate = useNavigate();

  // Sample incident tracking data
  const incidents = [
    { id: 1, title: "Network Outage", status: "Resolved", lastUpdated: "2025-03-15 10:30 AM" },
    { id: 2, title: "Server Downtime", status: "Investigating", lastUpdated: "2025-03-15 09:15 AM" },
    { id: 3, title: "Email Service Disruption", status: "In Progress", lastUpdated: "2025-03-14 04:50 PM" },
    { id: 4, title: "Database Crash", status: "Resolved", lastUpdated: "2025-03-14 12:20 PM" },
  ];

  return (
    <div>

      <div className="track-incident-container">
        <h2 className="track-heading">Incident Tracking & Status</h2>

        <div className="incident-list">
          {incidents.map((incident) => (
            <div key={incident.id} className="incident-status-card">
              <h5>{incident.title}</h5>
              <p><strong>Status:</strong> <span className={`status ${incident.status.toLowerCase()}`}>{incident.status}</span></p>
              <p><strong>Last Updated:</strong> {incident.lastUpdated}</p>
            </div>
          ))}
        </div>

        <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
};

export default TrackIncidentPage;
