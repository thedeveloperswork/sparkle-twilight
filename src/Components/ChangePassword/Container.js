import React, {Component } from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {
        password : '',
        opassword : '',
        cpassword : ''
    }

    validate = () => {
        if(this.state.password){

        }
    }

    update = (e) => {
        this.setState({
            [e.target.name] : e.target.value
        })
    }

    submit = (e) => {
        e.preventDefault();
        if(this.validate())
            this.props.middleware.changePassword(this.state.password,(response) => {
                console.log(response)
            })
    }

    render() {
        return(
            <Presentation
                {...this.state}
                update={this.update}
                submit={this.submit}
            />
        );
    }
}
export default Container;