import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { Modal, Button } from "react-bootstrap"; 
import "../styles/IncidentRegistrationPage.css"; 


const IncidentRegistrationPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    impact: "Low",
    urgency: "Low",
    image: null, // Store uploaded image
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleClose = () => {
    setShowModal(false);
    navigate("/incident-cards"); 
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
   // Handle image upload
   const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check for valid image formats
      if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image file (PNG, JPG, JPEG)");
        return;
      }
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file)); // Create preview
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("impact", formData.impact);
    formDataToSend.append("urgency", formData.urgency);
    if (formData.image) {
        formDataToSend.append("image", formData.image);
    }

    try {
        const response = await fetch("http://localhost:5172/incidents", {
            method: "POST",
            body: formDataToSend,
        });

        const data = await response.json(); // ✅ Properly parse JSON response

        if (response.ok) {
            console.log("✅ Incident submitted successfully", data);
            window.dispatchEvent(new Event("incidentRegistered"));
            setShowModal(true);
            setFormData({ title: "", description: "", impact: "Low", urgency: "Low", image: null });
            setImagePreview(null);
        } else {
            setErrorMessage(data.error || "❌ Failed to submit incident. Please try again.");
        }
    } catch (error) {
        setErrorMessage("❌ Error submitting incident. Check your connection.");
        console.error("❌ Error submitting incident:", error);
    }
    
    setLoading(false);
};


  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "500px", borderRadius: "15px" }}>
        <h4 className="text-center mb-4" style={{ color: "#001f54", fontWeight: "bold", fontSize: "2rem" }}>Incident Registration</h4>

        {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Incident Title</label>
            <input
              type="text"
              className="form-control"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Incident Description</label>
            <textarea
              className="form-control"
              id="description"
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label htmlFor="impact" className="form-label">Impact</label>
            <select
              className="form-select"
              id="impact"
              name="impact"
              value={formData.impact}
              onChange={handleChange}
              required
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          
          <div className="mb-3">
            <label htmlFor="urgency" className="form-label">Urgency</label>
            <select
              className="form-select"
              id="urgency"
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              required
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* Image Upload Section */}
          <div className="mb-3">
            <label htmlFor="image" className="form-label">Upload Screenshot (optional)</label>
            <input
              type="file"
              className="form-control"
              id="image"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="mb-3 text-center">
              <img
                src={imagePreview}
                alt="Uploaded Preview"
                style={{ width: "100%", maxHeight: "200px", borderRadius: "10px", objectFit: "contain" }}
              />
              <button
                type="button"
                className="btn btn-danger btn-sm mt-2"
                onClick={() => {
                if (imagePreview) {
                  setFormData((prev) => ({ ...prev, image: null }));
                  setImagePreview(null);
                }
              }}
                >
            Remove Image
            </button>

            </div>
          )}
          <div className="d-flex justify-content-center">
            <button type="submit" className="btn btn-primary w-100" style={{ backgroundColor: "#001f54", borderColor: "#001f54" }} disabled={loading}>
              {loading ? "Submitting..." : "Submit Incident"}
            </button>
          </div>
        </form>
      </div>

      {/* Bootstrap Modal for Success Message */}
      <Modal show={showModal} onHide={handleClose} dialogClassName="top-modal">
        <Modal.Header closeButton>
          <Modal.Title>Incident Submitted</Modal.Title>
        </Modal.Header>
        <Modal.Body>Your incident has been successfully registered.</Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleClose}>OK</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default IncidentRegistrationPage;
