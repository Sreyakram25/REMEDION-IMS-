import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [adminData, setAdminData] = useState({
    adminId: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdminData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!adminData.adminId || !adminData.password) {
      alert("Please enter both Admin ID and Password.");
      return;
    }

    console.log("Admin Login Data:", adminData);

    // Mock authentication logic (Replace with actual backend authentication)
    if (adminData.adminId === "admin123" && adminData.password === "password") {
      alert("Login successful!");
      navigate("/admin-dashboard");
    } else {
      alert("Invalid Admin ID or Password.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "400px", borderRadius: "15px", backgroundColor: "#AFC1D0" }}>
        <h4 className="text-center mb-4" style={{ color: "#001f54", fontWeight: "bold" }}>Admin Login</h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="adminId" className="form-label">Admin ID</label>
            <input
              type="text"
              className="form-control"
              id="adminId"
              name="adminId"
              value={adminData.adminId}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={adminData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-dark">
              Login
            </button>
          </div>
        </form>

        <div className="text-center mt-3">
          <Link to="/forgot-password" className="text-decoration-none">Forgot Password?</Link>
        </div>

        <div className="text-center mt-2">
          <p>Don't have an account? <Link to="/admin-register" className="text-decoration-none">Register now</Link></p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
