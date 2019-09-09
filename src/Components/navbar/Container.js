import React, {Component } from 'react';
import Presentation from './Presentation';
import {Link,NavLink} from 'react-router-dom';
class Container extends Component{

    state = {
        services : []
    }
    componentDidMount = () => {
        if(this.props.middleware){
        if(this.props.middleware.state)
            if(this.props.middleware.state.user){
                console.log(this.props.middleware)
                this.props.middleware.getServices((action) => {
                    console.log(action)
                    if(!action.code){
                        this.setState({
                            status : (
                                <li onClick={this.props.middleware.signout}>
                                    <Link to="/logout">
                                        LOGOUT, {this.props.middleware.state.user.displayName} <span className="glyphicon glyphicon-log-out"/>
                                    </Link>
                                </li>
                            )
                        })
                        action.data['CHANGE PASSWORD'] = []
                        this.createNav(action.data)
                    }
                })
            }
        }else{
            this.setState({
                status : (
                    <li>
                        <Link to="/login">
                            <span className="glyphicon glyphicon-log-in"/> LOGIN
                        </Link>
                    </li>
                )
            })
            const services = {}
            this.createNav(services)
        }
        
    }
    heads = (services,service) => {
        return services[service].map(l => {
            return(
                <li key={l}>
                    <NavLink to={"/"+service.toLowerCase().split(' ').join("-")+"/"+l.toLowerCase().split(' ').join("-")}>
                        {l}
                    </NavLink>
                </li>
            )
        })
    }
    createNav = (services = null) => {

        const servArrays = []
        for(let i in services){
            servArrays.push(i)
        }
        const li = servArrays.map(l => {
            if(services[l].length > 0)
                return(
                    <li key={l}>
                        <Link 
                            className="dropdown-toggle" data-toggle="dropdown" 
                        to={"/"+l.toLowerCase().split(' ').join("-")}>{l}</Link>
                        <ul className="dropdown-menu">{this.heads(services,l)}</ul>
                    </li>
                )
            return(
                <li key={l}>
                    <NavLink to={"/"+l.toLowerCase().split(' ').join("-")}>{l}</NavLink>
                </li>
            )
        })
        this.setState({
            nav : li
        })
    }
    render() {
        return(
            <Presentation
                {...this.state}
            />
        );
    }
}
export default Container;