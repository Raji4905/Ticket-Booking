import React, { useState } from "react";
import './Trainbook.css'; // Include this CSS for styling

function Trainbook() {
  const [showPopup, setShowPopup] = useState(true);

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card container mt-4 p-4 shadow">
            <div className="text-end">
              <button className="close-btn" onClick={closePopup}>&times;</button>
            </div>
            <h2 className="text-center mb-4">🚆 Train Ticket Booking</h2>
            <form>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="fromStation" className="form-label">From Station</label>
                  <input type="text" className="form-control" id="fromStation" placeholder="Enter departure station" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="toStation" className="form-label">To Station</label>
                  <input type="text" className="form-control" id="toStation" placeholder="Enter arrival station" />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="travelDate" className="form-label">Travel Date</label>
                  <input type="date" className="form-control" id="travelDate" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="passengers" className="form-label">No. of Passengers</label>
                  <input type="number" className="form-control" id="passengers" min="1" max="10" defaultValue="1" />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="trainClass" className="form-label">Class</label>
                <select className="form-select" id="trainClass">
                  <option defaultValue>Select class</option>
                  <option value="1A">1st AC (1A)</option>
                  <option value="2A">2nd AC (2A)</option>
                  <option value="3A">3rd AC (3A)</option>
                  <option value="SL">Sleeper (SL)</option>
                  <option value="2S">Second Sitting (2S)</option>
                </select>
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-success btn-lg" style={{ backgroundColor: "#735DA5", borderColor: "#735DA5", height: "40px" }}>
                  Book Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Trainbook;
