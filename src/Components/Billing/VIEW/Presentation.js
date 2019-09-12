import React from 'react';

class Presentation extends React.Component {

    render(){
        return (
                
            <div>
                {this.props.error}
                {
                    this.props.items
                }
            </div>
        )
    }
}

export default Presentation;