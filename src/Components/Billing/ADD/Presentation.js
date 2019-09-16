import React from 'react';
import {FormControl} from 'react-bootstrap';
import FormLabel from 'react-bootstrap/Form';

class Presentation extends React.Component {
    render(){
        return (
            <div>
              <form onSubmit={this.props.submit}>
                {this.props.error}

                <div className="container">
                    <div>
                        <FormLabel style={{fontSize: 17,marginLeft: '-272px'}}>Customer Mobile No. *</FormLabel>
                        <FormControl style={{marginBottom: '10px',width: '250px',marginLeft: '-195px'}} type="text" name="username" placeholder="+919999999990" onChange={this.props.update}/>
                    </div>
                    {this.props.customerInfo}
                </div>
            
                <div>
                    {this.props.parents}
                </div>

                <div>
                    {this.props.cartBlock}
                </div>
              </form>
            </div>
        )
    }
}

export default Presentation;