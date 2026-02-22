import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./App.css";   // 👈 IMPORTANT

import Mpticket from "./Component/Mpticket";
import Flight from './Component/Flight';
import Train from "./Component/Train";
import Bus from './Component/Bus';
import Cab from './Component/Cab';
import Faq from "./Component/Faq";
import Footer from './Component/Footer';

function App() {
  return (
    <Router>
      <div className="app-bg">
        
        <div style={{ marginBottom: 100 }}>
          <Mpticket />
        </div>

        <Routes>
          <Route path="/" element={<><Flight /><Train /><Bus /><Cab /><Faq /></>} />
          <Route path="/flight" element={<Flight />} />
          <Route path="/train" element={<Train />} />
          <Route path="/bus" element={<Bus />} />
          <Route path="/cab" element={<Cab />} />
          <Route path="/faq" element={<Faq />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
