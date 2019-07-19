import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (
          <div>
            <div>
              <label>Name*</label>
              <input type="text" placeholder="Developers@Work" name="name"/>
            </div>
            <div>
              <label>Address*</label>
              <input type="text" placeholder="Planet Earth" name="address"/>
            </div>
          </div>
        )
    }
}

export default Presentation;