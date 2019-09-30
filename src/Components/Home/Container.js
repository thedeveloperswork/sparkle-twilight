import React, {Component } from 'react';
import Presentation from './Presentation';
class Container extends Component{
    componentDidMount(){
        // console.log(this.props.middleware.state.storage)
    }
    render() {
        return(
            <Presentation/>
        );
    }
}
export default Container;