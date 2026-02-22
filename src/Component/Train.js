import React, {useState} from "react";
import Train1 from '../Image/train-removebg-preview.png';
import Train2 from '../Image/Train_2-removebg-preview.png';
import Slider from 'react-slick';
import Trainbook from './Trainbook'

function Train(){
  const [showTrainbook, setShowTrainbook] = useState(false);
    const Train =  [
        {name:"Chennai Express", charges:500, image:Train1},
        {name:"Kovai Superfast Express", charges:700, image:Train2},
        {name:"Vaigai Express", charges:900, image:Train1},
        {name:"Nilgiri Superfast Express", charges:400, image:Train2},
        {name:"Delhi Express", charges:900, image:Train1},
        {name:"Cheran Express", charges:800, image:Train2},
        
    ];
    const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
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
    return(
        <div className="container py-5">
            <h2 class="text-center mb-4">🚆Train Booking</h2>
            <Slider {...settings}>
                {Train.map((Train, index) => (
                    <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={index}>
                        <div classname="card text-light" style={{backgroundColor:"#503e3e", borderRadius:"6px", width:"350px", height:"170px"}}>
                            <div className="card-body p-3">
                                <h5 className="title" style={{color:"white"}}>{Train.name}</h5>
                                <img src={Train.image} alt="Cab1" height={90} width={90}></img>
                                <p className="card-text" style={{color:"white"}}>Travel Charge: {Train.charges}</p>
                            </div>
                        </div>
                    </div>
                ))}
                </Slider><br></br><br></br>
                <center>
             <div>
            <button type="submit" class="btn btn-primary" style={{backgroundColor:"#4f3d3d",  borderColor:"#735DA5"}}
            onClick={() => setShowTrainbook(true)}>Book Now</button>
            </div>
         </center>
         {showTrainbook && (
  <Trainbook onClose={() => setShowTrainbook(false)} />
)}

            </div>
    
    )

}
export default Train;