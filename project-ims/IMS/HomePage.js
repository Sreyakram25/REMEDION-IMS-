import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Welcome to Incident Management System</h1>
      <p>Track, manage, and resolve IT incidents efficiently.</p>
      <Link to="/login">Login</Link> | <Link to="/signup">Sign Up</Link>
    </div>
  );
};

export default HomePage;
