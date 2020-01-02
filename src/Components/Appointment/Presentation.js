import React from 'react';
import './index5.css'
class Presentation extends React.Component {
    
    render(){
      return (
          <div>
              
    {/* =========================form================= */}
    <div>
              
              <div class="page-wrapper bg-gra-01 p-t-180 p-b-100 font-poppins" id="appointment">
                  <div class="wrapper wrapper--w780">
                      <div class="cards card-3s">
                          <div class="card-headings"></div>
                                    <div class="card-bodys">
                                  
                                        <h2 class="title" id="section1 ml-5">Make an Appointment
                                            {/* <NavLink to="/" className="FormField__Link">SignUp</NavLink> */}
                                           </h2>
                                        
                                        <form  class="FormFields">
                                            
                                            <div class="input-group">
                                      <input class="input--style-3" type="mobilenumber" id="mobilenumber" placeholder="mobile number" name="mobilenumber"  />
                              </div>
                              <div class="input-group">
                                      <input class="input--style-3" type="Name" id="name" placeholder="name" name="name"  />
                                  </div>
                                            
                                  <div class="groupdate">
                      <input type="date" placeholder="Select Appointment Date"  id="pickup_date" name="pickup_date" classname="Date" />
                                      <i class="input-icon btn-calendar"></i>
                                  </div>
                                  <div class="input-group">
                                      <div class="rs-select2 js-select-simple select--no-search">
                                          <select defaultValue={'DEFAULT'} class="Location" name="location" >
                                              <option disabled="disabled" selected="selected">Location</option>
                                              <option>Kakinada-I</option>
                                              <option>Kakinada-II</option>
                                              <option>Rajamandry</option>
                                          </select>
                                          <div class="select-dropdown"></div>
                                      </div>
                                  </div>
                                            <div class="input-group">
                                      <div class="rs-select2 js-select-simple select--no-search">
                                          <select class="Gender" name="gender" >
                                              <option disabled="disabled" selected="selected">Gender</option>
                                              <option>Male</option>
                                              <option>Female</option>
                                             
                                          </select>
                                          <div class="select-dropdown"></div>
                                      </div>
                                  </div>
                                            <div class="input-group">
                                      <div class="rs-select2 js-select-simple select--no-search">
                                          <select class="Time" name="time" >
                                              <option disabled="disabled" selected="selected">Time</option>
                                              <option value="">Time Schedule</option>
                            <option value="09:00 AM">09:00 AM</option>
                            <option value="09:30 AM">09:30 AM</option>
                            <option value="10:00 AM">10:00 AM</option>
                            <option value="10:30 AM">10:30 AM</option>
                            <option value="11:00 AM">11:00 AM</option>
                            <option value="11:30 AM">11:30 AM</option>
                            <option value="12:00 PM">12:00 PM</option>
                            <option value="12:30 PM">12:30 PM</option>
                            <option value="01:00 PM">01:00 PM</option>
                            <option value="01:30 PM">01:30 PM</option>
                            <option value="02:00 PM">02:00 PM</option>
                            <option value="02:30 PM">02:30 PM</option>
                            <option value="03:00 PM">03:00 PM</option>
                            <option value="03:30 PM">03:30 PM</option>
                            <option value="04:00 PM">04:00 PM</option>
                            <option value="04:30 PM">04:30 PM</option>
                            <option value="05:00 PM">05:00 PM</option>
                            <option value="05:30 PM">05:30 PM</option>
                            <option value="06:00 PM">06:00 PM</option>
                            <option value="06:30 PM">06:30 PM</option>
                            <option value="07:00 PM">07:00 PM</option>
                            <option value="07:30 PM">07:30 PM</option>
                            <option value="08:00 PM">08:00 PM</option>
                                          </select>
                                          <div class="select-dropdown"></div>
                                      </div>
                                  </div>
                                  {/* <div class="input-group">
                                      <div class="rs-select2 js-select-simple select--no-search">
                                          <select class="Typeof">
                                              <option disabled="disabled" selected="selected">Type of service</option>
                                              <option value="" disabled="" selected="selected">Type of services</option>
                            <option value="Salon-Hair Services">Salon-Hair Services</option>
                            <option value="Salon-Beauty Services">Salon-Beauty Services</option>
                            <option value="Clinic-Hair Treatment">Clinic-Hair Treatment</option>
                            <option value="Clinic-Skin">Clinic-Skin</option>
                            <option value="Clinic-Weight Loss">Clinic-Weight Loss</option>
                            <option value="Clinic-Makeover">Clinic-Makeover</option>
                                          </select>
                                          <div class="select-dropdown"></div>
                                      </div>
                                  </div> */}
                                  <div class="p-t-10">
                      
                      <button  class="btn-lg text-white ml-5 buttons" type="submit">Submit</button>
                                  </div>
                              </form>
                          </div>
                      </div>
                  </div>
              </div>
                    </div>   
                  {/* ========================end====================== */}
          </div>   
        )
    }
}

export default Presentation;