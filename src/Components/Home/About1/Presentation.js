import React from 'react'
import { Slide } from 'react-slideshow-image'






class Presentation extends React.Component {
    render(){
    return (
    <div class="section4">
            <div class="row">
                <div className="col-md-6">
                <div className="col-lg-12">
            <div className="SSlide">
                    <h2>Where you can find Us!</h2>
                                       <p>Check the locations from below, near to you</p>
                <Slide >
                    <div className="each-slide">
                        <div>
                            <img src='/images/branch1.jpg' alt="img1" />
                            <h4><a href="https://www.google.com/maps/place/Sparkle+Twilight/@17.0061672,81.7848035,17z/data=!3m1!4b1!4m5!3m4!1s0x3a37a3f4af23a52f:0xe1973246ebad356c!8m2!3d17.0061672!4d81.7869922">Rajahmundry</a></h4>
                            <p>Kumar Plaza, Above Levis Showroom,Danavaipeta(58.63 km)Rajahmundry 533103.</p>
                        </div>
                        </div>
                    <div className="each-slide">
                        <div>
                            <img src='/images/branch2.jpg' alt="img2" />
                            <h4><a href="https://www.google.com/maps/place/Sparkle+Twilight/@16.9832216,82.2406141,15z/data=!4m2!3m1!1s0x0:0xd36ad63afc3bc55c?sa=X&ved=2ahUKEwj_7qbnjfflAhXH7XMBHXLxD-MQ_BIwHHoECBgQCA">Kakinada</a></h4>
                            <p> Shop No 2, Jntu Road, Nagamallithota Junction,Kakinada-533003.</p>
                        </div>
                    </div>
                    <div className="each-slide">
                        <div>
                            <img src='/images/branch3.jpg' alt="img3" />
                            <h4><a href="https://www.google.com/maps/place/Sparkle+Twilight/@16.9832216,82.2384254,17z/data=!3m1!4b1!4m5!3m4!1s0x3a382846ca1341c7:0xd36ad63afc3bc55c!8m2!3d16.9832216!4d82.2406141">Kakinada</a></h4>
                            <p >1st Floor, Subadhra Arcade, Pithapuram Road, Bhanugudi Junction, Kakinada.</p>
                        </div>
                    </div>
                </Slide>
                       </div> 
            </div>
            </div>
                {/* =========================cliennt testimonals======================= */}
                <div className="col-md-6">
                    <h1>About Us</h1>
                    <div className="hi"> 
                    <div className="col-md-12">
                                              
          <p>SPARKLE TWILIGHT has started its operations from 6/6/2011 at Kakinada with only 6 members of a team. Apart from regular saloon services twilight offer s special treatments like laser, slimming, skin and hair with latest technology. We offer a clean facility that is professionally staffed and consistently provides an environment that caters to you…. our honored guests. SPARKLE TWILIGHT provides a comforting, yet refreshing atmosphere which will ease your mind, body and spirit. As part of the competitive and increasingly evolving hair and beauty industry.<br></br> SPARKLE is the newest technology with a continuous up-to-date. We would welcome the opportunity to earn your trust and deliver the best service in the industry.We provide special Skin Treatments, Nail Treatments, Hair Treatments, Saloon Treatments, Obesity, Laser, Body Spa, Nail and Skin & Hair Trichology Clinic.
            Sparkle Twilight offers special treatments like laser, slimming, skin and hair with latest technology.  As a part of the competitive and constantly evolving hair and beauty industry SPARKLE continuous to stay up to date with the newest technology.</p>
                        </div>
                        </div>
                </div>
                </div>
            </div>
            
       
    )
    }
}

export default Presentation;