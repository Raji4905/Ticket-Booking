import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from '../Image/logo1.jpg';
import 'bootstrap/dist/css/bootstrap.min.css';
import Createaccount from "./Createaccount";
import Contactus from "./Contactus";
import Signin from "./Signin";
function Mpticket() {
  const [showCreateAccount, setShowCreateAccount] = useState(false);
  const [showContactus, setShowContactus] = useState(false);
  const [showSignin, setShowSignin] = useState(false);

  return (
    <>
    <body style={{backgroundColor:"white"}}></body>
      <nav className="navbar navbar-expand-lg navbar-light fixed-top" style={{ backgroundColor: "#503939", borderRadius: "9px", height:"100px"}}>
        <div className="container-fluid px-9">
          <a className="navbar-brand" href="#">
            <img src={Logo} alt="Logo Img" width={90} height={70} />
          </a>
          <h1 style={{ color: "white", fontWeight: "500" }}>GoRoute</h1>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav me-auto ms-4 gap-3" style={{ listStyleType: "none", display: "flex", textDecoration: "none", flex: "1", textAlign: "center", gap: "6rem" }}>
              <li className="nav-item">
                <Link to="/flight" className="nav-link" style={{ color: "white", fontWeight: "500" }}>🛩Flight </Link>
              </li>
              <li className="navbar-item">
                <Link to="/cab" className="nav-link" style={{ color: "white", fontWeight: "500" }}>🚖Cab </Link>
              </li>
              <li className="navbar-item">
                <Link to="/bus" className="nav-link" style={{ color: "white", fontWeight: "500" }}>🚌Bus </Link>
              </li>
              <li className="navbar-item">
                <Link to="/train" className="nav-link" style={{ color: "white", fontWeight: "500" }}>🚆Train </Link>
              </li>
              
            </ul>
            <div className="navbar-nav me-auto ms-4 gap-3">
              <button className="btn btn-primary ms-lg-auto" style={{ backgroundColor: "#735DA5", borderColor: "#735DA5" }}
                onClick={() => setShowCreateAccount(true)}>Create an Account</button>
            </div>
            <div className="navbar-nav me-auto ms-4 gap-3">
              <button className="btn btn-primary ms-lg-auto" style={{ backgroundColor: "#735DA5", borderColor: "#735DA5" }}
                onClick={() => setShowContactus(true)}>Contact Us</button>
            </div>
            <div className="d-lg flex navbar-nav me-auto ms-4">
              <button className="btn btn-primary ms-lg-auto" style={{ backgroundColor: "#735DA5", borderColor: "#735DA5" }}
                onClick={() => setShowSignin(true)}>Sign In</button>
            </div>
          </div>
        </div>
      </nav>

      {showCreateAccount && <Createaccount onClose={() => setShowCreateAccount(false)} />}
      {showContactus && <Contactus onClose={() => setShowContactus(false)} />}
      {showSignin && <Signin onClose={() => setShowSignin(false)} />}
    </>
  );
}

export default Mpticket;
