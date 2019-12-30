import React from 'react';
import './index.css'

class Presentation extends React.Component {
    
    render(){
      return (
          <div>
              
    <div class="page-wrapper bg-gra-01 p-t-180 p-b-100 font-poppins" id="Navbar">
        <div class="wrapper wrapper--w780">
            <div class="card card-3">
                <div class="card-heading"></div>
                <div class="card-body">
                    <h2 class="title" id="section1">Make an Appointment
</h2>
                              <form method="POST">
                              
                        {/* <div class="input-group">
                            <input class="input--style-3" type="text" placeholder="Name" name="name" />
                                  </div> */}
                                  <div class="input-group">
                            <input class="input--style-3" type="text" placeholder="Phone" name="phone" />
                        </div>
                                  {/* <div class="input-group">
                            <input class="input--style-3" type="email" placeholder="Email" name="email" />
                        </div> */}
                        <div class="input-group">
                        <input type="date" placeholder="Select Appointment Date" default-value={new Date()}name="pickup_date" class="form-control"/>
                            <i class="input-icon btn-calendar"></i>
                        </div>
                        <div class="input-group">
                            <div class="rs-select2 js-select-simple select--no-search">
                                <select class="Location">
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
                                <select class="Gender">
                                    <option disabled="disabled" selected="selected">Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                                <div class="select-dropdown"></div>
                            </div>
                        </div>
                                  <div class="input-group">
                            <div class="rs-select2 js-select-simple select--no-search">
                                <select class="Time">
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
                            <button class="btn btn--pill btn--green" type="submit">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
          </div>   
        )
    }
}

export default Presentation;