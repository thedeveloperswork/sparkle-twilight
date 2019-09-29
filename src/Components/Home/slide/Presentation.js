import React from 'react';
import '../style.css'
class Presentation extends React.Component {
  state = {}

  render() {
    return (
    <div className="banner"> 
        <img src='/images/logo.png'alt="logo" class="banner-logo" />
        {/* <div class="banner-bottom">I don't have a future!</div> */}
    </div>
    );
  } 
}

export default Presentation;