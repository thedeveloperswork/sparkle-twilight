import React from 'react';

class Presentation extends React.Component {
    render(){
        return (
            <form onSubmit={this.props.submit} className="mt-5 mb-5 container text-center">
                <div className="card mt-5 mb-5">
                    <div className="card-header text-danger">
                        {this.props.error}
                        {/* <img className="card-img-top" src="https://developerswork.online/wp-content/uploads/2019/02/ChannelArt.png" alt="Card image"></img> */}
                    </div>
                    <div className="card-body">
                        <h4 className="card-title text-dark">ADD ITEMS TO CART</h4>
                        <div className="row mt-3 mb-3 form-group">
                            <div className="col-0 col-lg-1"/>
                            <div className="col-4 col-lg-2">
                                <label>Customer Mobile No.</label>
                            </div>
                            <div className="col-8 col-lg-4">
                                <input type="text" className="form-control"  name="username" placeholder="+919999999990" onChange={this.props.update}/>
                            </div>
                            <div className="col-0 col-lg-5 border">
                                {this.props.customerInfo}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card mt-5 mb-5">
                    <div className="card-body">
                        <div className="row mt-3 mb-3 form-group">
                            <div className="col-8 col-lg-8">
                                {this.props.parents}
                            </div>
                            <div className="col-4 col-lg-4">
                                <table width="100%" className="border">
                                    <tbody>
                                        <tr>
                                            <th>NAME</th>
                                            <th>PRICE</th>
                                        </tr>
                                        
                                        {this.props.cartBlock}
                                    </tbody>
                                </table>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        )
    }
}

export default Presentation;