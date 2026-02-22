import React, { useState } from "react";
import './Createaccount.css'; 

function Createaccount({show, onHide}) {
  const [showPopup, setShowPopup] = useState(true);

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
    
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card container p-4">
            <div className="text-end">
              <button className="close-btn" onClick={closePopup}>&times;</button>
            </div>
            <div className="form-container">
              <h2 className="form-title text-center mb-4">Create Account</h2>
              <form>
                <div className="mb-3">
                  <label htmlFor="fullName" className="form-label">Full Name</label>
                  <input type="text" className="form-control" id="fullName" placeholder="Enter your full name" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="emailAddress" className="form-label">Email address</label>
                  <input type="email" className="form-control" id="emailAddress" placeholder="Enter your e-mail" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="password1" className="form-label">Password</label>
                  <input type="password" className="form-control" id="password1" placeholder="Enter password" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="password2" className="form-label">Confirm Password</label>
                  <input type="password" className="form-control" id="password2" placeholder="Confirm password" required />
                </div>
                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary"
                    style={{ backgroundColor: "#735DA5", borderColor: "#735DA5" }}>
                    Create Account
                  </button>
                </div>
                <p className="mt-3 text-center">
                  Already have an account? <a href="#">Login here</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Createaccount;