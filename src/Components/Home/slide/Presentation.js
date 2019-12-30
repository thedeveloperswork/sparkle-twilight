import React from 'react';
import Login from './'
import {NavLink,Route} from 'react-router-dom';
import '../style.css'
class Presentation extends React.Component {
  handleClick = (e) => {
    window.scrollTo({
              top:this.myRef.current.offsetTop, 
              behavior: "smooth"
          })
  }
  
  
  render() {
    return (
      
    <div class="bar">                    
    <div className="backg">
    <img src='/images/logo.png' alt="logo" class="banner-logo " />
      <div class="appointment js-scroll-trigger" href="#Navbar">
         <NavLink to="#" className="FormField__Link"> 
         <button class="btn btn--pill btn-primary ml-2 text-white" type="button">Book Appointment</button>
         </NavLink>
         <NavLink to="/login">
          <button class="btn btn--pill btn-primary ml-2" type="button">Login</button>
          </NavLink>
    </div>
     </div>
    </div>
    );
  } 
}

export default Presentation;