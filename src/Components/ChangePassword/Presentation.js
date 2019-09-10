import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (
          <form onSubmit={this.props.submit}>
            {this.props.error}
            <div>
              <label>Old Password *</label>
              <input type="password" onChange={this.props.update} name="opassword" placeholder="********"/><br/>
            </div>
            <div>
              <label>New Password *</label>
              <input type="password" onChange={this.props.update} name="password" placeholder="********"/><br/>
            </div>
            <div>
              <label>Confirm New Password *</label>
              <input type="password" onChange={this.props.update} name="cpassword" placeholder="********"/><br/>
            </div>
            <div>
              <button type="submit" onClick={this.props.submit}>UPDATE</button>
            </div>
          </form>
        )
    }
}

export default Presentation;