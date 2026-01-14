import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const IncidentDetails = () => {
  const { id } = useParams(); // Get the incident ID from URL
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch specific incident details from backend
  useEffect(() => {
    const fetchIncident = async () => {
      try {
        const response = await fetch(`http://localhost:5172/api/incidents/${id}`);
        
        if (response.status === 404) { 
          setError("Incident Not Found");
          setLoading(false);
          return; 
        }
    
        if (!response.ok) throw new Error("Failed to fetch incident details");
    
        const data = await response.json();
        setIncident(data);
      } catch (err) {
        console.error("Error fetching incident details:", err);
        setError(err.name === "TypeError" ? "Network error. Please check your connection." : err.message);
      } finally {
        setLoading(false);
      }
    };
    

    fetchIncident();
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5 text-center">
        <h3 className="text-danger">{error}</h3>
      </div>
    );
  }

  if (!incident) {
    console.log("Incident not found for ID:", id);
    return (
      <div className="container mt-5 text-center">
        <h3 className="text-danger">Incident Not Found</h3>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/incidents")}>
          View All Incidents
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h3 className="text-dark">{incident.title}</h3>
      <p><strong>Date:</strong> {incident.date || "N/A"}</p>
      <p><strong>Impact:</strong> {incident.impact || "N/A"}</p>
      <p><strong>Urgency:</strong> {incident.urgency || "N/A"}</p>
      <p><strong>Status:</strong> {incident.status || "Pending"}</p>
      <p><strong>Description:</strong> {incident.description}</p>

      {/* ✅ Corrected User Details */}
      {incident.user && (
        <p><strong>Reported By:</strong> {incident.user.name} ({incident.user.email})</p>
      )}

      {/* ✅ Display Image if available */}
      {incident.image && (
        <div>
          <strong>Attached Image:</strong>
          <br />
          <img src={`http://localhost:5172/uploads/${incident.image}`} alt="Incident" className="img-fluid mt-2" style={{ maxWidth: "400px" }} />
        </div>
      )}

      <button className="btn btn-primary mt-3" onClick={() => navigate("/incidents")}>
        View All Incidents
      </button>
    </div>
  );
};

export default IncidentDetails;
