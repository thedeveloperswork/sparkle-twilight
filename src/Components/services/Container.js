import React, {Component } from 'react';
import Presentation from './Presentation';
import {Link} from 'react-router-dom';
class Container extends Component{
    response = (action) => {
        console.log(action)
        if(!action.code){
            this.setState({
                services : action.data
            })
        }
    }
    state = {
        services : []
    }
    componentDidMount = () => {
        const uid = this.props.middleware.state.auth.currentUser.uid
        console.log(uid)
        this.props.middleware.getServices({uid : uid},this.response)
        console.log(this.props.middleware)
    }
    heads = (i) => {
        return this.state.services[i].map(l => {
            return(
                
                    <li key={l} ><Link  to={"/"+i.toLowerCase()+"/"+l.toLowerCase()}>
                        {l}
                </Link>
                    </li>
            )
        })
    }
    services = () => {
        const servArrays = []
        for(let i in this.state.services)
            servArrays.push(i)
        const li = servArrays.map(l => {
            return(
                <li key={l}>
                    <Link to={"/"+l.toLowerCase()}>{l}</Link>
                    <ul>{this.heads(l)}</ul>
                </li>
            )
        })
        return(
            <ul>
                {li}
            </ul>
        )
    }
    render() {
        return(
            <Presentation
                services = {this.services}
            />
        );
    }
}
export default Container;