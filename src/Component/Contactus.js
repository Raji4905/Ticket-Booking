import React, { useState } from "react";
import './Contactus.css'; 

function Contactus() {
  const [showPopup, setShowPopup] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    feedback: ''
  });

  const closePopup = () => {
    setShowPopup(false);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setFormData({ email: '', phone: '', feedback: '' });

    // Auto-hide success message after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card container p-4">
            <div className="text-end">
              <button className="close-btn" onClick={closePopup}>&times;</button>
            </div>
            <h2 className="text-center mb-4">Contact Us</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Our Mail ID</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="phone" className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="feedback" className="form-label">Complaint / Feedback</label>
                <textarea
                  className="form-control"
                  id="feedback"
                  rows="4"
                  value={formData.feedback}
                  onChange={handleChange}
                  placeholder="Write your complaint here..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ backgroundColor: "#4f4242", borderColor: "#4f4242" }}
              >
                Add Complaint
              </button>

              {showSuccess && (
                <div className="alert alert-success mt-3">
                  Complaint added successfully!
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Contactus;
