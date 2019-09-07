import React from 'react';
import {NavLink,Link} from 'react-router-dom'

class Presentation extends React.Component {
    
    render(){
        return (
          <nav className="navbar navbar-inverse navbar-fixed-top">
            <div className="container-fluid">
              <div className="navbar-header">
                <Link className="navbar-brand" to="/">SPARKLE TWILIGHT</Link>
              </div>
              <ul className="nav navbar-nav">
                <li><NavLink to="/">HOME</NavLink></li>
                {this.props.nav}
              </ul>
              <ul className="nav navbar-nav navbar-right">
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