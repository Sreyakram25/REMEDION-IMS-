import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css';
import backgroundImage from '../background.jpeg';

const HomePage = () => {
  return (
    <div className="home-page-container">
      {/* Image Column */}
      <div className="image-column" style={{ backgroundImage: `url(${backgroundImage})` }}></div>

      {/* Text Column */}
      <div className="text-column">
        <h1>Welcome to Incident Management System</h1>
        <p>
          This system helps in efficiently managing and resolving incidents.
          Stay organized and keep track of incidents in real time.
        </p>

        {/* Start Now Button */}
        <Link to="/login">
          <button className="btn btn-primary">Start Now</button>
        </Link>

        {/* Admin Login Link */}
        <div className="admin-option mt-3">
          <p>Are you an admin?</p>
          <Link to="/admin-login" className="admin-link">If you're an Admin,Click here</Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
