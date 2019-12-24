import React, {Component } from 'react';
import Presentation from './Presentation';
import {Link,NavLink} from 'react-router-dom';
import $ from 'jquery'
class Container extends Component{

    state = {
        services : []
    }
    constructor(props){
        super(props)
        console.log(this.props)
    }

    // handleMain1 = () => {
    //     console.log("dsd")
    //     if ($("#bu2").hasClass("show"))
    //         $("#bu2").removeClass("show")
    //         if ($("#bu3").hasClass("show"))
    //         $("#bu3").removeClass("show")
    //         if ($("#bu4").hasClass("show"))
    //         $("#bu4").removeClass("show")
            
    // }
    // handleMain2 = () => {
    //     console.log("dsd")
    //     if ($("#bu2").hasClass("show"))
    //         $("#bu2").removeClass("show")
    //         if ($("#bu3").hasClass("show"))
    //         $("#bu3").removeClass("show")
    //         if ($("#bu1").hasClass("show"))
    //         $("#bu1").removeClass("show")
    //         if ($("#bu4").hasClass("show"))
    //         $("#bu4").removeClass("show")
        
    // }
    // handleMain3 = () => {
    //     console.log("dsd")
        
    //     if ($("#bu2").hasClass("show"))
    //         $("#bu2").removeClass("show")
    //         if ($("#bu3").hasClass("show"))
    //         $("#bu3").removeClass("show")
    //         if ($("#bu1").hasClass("show"))
    //         $("#bu1").removeClass("show")
    //         if ($("#bu4").hasClass("show"))
    //         $("#bu4").removeClass("show")
    // }
   
    componentDidMount = () => {
        if(this.props.middleware){
        if(this.props.middleware.state)
            if(this.props.middleware.state.user){
                console.log(this.props.middleware)
                this.props.middleware.getServices((action) => {
                    // console.log(action)
                    if(!action.code){
                        this.props.middleware.state.user.services = action
                        // console.log(this.props.middleware.state.user.services)
                        this.setState({
                            status : (
                                <li className="nav-item" onClick={this.props.middleware.signout}>
                                    <Link to="/logout" className="nav-link btn btn-danger">
                                        LOGOUT, {this.props.middleware.state.user.displayName} <span className="glyphicon glyphicon-log-out"/>
                                    </Link>
                                </li>
                            )
                        })
                        // action.data['CHANGE PASSWORD'] = []
                        this.createNav(action)
                    }
                })
            }
        }else{
            this.setState({
                status : (
                    <li className="nav-item">
                        <Link to="/login" className="nav-link btn btn-info">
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
                // <li key={l}>
                    // <NavLink key={l} className="dropdown-item" to={"/"+service.toLowerCase().split(' ').join("-")+"/"+l.toLowerCase().split(' ').join("-")}>
                    //     {l}
                    // </NavLink>
                // </li>
                <Link to={"/" + service.toLowerCase().split(' ').join("-") + "/" + l.toLowerCase().split(' ').join("-")} style={{ color: "Black" }} key={l}>
                    <button class="btn  btn-lg  b-block mt-2" data-target="#mah1" data-toggle="collapse"id="subbutton" style={{ width: "135px", backgroundColor: "#fc0fc0",fontSize:"90%" }}>{l}</button>
                </Link>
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
                    // <li className="nav-item dropdown" key={l}>
                    //     <Link 
                    //         className="dropdown-toggle nav-link" data-toggle="dropdown" 
                    //     to={"/"+l.toLowerCase().split(' ').join("-")}>{l}</Link>
                    //     <div className="dropdown-menu">{this.heads(services,l)}</div>
                    // </li>
                    <div class="col-md-8 col-lg-2 " key={l}>
                        <div className="btn-groups">
                            <button onClick={this.props.handleMain3} id="main3" class="btn btn-dark btn-sm mt-1" data-toggle="collapse" data-target="#bu4" style={{ backgroundColor: "black", width: "135px" }}>
                                <h1 style={{ fontSize: "20px" }}>{l}</h1>
                            </button>
                            <div id="bu4" class="collapse">
                                <div class="body4" id="body4">
                                    {this.heads(services, l)}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            return(
                // <li className="nav-item" key={l}>
                //     <NavLink className="nav-link" to={"/"+l.toLowerCase().split(' ').join("-")}>{l}</NavLink>
                // </li>
                <div class="col-md-8 col-lg-2" key={l}>
                    <div className="btn-groups ">
                        <Link to={"/" + l.toLowerCase().split(' ').join("-")} style={{ color: "Black" }}>
                            <button onClick={this.props.handleMain3} id="main3" class="btn btn-dark btn-sm mt-1" data-toggle="collapse" data-target="#bu4" style={{ backgroundColor: "black" }}>
                                <h1 style={{ fontSize: "20px" }}>{l}</h1>
                            </button>
                        </Link>
                    </div>
                </div>
            )
        })
        this.setState({
            nav : li
        })
    }

    render() {
        console.log(this.props)
        return(
            <Presentation
                middleware={this.props.middleware}
                {...this.state} 
                handleMain2={this.handleMain2} 
                handleMain3={this.handleMain3} 
                handleMain1={this.handleMain1}
            />
        );
    }
}
export default Container;