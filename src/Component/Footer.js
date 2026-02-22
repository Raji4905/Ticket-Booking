import React from 'react';
function Footer(){
    return(
        <>
         <footer class="text-white pt-4 py-5" style={{backgroundColor:'#F4EFFE'}}>
  <div class="container">
    <div class="row">

     
      <div class="col-md-4 mb-4">
        <h5 style={{color:'#070708', fontWeight:"1000"}}>About Us</h5>
        <p style={{color:'#030304', fontWeight:"700"}}>
          We promise a safe, smooth, and comfortable <br></br> booking experience for every traveler.</p>
      </div>

      
      <div class="col-md-4 mb-4" style={{color:'#0f0e11'}}>
        <h5 style={{fontWeight:"1000"}}>Quick Links</h5>
        <ul class="list-unstyled">
          
          <li><a href="#" class="text-decoration-none" style={{color:"#0e0d11", fontWeight:"700"}}>🛩Flights</a></li>
          <li><a href="#" class="text-decoration-none" style={{color:"#16141b", fontWeight:"700"}}>🚖Cabs</a></li>
          <li><a href="#" class="text-decoration-none" style={{color:"#100e13", fontWeight:"700"}}>🚌Bus</a></li>
          <li><a href="#" class="text-decoration-none" style={{color:"#121015", fontWeight:"700"}}>🚆Trains</a></li>
        </ul>
      </div>

      
      <div class="col-md-4 mb-4" style={{color:'#09080a'}}>
        <h5 style={{fontWeight:"1000"}}>Contact Us</h5>
        <p style={{fontWeight:"700"}}><i class="bi bi-envelope-fill me-2"  ></i>goroute@gmail.com</p>
        <p style={{fontWeight:"700"}}><i class="bi bi-telephone-fill me-2" ></i>+91 7418525870</p>
        <div>
          <a href="#" class="text-white me-3"><i class="bi bi-facebook"></i></a>
          <a href="#" class="text-white me-3"><i class="bi bi-twitter"></i></a>
          <a href="#" class="text-white me-3"><i class="bi bi-instagram"></i></a>
        </div>
      </div>

    </div>

    <hr class="border-top border-dark"></hr>

   
    <div class="text-center pb-3" style={{color:'#050506', fontWeight:"700"}}>
      &copy; 2026 @ GoRoute. All rights reserved.
    </div>
  </div>
</footer>
       </> 
    );
}
export default Footer;
