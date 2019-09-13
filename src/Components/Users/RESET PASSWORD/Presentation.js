import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (        
          <form onSubmit={this.props.submit}>
            <div>
              <label>MOBILE NO.</label>
              <input type="text" name="username" placeholder="+919949999999" onChange={this.props.update}/>
            </div>
            {this.props.customerInfo}
            <div>
              <button type="submit" onClick={this.props.submit}>RESET ACCOUNT</button>
            </div>
          </form>
        )
    }
}

export default Presentation;