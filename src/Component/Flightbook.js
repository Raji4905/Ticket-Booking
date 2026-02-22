import React, { useState } from "react";
import './Flightbook.css'; 

function Flightbook() {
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
            <h2 className="text-center mb-4">✈️ Flight Ticket Booking</h2>
            <form className="row g-3 needs-validation" noValidate>
              <div className="col-md-6">
                <label htmlFor="fullName" className="form-label">Passenger Full Name</label>
                <input type="text" className="form-control" id="fullName" placeholder="Enter your name" required />
                <div className="invalid-feedback">Please enter your full name.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="email" className="form-label">Email ID</label>
                <input type="email" className="form-control" id="email" placeholder="Enter your e-mail" required />
                <div className="invalid-feedback">Please enter a valid email.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="phone" className="form-label">Phone Number</label>
                <input type="tel" className="form-control" id="phone" pattern="[0-9]{10}" placeholder="Enter your number" required />
                <div className="invalid-feedback">Enter a 10-digit phone number.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="from" className="form-label">From</label>
                <input type="text" className="form-control" id="from" placeholder="City or Airport" required />
                <div className="invalid-feedback">Enter departure location.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="to" className="form-label">To</label>
                <input type="text" className="form-control" id="to" placeholder="City or Airport" required />
                <div className="invalid-feedback">Enter destination location.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="departureDate" className="form-label">Departure Date</label>
                <input type="date" className="form-control" id="departureDate" required />
                <div className="invalid-feedback">Select a departure date.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="class" className="form-label">Travel Class</label>
                <select className="form-select" id="class" required>
                  <option value="">Choose...</option>
                  <option>Economy</option>
                  <option>Business</option>
                  <option>First Class</option>
                </select>
                <div className="invalid-feedback">Select a travel class.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="passengers" className="form-label">No. of Passengers</label>
                <input type="number" className="form-control" id="passengers" min="1" max="10" placeholder="Enter in numbers" required />
                <div className="invalid-feedback">Enter number of passengers (1-10).</div>
              </div>

              <div className="col-12">
                <button className="btn btn-primary w-100" type="submit" style={{ backgroundColor: "#735DA5", borderColor: "#735DA5" }}>
                  Book Flight
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Flightbook;
