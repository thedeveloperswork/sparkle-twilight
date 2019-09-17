import React from 'react';

class Presentation extends React.Component {
    
    render(){
        return (
          <form onSubmit={this.props.signin} className="mt-5 mb-5 container text-center">
            <div className="card mt-5 mb-5">
              <div className="card-header text-danger">
                {this.props.error}
                {/* <img className="card-img-top" src="https://developerswork.online/wp-content/uploads/2019/02/ChannelArt.png" alt="Card image"></img> */}
              </div>
              <div className="card-body">
                <h4 className="card-title text-dark">LOGIN</h4>
                <div className="row mt-3 mb-3 form-group">
                  <div className="col-0 col-lg-3"/>
                  <div className="col-4 col-lg-1">
                    <label>Username*</label>
                  </div>
                  <div className="col-8 col-lg-5">
                    <input type="text" className="form-control" disabled={this.props.btnDisabled} name="email" onChange={this.props.update} placeholder="developerswork"/>
                  </div>
                  <div className="col-0 col-lg-3"/>
                </div>
                <div className="row mt-3 mb-3 form-group">
                  <div className="col-lg-3 col-0"/>
                  <div className="col-lg-1 col-4">
                    <label>Password*</label>
                  </div>
                  <div className="col-lg-5 col-8">                
                    <input type="password" className="form-control"  disabled={this.props.btnDisabled} name="password" onChange={this.props.update} placeholder="********"/>
                  </div>
                  <div className="col-lg-3 col-0"/>
                </div>
                <div className="row mt-3 mb-3 form-group">
                  <div className="col-lg-4 col-2"/>
                  <div className="col-lg-2 col-4">
                    <button className="btn btn-outline-primary" type="submit" variant="primary" disabled={this.props.btnDisabled} onClick={this.props.signin}>LOGIN</button>
                  </div>
                  <div className="col-lg-2 col-4">                
                  <button className="btn btn-outline-dark" type="reset" variant="primary" disabled={this.props.btnDisabled} >RESET</button>
                  </div>
                  <div className="col-lg-4 col-2"/>
                </div>
              </div>
            </div>
        </form>
        )
    }
}

export default Presentation;