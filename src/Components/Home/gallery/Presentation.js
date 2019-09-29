import React from 'react';
import logo1 from '../img/3.jpg';
import logo2 from '../img/2.jpg';
import logo3 from '../img/1.jpg';
import logo4 from '../img/1.jpg';
import logo5 from '../img/5.jpg';
import logo6 from '../img/6.jpg';
import logo7 from '../img/7.jpg';
import logo8 from '../img/8.jpg';

class Presentation extends React.Component {
  state = {}

  render() {
    return (
      <div>
        <section id="gallery">

<div class="container">
  <div class="section-header">
    <h2>Gallery</h2>
    <p>Check our gallery from the recent events</p>
  </div>
</div>

<div class="owl-carousel gallery-carousel">
  <a href="2" class="venobox" data-gall="gallery-carousel"><img src="/Home/img/gallery/1.jpg" alt=""></a>
  <a href="2" class="venobox" data-gall="gallery-carousel"><img src={logo1} alt="logo"></a>
  <a href="2" class="venobox" data-gall="gallery-carousel"><img src={logo2} alt="logo"></a>
  <a href="3" class="venobox" data-gall="gallery-carousel"><img src="logo3" alt=""></a>
  <a href="2" class="venobox" data-gall="gallery-carousel">"logo5" alt=""></a>
  <a href="3" class="venobox" data-gall="gallery-carousel"><img src="logo6" alt=""></a>
  <a href="2" class="venobox" data-gall="gallery-carousel"><img src="logo7" alt=""></a>
  <a href="1" class="venobox" data-gall="gallery-carousel"><img src="logo8" alt=""></a>
</div>

</section>
      </div>
    );
  }
  
}

export default Presentation;