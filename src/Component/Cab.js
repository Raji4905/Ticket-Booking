import React, {useState} from "react";
import Cab5 from '../Image/rols_royce-removebg-preview.png';
import Cab6 from '../Image/RRoyals-Photoroom.png';
import Slider from 'react-slick';
import Cabbook from "./Cabbook";
function Cab() {
  const [showCabook, setShowCabbook] = useState(false);
  const CabList = [
    { name: "Indica cabs", charges: 500, image: Cab5 },
    { name: "pink taxi", charges: 700, image: Cab6 },
    { name: "sakthi cabs", charges: 900, image: Cab5 },
    { name: "AR cabs", charges: 400, image: Cab6 },
    { name: "red taxi", charges: 900, image: Cab5 },
    { name: "Go cabs", charges: 800, image: Cab6 },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">🚖 Cab Booking</h2>
      <Slider {...settings}>
        {CabList.map((cab, index) => (
          <div key={index} className="d-flex justify-content-center">
            <div
              className="card text-light custom-hover"
              style={{
                backgroundColor: "#4e3939",
                borderRadius: "6px",
                width: "350px",
                height: "170px",
              }}
            >
              <div className="card-body p-3">
                <h5 className="title" style={{ color: "white" }}>{cab.name}</h5>
                <img src={cab.image} alt="Cab1" height={90} width={90} />
                <p className="card-text" style={{ color: "white" }}>
                  Cab Charge: {cab.charges}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider><br></br><br></br>
      <center>
             <div>
            <button type="submit" class="btn btn-primary" style={{backgroundColor:"#4f3232",  borderColor:"#735DA5"}}
             onClick={() => setShowCabbook(true)}>Book Now</button>
            </div>
         </center>
         {showCabook && (
  <Cabbook onClose={() => setShowCabbook(false)} />
)}
    </div>
  );
}

export default Cab;
