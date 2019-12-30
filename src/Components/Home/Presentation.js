import React from 'react';
import Lastfooter from './lastfooter';
import Services from './Services';
import Places from './Places';
import Slide from './slide';
import About1 from './About1';
import Navbar from './Navbar';






class Presentation extends React.Component {
  state = {}

  render() {
    return (
      <div>
       
       
        
     
        <Slide/>
        
        <Services /> 
        <About1 />
        <Places />
      <Navbar/>
        <Lastfooter />
      </div> 
    );
  }
  
}

export default Presentation;