import React from 'react';
import {Link} from 'react-router-dom';

class Presentation extends React.Component {
    
    render(){
        return (
          <nav className="navbar navbar-expand-sm navbar-dark sticky-top bg-dark">

              <div className="navbar-header">
                <Link className="navbar-brand" to="/">
                  <img alt="logo" style={{maxWidth:"100%",maxHeight:"10vh"}} src="https://bit.ly/2ms5Krk"/>
                </Link>
              </div>
              <button className="navbar-toggler d-md-none" type="button" data-toggle="collapse" data-target="#collapsibleNavbar">
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="d-lg-none collapse navbar-collapse" id="collapsibleNavbar">
                <ul className="navbar-nav">
                  {this.props.nav}
                </ul>
                <ul className="navbar-nav ml-auto">
                  {this.props.status}
                  {/* <li><a href="#"><span className="glyphicon glyphicon-user"></span>Sign Up</a></li>
                  <li><a href="#"><span className="glyphicon glyphicon-log-in"></span>Login</a></li> */}
                </ul>
              </div>
          </nav>
        )
    }
}

export default Presentation;