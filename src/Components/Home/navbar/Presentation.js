import React from 'react';
class Presentation extends React.Component {
  state = {}

  render() {
    return (
      <header id="header">
        <div class="container">
            <div id="logo" class="pull-left">
            </div>
              <nav id="nav-menu-container">
                <ul class="nav-menu">
                  <li class="menu"><a href="#intro">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#schedule">Schedule</a></li>
                  <li><a href="#venue">Venue</a></li>
                  <li><a href="#hotels">Branches</a></li>
                  <li><a href="#gallery">Gallery</a></li>
                  <li><a href="#supporters">Sponsors</a></li>
                  <li class="buy-tickets"><a href="Add Cart">Add to cart</a></li>
                </ul>
              </nav>
          </div>
        </header>
    );
  }
  
}

export default Presentation;