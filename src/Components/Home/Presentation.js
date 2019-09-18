import React from 'react';
import GoogleAd from '../GoogleAd'

class Presentation extends React.Component {
  state = {}

  render() {
    return (
      <div className="container text-center">
        <h1>HOME PAGE OF SPARKLE TWILIGHT</h1>
        <div className="row">
          <div className="col-3"><GoogleAd/></div>
          <div className="col-3"><GoogleAd/></div>
          <div className="col-3"><GoogleAd/></div>
          <div className="col-3"><GoogleAd/></div>
        </div>
      </div>
    );
  }
  
}

export default Presentation;