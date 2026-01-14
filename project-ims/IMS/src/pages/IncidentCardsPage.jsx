import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import "../styles/IncidentCardsPage.css";
import UserLogNavbar from "../components/UserLogNavbar"; // Import the Navbar

const IncidentCardsPage = () => {
  const navigate = useNavigate();

  // Sample incident data
  const incidents = [
    {
      id: 1,
      title: "Network Outage",
      description: "The office network is experiencing connectivity issues, causing disruptions to all online operations.",
      impact: "High",
    },
    {
      id: 2,
      title: "Server Downtime",
      description: "The main server is down, affecting data retrieval and critical application services.",
      impact: "Critical",
    },
    {
      id: 3,
      title: "Email Service Disruption",
      description: "Emails are not being sent or received, impacting internal and external communication.",
      impact: "Medium",
    },
    {
      id: 4,
      title: "Database Crash",
      description: "The database is crashing intermittently, affecting application performance.",
      impact: "High",
    },
  ];

  return (
    <div>
      {/* Include the Navbar for this page only */}

      <div className="incident-page-container">
        <div className="incident-header">
          <h2 className="incident-heading">Current Issues & Active Incidents</h2>
        </div>

        <div className="container">
          <div className="row">
            {incidents.map((incident) => (
              <div className="col-md-4 mb-4" key={incident.id}>
                <div className="incident-card">
                  <h5>{incident.title}</h5>
                  <p className="incident-description">{incident.description}</p>
                  <hr />
                  <p><strong>Impact:</strong> {incident.impact}</p>
                  <div className="incident-btn-container">
                    <button className="incident-btn" onClick={() => navigate("/register-incident")}>
                      Register Incident
                    </button>
                    <button className="incident-btn" onClick={() => navigate("/track-incident")}>
                      Track Incident
                    </button>
                  </div>

                </div>
              </div>
            ))}

            {/* Other Incidents Card */}
            <div className="col-md-4 mb-4">
              <div className="incident-card">
                <h5>Other Incidents</h5>
                <p className="incident-description">
                  If your issue is not listed here, you can report it as a new incident for further investigation.
                </p>
                <div className="incident-btn-container">
                    <button className="incident-btn" onClick={() => navigate("/register-incident")}>
                      Register Incident
                    </button>
                    <button className="incident-btn" onClick={() => navigate("/track-incident")}>
                      Track Incident
                    </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentCardsPage;
