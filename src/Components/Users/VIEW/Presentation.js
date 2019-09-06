import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (        
          <form onSubmit={this.props.submit}>
            {this.props.error}      
            <div>
              <label> *</label>
              <input type="text" required placeholder="Developers@Work" onChange={this.props.updation} name="displayName"/>
            </div>
            <button type="submit" onClick={this.props.submit}>VIEW</button>
          </form>
        )
    }
}

export default Presentation;