import React, { useState } from "react";
import './Signin.css'; 

function Signin() {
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
            <div className="login-container">
              <h3 className="login-title text-center mb-4">Sign In</h3>
              <form>
                <div className="mb-3">
                  <label htmlFor="emailInput" className="form-label">Email address</label>
                  <input type="email" className="form-control" id="emailInput" placeholder="Enter email" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="passwordInput" className="form-label">Password</label>
                  <input type="password" className="form-control" id="passwordInput" placeholder="Enter password" required />
                </div>
                <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-input" id="rememberCheck" />
                  <label className="form-check-label" htmlFor="rememberCheck">Remember me</label>
                </div>
                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary" style={{ backgroundColor: "#735DA5", borderColor: "#735DA5" }}>
                    Sign In
                  </button>
                </div>
                <p className="mt-3 text-center">
                  Don't have an account? <a href="#">Create one</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Signin;
