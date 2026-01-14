import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/AdminIncident.css"; 

const AdminIncident = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await axios.get("http://localhost:5172/api/incidents");
        
        // ✅ Define urgency priority order
        const urgencyOrder = { "Critical": 1, "High": 2, "Medium": 3, "Low": 4 };

        // ✅ Sort incidents by urgency first, then by most recent
        const sortedIncidents = response.data.sort((a, b) => {
          if (urgencyOrder[a.urgency] === urgencyOrder[b.urgency]) {
            return new Date(b.createdAt) - new Date(a.createdAt); // Sort by most recent when urgency is the same
          }
          return (urgencyOrder[a.urgency] || 5) - (urgencyOrder[b.urgency] || 5);
        });

        // ✅ Reassign IDs based on sorted order
        const incidentsWithUpdatedIds = sortedIncidents.map((incident, index) => ({
          ...incident,
          id: index + 1, // Assign new sequential IDs
        }));

        setIncidents(incidentsWithUpdatedIds);
      } catch (error) {
        console.error("Error fetching incidents:", error);
      }
    };

    fetchIncidents();
  }, []);

  return (
    <div className="admin-settings">
      <div className="incidents-container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search incidents"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <h3>INCIDENTS</h3>
        <div className="filters">
          <button>All</button>
          <button>Open</button>
          <button>Resolved</button>
          <button>In Progress</button>
          <button className="new-incident">New Incident</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Impact</th>
              <th>Urgency</th>
              <th>Created at</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((incident) => (
              <tr key={incident.id}>
                <td>{incident.id}</td>
                <td>{incident.title}</td>
                <td>{incident.description}</td>
                <td>{incident.impact}</td>
                <td>{incident.urgency}</td>
                <td>{new Date(incident.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminIncident;
