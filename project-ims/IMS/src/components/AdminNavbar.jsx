import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import '../styles/AdminNavbar.css';

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken"); // Remove admin token
    navigate("/admin-login"); // Redirect to admin login
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">
        {/* Logo */}
        <Link to="/admin-dashboard" className="navbar-brand text-light d-flex align-items-center">
          <img src="/final.png" alt="Logo" className="logo-img" />
          <span className="fs-3">REMEDION</span>
        </Link>

        {/* Navbar Links */}
        <div className="nav-links">
          <Link to="/admin-dashboard">Dashboard</Link>
          <Link to="/admin-incidents">Incidents</Link>
          <Link to="/admin-settings">Settings</Link>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
