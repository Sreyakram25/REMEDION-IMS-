import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/IncidentTracking.css";

const IncidentTracking = () => {
  const [incidents, setIncidents] = useState([]);
  const userId = 1; // Replace with actual logged-in user ID

  useEffect(() => {
    fetchIncidents();
    const interval = setInterval(fetchIncidents, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const fetchIncidents = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/incidents/user/${userId}`);
      setIncidents(response.data);
    } catch (error) {
      console.error("Error fetching incidents:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center">Your Reported Incidents</h2>
      <div className="incident-list">
        {incidents.length === 0 ? (
          <p className="text-center">No incidents reported yet.</p>
        ) : (
          incidents.map((incident) => (
            <div key={incident.id} className="incident-card">
              <h5>{incident.title}</h5>
              <p><strong>Reported On:</strong> {new Date(incident.createdAt).toLocaleString()}</p>
              <p><strong>Status:</strong> <span className={`status-${incident.status.toLowerCase()}`}>{incident.status}</span></p>
              <p><strong>Last Updated:</strong> {new Date(incident.updatedAt).toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default IncidentTracking;
