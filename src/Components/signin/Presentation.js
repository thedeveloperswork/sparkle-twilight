import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (
          <form onSubmit={this.props.signin}>
            {this.props.error}
            <div>
              <h1>Login</h1>
              <label>Username*</label>
              <input type="text" disabled={this.props.btnDisabled} name="email" onChange={this.props.update} placeholder="developerswork"/>
            </div>
            <div>
              <label>Password*</label>
              <input type="password" disabled={this.props.btnDisabled} name="password" onChange={this.props.update} placeholder="********"/>
            </div>
            <div>
              <button type="submit" disabled={this.props.btnDisabled} onClick={this.props.signin}>LOGIN</button>
              <button type="reset" disabled={this.props.btnDisabled} >RESET</button>
            </div>
          </form>
        )
    }
}

export default Presentation;