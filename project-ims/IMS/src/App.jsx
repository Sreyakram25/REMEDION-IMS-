import React, { useState } from "react";
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute"; // Import Protected Route
import NavbarComponent from "./components/Navbar";  // Default Navbar
import AdminNavbar from "./components/AdminNavbar"; // Admin Navbar
import UserLogNavbar from "./components/UserLogNavbar"; // User Navbar for Incident Cards Page

import HomePage from './pages/HomePage'; 
import LoginPage from './pages/LoginPage';
import AdminLogin from './pages/AdminLogin';
import SignPage from './pages/SignPage';
import AdminSignup from './pages/AdminSignup';
import AdminDashboard from "./pages/AdminDashboard";
import IncidentCardsPage from "./pages/IncidentCardsPage";
import IncidentRegistrationPage from "./pages/IncidentRegistrationPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import AdminIncident from "./pages/AdminIncident";
import TrackIncidentPage from "./pages/TrackIncidentPage";
import IncidentDetails from "./pages/IncidentDetails";


const App = () => {
  const [registeredEmail, setRegisteredEmail] = useState(""); // Store email globally

  return (
    <Router>
      <NavbarWrapper /> {/* Dynamically render the correct navbar */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-register" element={<AdminSignup />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/register" element={<SignPage setRegisteredEmail={setRegisteredEmail} />} />
        {/* Protect Incident Cards Page */}
        <Route 
          path="/incident-cards" 
          element={<ProtectedRoute><IncidentCardsPage /></ProtectedRoute>} 
        />
        <Route path="/register-incident" element={<IncidentRegistrationPage />} />
        <Route path="/track-incident" element={<TrackIncidentPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage registeredEmail={registeredEmail} />} />
        <Route path="/admin-incidents" element={<AdminIncident />} />
        <Route path="/incident-details/:id" element={<IncidentDetails />} />
      </Routes>
    </Router>
  );
};

// Function to render different Navbars based on the current route
const NavbarWrapper = () => {
  const location = useLocation();

  // Show UserLogNavbar only on Incident Cards & Track Incident Page
  if (location.pathname.startsWith("/incident-details")) {
    return <AdminNavbar />;
  }
  else if (location.pathname === "/incident-cards" || location.pathname === "/track-incident") {
    return <UserLogNavbar />;
  } else if (location.pathname === "/admin-dashboard" || location.pathname === "/admin-incidents") {
    return <AdminNavbar />;
  } else {
    return <NavbarComponent />;
  }
};


export default App;
