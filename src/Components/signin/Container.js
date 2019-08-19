import React, {Component } from 'react';
import Presentation from './Presentation';
class Container extends Component{
    callback = (action) => {
        console.log(action)
    }
    state = {
        email : '',
        password : ''
    }
    signin = (e) => {
        e.preventDefault();
        if(!this.state.email || !this.state.password){
            return;
        }
        const data = {
            email : this.state.email,
            password : this.state.password
        }
        this.props.middleware.signin(data,this.callback)
    }
    update = (e) => {
        this.setState({
            [e.target.name] : e.target.value
        })
    }
    render() {
        return(
            <Presentation
                {...this.state}
                signin = {this.signin}
                update = {this.update}            
            />
        );
    }
}
export default Container;