import React from 'react';





class Presentation extends React.Component {
  

  render() {
    return (
      <div>
        <section id="venue" >
          <div class="section-header">
            <h2>Event Venue</h2>
            <p>Event venue location info and gallery</p>
          </div>
          <div class="container-fluid venue-gallery-container">
            <div class="row no-gutters px-2">
              <div class="col-lg-3 col-md-4">
                <div class="venue-gallery">
                  <img src='/images/14.jpg' alt="block-image" className="block-image" />
                </div>
              </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/15.jpg'  alt="block-image" className="block-image" />
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/13.jpg'  alt="block-image" className="block-image"/>
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/4.jpg'  alt="block-image" className="block-image"/>
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/16.jpg'  alt="block-image" className="block-image" />
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/6.jpg'  alt="block-image" className="block-image"/>
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/7.jpg' alt="block-image" className="block-image" />
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/8.jpg'  alt="block-image" className="block-image" />
              </div>
            </div>
          </div>
          </div>
        </section>
        {/* ================places and branches =========== */}
        <section id="hotels" class="section-with-bg">
          <div class="container">
            <div class="section-header">
              <h2>Where you can find Us!</h2>
              <p>Check the locations from below, near to you</p>
            </div>
          <div class="row">
          <div class="col-lg-4 col-md-6">
            <div class="hotel">
              <div class="hotel-img">
                <img src='/images/b1.jpg'alt={"branch1"} />
              </div>
                <h3><a href="1">Branch 1</a></h3>
                <p>50.4 Mile from the Venue</p>
            </div>
          </div>

          <div class="col-lg-4 col-md-6">
            <div class="hotel">
              <div class="hotel-img">
              <img src='/images/b2.jpg'alt={"branch2"} />
              </div>
              <h3><a href="1">Branch 2</a></h3>
              <p>100.5 Mile from the Venue</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="hotel">
              <div className="hotel-img">
              <img src='/images/b3.jpg'alt={"branch3"} />
              </div>
              <h3><a href="1">Branch 3</a></h3>
              <p>70.6 Mile from the Venue</p>
            </div>
          </div>
              

  </div>
</div>

</section>
      </div>
    );
  }
  
}

export default Presentation;