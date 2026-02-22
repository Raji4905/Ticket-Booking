import React,{useState} from "react";
import Flight1 from '../Image/air_india-removebg-preview.png';
import Flight2 from '../Image/IndiGo_Airbus_-removebg-preview.png';
import Flight3 from '../Image/Air-Asia-1-removebg-preview.png';
import Flight4 from '../Image/Emirates-removebg-preview.png';
import Flight5 from '../Image/kingfisher-removebg-preview.png';
import Flight6 from '../Image/airfrance-removebg-preview.png';
import Flightbook from "./Flightbook";

function Flight(){
    const [showFlightbook, setShowFlightbook] = useState(false);
    const Flights = [
        {name:"Air India", charges:25000, image:Flight1},
        {name:"Indigo Airbus", charges:35000, image:Flight2},
        {name:"Air Asia", charges:45000, image:Flight3},
        {name:"Emirates", charges:55000, image:Flight4},
        {name:"KingFisher", charges:65000, image:Flight5},
        {name:"AirFrance", charges:75000, image:Flight6},
    ];
    return(
        
        <div className="container py-5">
            
            <h1 class="text-center mb-4">🛩Flights Booking</h1>
            <div className="row g-4 justify-content-center">
                {Flights.map((Flight, index) => (
                    <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={index}>
                        <div classname="card text-light" style={{backgroundColor:"#503636", borderRadius:"6px", width:"350px", height:"170px", transition:"transform 0.3s ease, box-shadow 0.3s ease" }}>
                            <div className="card-body p-3">
                                <h5 className="title" style={{color:"white"}}>{Flight.name}</h5>
                                <img src={Flight.image} alt="Flight1" height={90} width={90}></img>
                                <p className="card-text" style={{color:"white"}}>Flight Charge: {Flight.charges}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div> 
            <center>
             <div>
            <button type="submit" class="btn btn-primary" style={{backgroundColor:"#503e3e",  borderColor:"#735DA5"}}
            onClick={() => setShowFlightbook(true)}>Book Now</button>
            </div>
         </center>
         {showFlightbook && (
  <Flightbook onClose={() => setShowFlightbook(false)}/>
)}
           </div>
           )}
export default Flight;
