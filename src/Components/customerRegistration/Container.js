import React, {Component } from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {
        mobile : '0'
    }
    updation = (e) => {
        this.setState({
            mobile : e.target.value
        });
    }
    
    render() {
        return(
            <Presentation
            {...this.state}
            updation = {this.updation}
            />
            
        );
    }
}
export default Container;