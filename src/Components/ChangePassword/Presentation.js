import React from 'react';
import { Button,FormControl} from 'react-bootstrap';
import FormLabel from 'react-bootstrap/Form';

class Presentation extends React.Component {
    
    render(){
        return (
          <form onSubmit={this.props.submit}>
            {this.props.error}
            <div>
              <FormLabel style={{fontSize: 17}}>Old Password *</FormLabel>
              <FormControl style={{width: '250px'}} type="password" onChange={this.props.update} name="opassword" placeholder="********"/><br/>
            </div>
            <div>
              <FormLabel style={{fontSize: 17}}>New Password *</FormLabel>
              <FormControl style={{width: '250px'}} type="password" onChange={this.props.update} name="password" placeholder="********"/><br/>
            </div>
            <div>
              <FormLabel style={{fontSize: 17}}>Confirm New Password *</FormLabel>
              <FormControl style={{width: '250px'}} type="password" onChange={this.props.update} name="cpassword" placeholder="********"/><br/>
            </div>
            <div>
              <Button type="submit" onClick={this.props.submit}>UPDATE</Button>
            </div>
          </form>
        )
    }
}

export default Presentation;