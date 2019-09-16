import React from 'react';
import { Button,FormControl} from 'react-bootstrap';
import FormLabel from 'react-bootstrap/Form';

class Presentation extends React.Component {
    
    render(){
        return (
          <form onSubmit={this.props.signin}>
            {this.props.error}
           <div>
              <h1>Login</h1>
              <FormLabel style={{fontSize: 17}}>Username*</FormLabel>
              <FormControl type="text" style={{width: '250px'}} disabled={this.props.btnDisabled} name="email" onChange={this.props.update} placeholder="developerswork"/>
            </div>
            <div>
              <FormLabel style={{fontSize: 17}}>Password*</FormLabel>
              <FormControl type="password" style={{marginBottom:'10px',width: '250px'}} disabled={this.props.btnDisabled} name="password" onChange={this.props.update} placeholder="********"/>
            </div>
            <div>
              <Button type="submit"  variant="primary" disabled={this.props.btnDisabled} onClick={this.props.signin}>LOGIN</Button>
              <Button type="reset" style={{marginLeft:'10px'}} variant="primary" disabled={this.props.btnDisabled} >RESET</Button>
            </div>
          </form>
        )
    }
}

export default Presentation;