import React from 'react';


class Presentation extends React.Component {
  state = {}

  render() {
    return (
      <div>
       <section id="schedule" class="section-with-bg">
        <div class="section-header">
          <h2>Event Schedule</h2>
          <p>Here is our event schedule</p>
        </div>

        <ul class="nav nav-tabs" role="tablist">
          <li class="nav-item">
            <a class="nav-link active" href="#day-1" role="tab" data-toggle="tab">Week Schedule</a>
          </li>
          
          
        </ul>

        
        <div class="tab-content row justify-content-center">

        
          <div role="tabpanel" class="col-lg-9 tab-pane fade show active" id="day-1">

            <div class="row schedule-item">
              <div class="col-md-2"><time>09:30 AM-10:00 PM</time></div>
                <div class="col-md-6">
                  <div className="speaker">
                  <img src='/images/1s.jpg'alt={"logo"} />
                  </div>
                <h4>Registration</h4>
                <p>Fugit voluptas iusto maiores temporibus autem numquam magnam.</p>
              </div>
            </div>

            <div class="row schedule-item">
              <div class="col-md-2"><time>10:00 AM-07:00 PM</time></div>
              <div class="col-md-6">
                <div class="speaker">
                <img src='/images/2s.jpg'alt={"logo"} />
                </div>
                <h4>Keynote <span>Brenden Legros</span></h4>
                <p>Facere provident incidunt quos voluptas.</p>
              </div>
            </div>

            <div class="row schedule-item">
              <div class="col-md-2"><time>11:00 AM-10:00 PM</time></div>
              <div class="col-md-6">
                <div class="speaker">
                <img src='/images/3s.jpg'alt={"logo"} />
                </div>
                <h4>Et voluptatem iusto dicta nobis. <span>Hubert Hirthe</span></h4>
                <p>Maiores dignissimos neque qui cum accusantium ut sit sint inventore.</p>
              </div>
            </div>

            <div class="row schedule-item">
              <div class="col-md-2"><time>12:00 AM-10:00 PM</time></div>
              <div class="col-md-6">
                <div class="speaker">
                <img src='/images/4s.jpg'alt={"logo"} />
                </div>
                <h4>Explicabo et rerum quis et ut ea. <span>Cole Emmerich</span></h4>
                <p>Veniam accusantium laborum nihil eos eaque accusantium aspernatur.</p>
              </div>
            </div>

            <div class="row schedule-item">
              <div class="col-md-2"><time>09:00 AM-07:00 PM</time></div>
              <div class="col-md-6">
                  <div class="speaker">
                  <img src='/images/5s.jpg'alt={"logo"} />
                </div>
                <h4>Qui non qui vel amet culpa sequi. <span>Jack Christiansen</span></h4>
                <p>Nam ex distinctio voluptatem doloremque suscipit iusto.</p>
              </div>
            </div>

            <div class="row schedule-item">
              <div class="col-md-2"><time>08:00 AM-06:00 PM</time></div>
              <div class="col-md-6">
                <div class="speaker">
                <img src='/images/6s.jpg'alt={"logo"} />
                </div>
                <h4>Quos ratione neque expedita asperiores. <span>Alejandrin Littel</span></h4>
                <p>Eligendi quo eveniet est nobis et ad temporibus odio quo.</p>
              </div>
            </div>

            <div class="row schedule-item">
              <div class="col-md-2"><time>11:00 AM-05:00 PM</time></div>
              <div class="col-md-6">
                <div class="speaker">
                <img src='/images/7s.jpg'alt={"logo"} />
                </div>
                <h4>Quo qui praesentium nesciunt <span>Willow Trantow</span></h4>
                <p>Voluptatem et alias dolorum est aut sit enim neque veritatis.</p>
              </div>
              </div>
              {/* ============day2=============== */}
              
              

          </div>
    
      </div>



</section>
</div>
    );
  }
  
}

export default Presentation;