import React from 'react';
import {Link} from 'react-router-dom';

class Presentation extends React.Component {
    
    render(){
        return (
          <nav className="navbar navbar-expand-sm navbar-dark sticky-top" style={{backgroundColor:"#814C94"}}>

              <div className="navbar-header">
                <Link className="navbar-brand" to="/">
                  <img alt="logo" style={{height:"40px"}} src="https://firebasestorage.googleapis.com/v0/b/sparkle-twilight.appspot.com/o/IMAGES%2FLogoMakr_7b6EzY.png?alt=media&token=ab962ee2-548c-4c2f-8512-ddfd2d43663f"/>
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