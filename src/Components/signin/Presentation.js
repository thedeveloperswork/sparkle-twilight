import React from 'react';
import {Link} from 'react-router-dom'

class Presentation extends React.Component {
    
    render(){
        return (
          <form>
            <div>
              <h1>Login</h1>
              <label>Username*</label>
              <input type="text" name="username" placeholder="developerswork"/>
            </div>
            <div>
              <label>Password*</label>
              <input type="password" name="username" placeholder="********"/>
            </div>
            <div>
              <button type="submit">LOGIN</button>
              <button type="reset">RESET</button>
            </div>
            <div>
              <Link to="/forgotPassword">Forgot Password></Link>
            </div>
          </form>
        )
    }
}

export default Presentation;