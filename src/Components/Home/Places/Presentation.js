import React from 'react';





class Presentation extends React.Component {
  

  render() {
    return (
      <div className="banner1">
        <section id="venue" >
          <div class="section-header1">
            <h1>Gallery</h1>
          </div>
          <div class="container-fluid venue-gallery-container">
            <div class="row no-gutters px-2">
              <div class="col-lg-3 col-md-4">
                <div class="venue-gallery">
                  <img src='/images/14.jpg' alt="block-images" className="block-image" />
                </div>
              </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/man2.jpeg'  alt="block-images" className="block-image" />
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/13.jpg'  alt="block-images" className="block-image"/>
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/q.jpeg'  alt="block-images" className="block-image"/>
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/man1.jpg'  alt="block-images" className="block-image" />
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/6.jpg'  alt="block-images" className="block-image"/>
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/7.jpg' alt="block-images" className="block-image" />
              </div>
            </div>
            <div class="col-lg-3 col-md-4">
              <div class="venue-gallery">
                <img src='/images/15.jpg'  alt="block-images" className="block-image" />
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