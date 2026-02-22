import React, {useState} from "react";
import Bus1 from '../Image/Bus_1-removebg-preview.png';
import Bus2 from '../Image/Bus2-removebg-preview.png';
import Busbook from "./Busbook";
function Bus(){
    const [showBusbook, setShowBusbook] = useState(false);
    const Bus =  [
        {name:"Volvo AC Seater", charges:500, image:Bus1},
        {name:"AC Sleeper", charges:700, image:Bus2},
        {name:"Non-AC Sleeper", charges:900, image:Bus1},
        {name:"AC Semi Sleeper", charges:400, image:Bus2},
        {name:"Seater Cum Sleeper", charges:900, image:Bus1},
        {name:"Benz AC Sleeper", charges:800, image:Bus2},
        
    ];
    return(
        <div className="container py-5">
            <h2 class="text-center mb-4">🚌Bus Booking</h2>
            <div className="row">
                {Bus.map((Bus, index) => (
                    <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={index}>
                        <div classname="card text-light" style={{backgroundColor:"#503a3a", borderRadius:"6px", width:"350px", height:"170px"}}>
                            <div className="card-body p-3">
                                <h5 className="title" style={{color:"white"}}>{Bus.name}</h5>
                                <img src={Bus.image} alt="Flight1" height={90} width={90}></img>
                                <p className="card-text" style={{color:"white"}}>Bus Fair: {Bus.charges}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <center>
             <div>
            <button type="submit" class="btn btn-primary" style={{backgroundColor:"#4f403c",  borderColor:"#735DA5"}}
            onClick={() => setShowBusbook(true)}>Book Now</button>
            </div>
         </center>
         {showBusbook && (
  <Busbook onClose={() => setShowBusbook(false)} />
)}
        </div>
    );

}
export default Bus;