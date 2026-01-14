import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/SignPage.css";
import axios from "axios"; // Import axios to send requests
import ReCAPTCHA from "react-google-recaptcha"; // Import ReCAPTCHA

const SignPage = () => {
  const navigate = useNavigate(); // Hook for navigation
  const [formData, setFormData] = useState({
    name: "", // ✅ Changed from 'name' to 'username'
    email: "",
    role: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState(""); // For error messages
  const [successMessage, setSuccessMessage] = useState(""); // For success messages
  const [recaptchaValue, setRecaptchaValue] = useState(null); // Store reCAPTCHA value

  const handleChange = (e) => {
    const { name, value } = e.target; // ✅ Corrected: Use 'name' from input
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRecaptcha = (value) => {
    setRecaptchaValue(value); // Set the reCAPTCHA value
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!recaptchaValue) {
      setError("Please complete the reCAPTCHA to proceed.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      // Send registration data to backend API
      const response = await axios.post("http://localhost:5172/api/auth/register", {
        name: formData.name, // ✅ Fixed: Use 'username' instead of 'name'
        email: formData.email,
        password: formData.password,
        role: formData.role,
        recaptcha: recaptchaValue, // Send reCAPTCHA value to the backend
      });

      if (response.data.message) {
        setSuccessMessage(response.data.message); // Display success message
        setError(""); // Clear any previous errors

        // Show a pop-up message
        alert("Registration successful! A confirmation email has been sent.");

        // Redirect to the incident cards page after a slight delay
        setTimeout(() => {
          navigate("/login");
        }, 2000); // 2 seconds delay for user to read the message
      }
    } catch (err) {
      setError("Error: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="sign-page-container">
      <div className="card p-4 shadow sign-card">
        <h4 className="text-center mb-4">Sign-up</h4>

        {error && <div className="alert alert-danger">{error}</div>}
        {successMessage && <div className="alert alert-success">{successMessage}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              id="username"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="role" className="form-label">Role</label>
            <select
              className="form-select"
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {/* Add reCAPTCHA here */}
          <div className="mb-3">
            <ReCAPTCHA
              sitekey="6LcpFuAqAAAAAOJFtt9LNoc9OpVp7IgxtTR7Mijh" // Replace with your reCAPTCHA site key
              onChange={handleRecaptcha}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Sign-up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignPage;
