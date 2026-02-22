import React, { useState } from "react";
import './Busbook.css'; // Include this CSS file for popup styling

function Busbook() {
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
            <h2 className="text-center mb-4">🚌 Bus Ticket Booking</h2>
            <form>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="source" className="form-label">Source</label>
                  <input type="text" className="form-control" id="source" placeholder="Enter source city" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="destination" className="form-label">Destination</label>
                  <input type="text" className="form-control" id="destination" placeholder="Enter destination city" />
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
                <label htmlFor="seatType" className="form-label">Seat Type</label>
                <select className="form-select" id="seatType">
                  <option selected>Select seat type</option>
                  <option value="AC">AC</option>
                  <option value="Non-AC">Non-AC</option>
                  <option value="Sleeper">Sleeper</option>
                  <option value="Seater">Seater</option>
                </select>
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary btn-lg"
                  style={{ backgroundColor: "#735DA5", borderColor: "#735DA5", height: "40px" }}>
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

export default Busbook;
