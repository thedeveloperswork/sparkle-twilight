import React from 'react';
import GoogleAd from '../GoogleAd'
import './index.css';

class Presentation extends React.Component {
  state = {}

  render() {
    return (
      <div>
        <div className="bg"></div>
        <div className="container text-center">
          <div className="row">
            <div className="col-6"><GoogleAd/></div>
            <div className="col-6"><GoogleAd/></div>
            {/* <div className="col-4"><GoogleAd/></div> */}
          </div>
        </div>
      </div>
    );
  }
  
}

export default Presentation;