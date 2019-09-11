import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (        
          <table width="100%" border="1">
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>MOBILE</th>
              <th>ROLE</th>
            </tr>
            {this.props.users}
          </table>
        )
    }
}

export default Presentation;