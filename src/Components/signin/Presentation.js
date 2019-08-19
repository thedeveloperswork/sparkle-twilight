import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (
          <form onSubmit={this.props.signin}>
            <div>
              <h1>Login</h1>
              <label>Username*</label>
              <input type="text" name="email" onChange={this.props.update} placeholder="developerswork"/>
            </div>
            <div>
              <label>Password*</label>
              <input type="password" name="password" onChange={this.props.update} placeholder="********"/>
            </div>
            <div>
              <button type="submit" onClick={this.props.signin}>LOGIN</button>
              <button type="reset">RESET</button>
            </div>
          </form>
        )
    }
}

export default Presentation;