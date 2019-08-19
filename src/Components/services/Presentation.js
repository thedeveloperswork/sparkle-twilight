import React from 'react';
// import {Link} from 'react-router-dom'

class Presentation extends React.Component {
    
    render(){
        return (
          <div>
            {this.props.services()}
          </div>
        )
    }
}

export default Presentation;