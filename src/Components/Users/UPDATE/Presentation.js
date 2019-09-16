import React from 'react';
import {Button,FormControl} from 'react-bootstrap';
import FormLabel from 'react-bootstrap/Form';


class Presentation extends React.Component {
    
    render(){
        return (        
          <form onSubmit={this.props.submit}>
            {this.props.error}
            <div>
              <FormLabel>Mobile No. *</FormLabel>
              <FormControl type="text" style={{marginBottom: '10px',width: '250px'}} required placeholder="0123456789" onChange={this.props.updation} name="phoneNumber"/>
            </div>   
            <div>
              <FormLabel>Name *</FormLabel>
              <FormControl type="text" style={{marginBottom: '10px',width: '250px'}} disabled={this.props.btnDisabled} required placeholder="Developers@Work" onChange={this.props.updation} name="displayName" value={this.props.displayName} />
            </div>
            <div>
              <FormLabel>Email *</FormLabel>
              <FormControl type="text" style={{marginBottom: '10px',width: '250px'}} disabled={this.props.btnDisabled} required placeholder="developerswork@developers.work" onChange={this.props.updation} name="email" value={this.props.email}/>
            </div>
            <div>
              <FormLabel>Address *</FormLabel>
              <textarea type="text" style={{marginBottom: '10px',width: '250px'}} disabled={this.props.btnDisabled} required placeholder="Planet Earth" onChange={this.props.updation} name="address" value={this.props.address}/>
            </div>
            <div>
              <FormLabel>Role *</FormLabel>
              <select disabled={this.props.btnDisabled} onChange={this.props.updation} name="role" value={this.props.role}>
                <option value="">---</option>
                <option value="ADMIN">ADMIN</option>
                <option value="OPERATOR">OPERATOR</option>
                <option value="USER">CUSTOMER</option>
              </select>
            </div>
            <Button style={{margintop: '10px'}} type="submit" disabled={this.props.btnDisabled} onClick={this.props.submit}>UPDATE</Button>
          </form>
        )
    }
}

export default Presentation;