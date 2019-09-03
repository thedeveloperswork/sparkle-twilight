import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (        
          <form onSubmit={this.props.submit}>
            {this.props.error}      
            <div>
              <label>Name *</label>
              <input type="text" placeholder="Developers@Work" onChange={this.props.updation} name="displayName"/>
            </div>
            <div>
              <label>MobileNo</label>
              <input type="text" placeholder="0123456789" onChange={this.props.updation} name="phoneNumber"/>
            </div>
            <div>
              <label>EmailID</label>
              <input type="text" placeholder="developerswork@developers.work" onChange={this.props.updation} name="email"/>
            </div>
            <div>
              <label>Address</label>
              <input type="text" placeholder="Planet Earth" onChange={this.props.updation} name="address"/>
            </div>
            <button type="submit" onClick={this.props.submit}>Add New Customer</button>
          </form>
        )
    }
}

export default Presentation;