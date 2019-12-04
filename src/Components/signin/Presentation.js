import React from 'react';
import './index1.css';


class Presentation extends React.Component {
    
    render(){
      return (     
        <div class="section-bg01">
           <img id="banner-bg" src='/images/logo.png' alt="logo" class="banner-logo " />
<div className="container1" >       
    <div class="logo">LOGIN</div>
    <div class="login-item">
      <form onSubmit={this.props.signin} class="form form-login">
        <div class="form-field">
          <label class="user" for="login-username"><span class="hidden">Username</span></label>
          <input type="text" className="form-control" disabled={this.props.btnDisabled} name="email" onChange={this.props.update} placeholder="developerswork"/>
        </div>

        <div class="form-field">
          <label class="lock" for="login-password"><span class="hidden">Password</span></label>
          <input type="password" className="form-control"  disabled={this.props.btnDisabled} name="password" onChange={this.props.update} placeholder="********"/>
        </div>

        <div class="form-field">
          
          <input type="submit" value="LOGIN" disabled={this.props.btnDisabled} onClick={this.props.signin}/>
          <input type="submit" value="RESET"  style={{marginLeft:"10px"}} disabled={this.props.btnDisabled} />
          </div>
        
                      
      </form>
          </div>
          </div>
          </div>
        
        
                
              
             
        )
    }
}

export default Presentation;