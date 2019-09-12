import React from 'react';

class Presentation extends React.Component {
    render(){
        return (
              <form onSubmit={this.props.submit}>
                {this.props.error}
                <div>
                    {this.props.parents}
                </div>
              </form>
        )
    }
}

export default Presentation;