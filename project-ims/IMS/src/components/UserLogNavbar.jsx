import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/UserLogNavbar.css';

const UserLogNavbar = () => {
  const navigate = useNavigate();

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("token"); // Clear user session (Modify as needed)
    navigate("/login"); // Redirect to login page
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">
        {/* Navbar brand with larger logo */}
        <Link className="navbar-brand text-white d-flex align-items-center" to="/incident-cards">
          <img 
            src="/final.png" // Ensure the correct logo file path
            alt="Logo" 
            style={{ width: '80px', height: '80px', marginRight: '15px' }} // Increased size
          />
          <span className="fs-3">REMEDION</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-white fs-4" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fs-4" to="/track-incident">Track Incident</Link>
            </li>
            {/* Logout Button */}
            <li className="nav-item">
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default UserLogNavbar;
