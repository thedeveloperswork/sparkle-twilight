import React from 'react';
import { Button,FormControl} from 'react-bootstrap';
import FormLabel from 'react-bootstrap/Form';

class Presentation extends React.Component {
    
    render(){
        return (        
          <form onSubmit={this.props.submit}>
            {this.props.error}
            <div>
              <FormLabel style={{fontSize: 17}}>Mobile No. / Uid *</FormLabel>
              <FormControl style={{width: '250px'}} type="text" required placeholder="0123456789" onChange={this.props.updation} name="phoneNumber"/>
            </div>   
            <div>
              <FormLabel style={{fontSize: 17}}>Name *</FormLabel>
              <FormControl style={{width: '250px'}}  type="text" required placeholder="Developers@Work" onChange={this.props.updation} name="displayName"/>
            </div>
            <div>
              <FormLabel style={{fontSize: 17}}>Email *</FormLabel>
              <FormControl style={{width: '250px'}}  type="text" required placeholder="developerswork@developers.work" onChange={this.props.updation} name="email"/>
            </div>
            <div>
              <FormLabel style={{fontSize: 17}}>Address *</FormLabel>
              <FormControl type="text" style={{width: '250px',marginBottom: '10px'}}  required placeholder="Planet Earth" onChange={this.props.updation}  name="address"/>
            </div>
            <div>
            <Button type="submit" onClick={this.props.submit}>ADD</Button>
            </div>
          </form>
        )
    }
}

export default Presentation;