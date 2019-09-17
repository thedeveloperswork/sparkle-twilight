import React from 'react';

class Presentation extends React.Component {

    render(){
        return (
                
            <div className="mt-5 mb-5 container text-center">
                <div className="card mt-5 mb-5">
                    <div className="card-header text-danger">
                        {this.props.error}
                        {/* <img className="card-img-top" src="https://developerswork.online/wp-content/uploads/2019/02/ChannelArt.png" alt="Card image"></img> */}
                    </div>
                    <div className="card-body">
                        <h4 className="card-title text-dark">VIEW CATEGORIES / ITEMS</h4>
                        <div className="container text-left">
                            {this.props.items}
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Presentation;