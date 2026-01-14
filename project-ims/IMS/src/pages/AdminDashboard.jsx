import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // ✅ Added Link
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/AdminDashboard.css";

const AdminDashboard = () => {
  const [incidents, setIncidents] = useState([]);
  const [summary, setSummary] = useState({ total: 0, resolved: 0, unresolved: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5172/api/incidents")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log("Fetched incidents:", data); // ✅ Debugging log

        // ✅ Sort incidents by most recent first
        const sortedIncidents = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        setIncidents(sortedIncidents);
        setSummary({
          total: data.length,
          resolved: data.filter((incident) => incident.status === "Resolved").length,
          unresolved: data.filter((incident) => incident.status !== "Resolved").length
        });
      })
      .catch((error) => console.error("❌ Error fetching incidents:", error));
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Admin Dashboard</h2>

        {/* Summary Cards */}
        <div className="row mb-4">
          <div className="col-md-4"><div className="stat-box">
            <h5>Total</h5><h3>{summary.total}</h3>
          </div></div>
          <div className="col-md-4"><div className="stat-box">
            <h5>Resolved</h5><h3>{summary.resolved}</h3>
          </div></div>
          <div className="col-md-4"><div className="stat-box">
            <h5>Unresolved</h5><h3>{summary.unresolved}</h3>
          </div></div>
        </div>

        {/* Recent Incidents */}
        <h4>Recent Activity</h4>
        <div className="row">
          {incidents.length > 0 ? (
            incidents.slice(0, 4).map((incident, index) => (
              <div key={incident.id || index} className="col-md-3 mb-3">
                <div className="card p-3">
                  <h6>{incident.title}</h6>
                  <p>{new Date(incident.createdAt).toLocaleString()}</p>
                  <p>Status: <span className={incident.status === "Resolved" ? "text-success" : "text-warning"}>{incident.status || "Pending"}</span></p>

                  {/* ✅ Added Link for better navigation */}
                  <Link to={`/incident-details/${incident.id}`}>
                     <button className="btn btn-primary btn-sm">Details</button>
                  </Link>


                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted">No incidents reported yet.</p>
          )}
        </div>

        <button className="btn btn-dark mt-3" onClick={() => navigate("/admin-incidents")}>
          View All Incidents
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
