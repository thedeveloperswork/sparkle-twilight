import React from 'react';



class Presentation extends React.Component {
  state = {}

  render() {
    return (
  <div>
    <section id="buy-tickets" class="section-with-bg">
      <div class="container">

        <div class="section-header">
          <h2>Items</h2>
          <p>Velit consequatur consequatur inventore iste fugit unde omnis eum aut.</p>
        </div>

        <div class="row">
          <div class="col-lg-4">
            <div class="card mb-5 mb-lg-0">
              <div class="card-body">
                <h5 class="card-title text-muted text-uppercase text-center">Hair Cut</h5>
                <h6 class="card-price text-center">150/-</h6>
                
                <div class="text-center">
                  <button type="button" class="btn" data-toggle="modal" data-target="#buy-ticket-modal" data-ticket-type="standard-access">Buy Now</button>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="card mb-5 mb-lg-0">
              <div class="card-body">
                <h5 class="card-title text-muted text-uppercase text-center">Face Pack</h5>
                <h6 class="card-price text-center">850/-</h6>
               
                <div class="text-center">
                  <button type="button" class="btn" data-toggle="modal" data-target="#buy-ticket-modal" data-ticket-type="pro-access">Buy Now</button>
                </div>
              </div>
            </div>
              </div>
              
         
          <div class="col-lg-4">
            <div class="card">
              <div class="card-body">
                <h5 class="card-title text-muted text-uppercase text-center">Nail Polish</h5>
                <h6 class="card-price text-center">200/-</h6>
               
                <div class="text-center">
                  <button type="button" class="btn" data-toggle="modal" data-target="#buy-ticket-modal" data-ticket-type="premium-access">Buy Now</button>
                </div>

              </div>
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