import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (
          <form>
            <div>
              <h1>Forgot Password</h1>
              <label>Username*</label>
              <input type="text" name="username" placeholder="developerswork"/><br/>
              <button>click</button>
            </div>
          </form>
        )
    }
}

export default Presentation;