import React, { useState } from "react";
import './Cabbook.css'; 

function Cabbook() {
  const [showPopup, setShowPopup] = useState(true);

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card container mt-5 p-4 shadow">
            <div className="text-end">
              <button className="close-btn" onClick={closePopup}>
                &times;
              </button>
            </div>
            <h2 className="text-center mb-4">🚖 Cab Booking</h2>
            <form className="row g-3 needs-validation" noValidate>
              <div className="col-md-6">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
                <div className="invalid-feedback">Please enter your name.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="phone" className="form-label">Phone Number</label>
                <input type="tel" className="form-control" id="phone" pattern="[0-9]{10}" placeholder="Enter your number" required />
                <div className="invalid-feedback">Enter a valid 10-digit phone number.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="pickup" className="form-label">Pickup Location</label>
                <input type="text" className="form-control" id="pickup" placeholder="Enter your location" required />
                <div className="invalid-feedback">Enter pickup location.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="drop" className="form-label">Drop Location</label>
                <input type="text" className="form-control" id="drop" placeholder="Enter drop location" required />
                <div className="invalid-feedback">Enter drop location.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="pickupDate" className="form-label">Pickup Date</label>
                <input type="date" className="form-control" id="pickupDate" required />
                <div className="invalid-feedback">Choose a date.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="pickupTime" className="form-label">Pickup Time</label>
                <input type="time" className="form-control" id="pickupTime" required />
                <div className="invalid-feedback">Choose a time.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="cabType" className="form-label">Cab Type</label>
                <select className="form-select" id="cabType" required>
                  <option value="">Select...</option>
                  <option>Mini</option>
                  <option>Sedan</option>
                  <option>SUV</option>
                  <option>Luxury</option>
                </select>
                <div className="invalid-feedback">Select a cab type.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="passengers" className="form-label">No. of Passengers</label>
                <input type="number" className="form-control" id="passengers" min="1" max="6" placeholder="Enter in numbers" required />
                <div className="invalid-feedback">Enter number of passengers (1–6).</div>
              </div>

              <div className="col-12">
                <button className="btn w-100" type="submit" style={{ backgroundColor: "#735DA5", borderColor: "#735DA5", height: "40px", color: "#fff" }}>
                  Book Cab
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Cabbook;
