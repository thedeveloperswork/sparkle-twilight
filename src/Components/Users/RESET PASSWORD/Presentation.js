import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (        
          <form onSubmit={this.props.submit}>
            <div>
              <label>MOBILE NO.</label>
              <input type="text" name="phoneNumber" onChange={this.props.update}/>
            </div>
            <div>
              <button type="submit" onClick={this.props.submit}>RESET ACCOUNT</button>
            </div>
          </form>
        )
    }
}

export default Presentation;