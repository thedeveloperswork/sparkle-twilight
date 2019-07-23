import React from 'react';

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
          </form>
        )
    }
}

export default Presentation;