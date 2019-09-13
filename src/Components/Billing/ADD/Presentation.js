import React from 'react';

class Presentation extends React.Component {
    render(){
        return (
            <div>
              <form onSubmit={this.props.submit}>
                {this.props.error}

                <div className="container">
                    <div>
                        <label>Customer Mobile No. *</label>
                        <input type="text" name="username" placeholder="+919999999990" onChange={this.props.update}/>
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