import React, {Component } from 'react';
import Presentation from './Presentation';
import $ from 'jquery'
class Container extends Component{
    componentDidMount = () => {
        
    }

    handleMain1 = () => {
        console.log("dsd")
        if ($("#bu2").hasClass("show"))
            $("#bu2").removeClass("show")
            if ($("#bu3").hasClass("show"))
            $("#bu3").removeClass("show")
            if ($("#bu4").hasClass("show"))
            $("#bu4").removeClass("show")
            
    }
    handleMain2 = () => {
        console.log("dsd")
        if ($("#bu2").hasClass("show"))
            $("#bu2").removeClass("show")
            if ($("#bu3").hasClass("show"))
            $("#bu3").removeClass("show")
            if ($("#bu1").hasClass("show"))
            $("#bu1").removeClass("show")
            if ($("#bu4").hasClass("show"))
            $("#bu4").removeClass("show")
        
    }
    handleMain3 = () => {
        console.log("dsd")
        
        if ($("#bu2").hasClass("show"))
            $("#bu2").removeClass("show")
            if ($("#bu3").hasClass("show"))
            $("#bu3").removeClass("show")
            if ($("#bu1").hasClass("show"))
            $("#bu1").removeClass("show")
            if ($("#bu4").hasClass("show"))
            $("#bu4").removeClass("show")
    }
    render() {
        return(
            <Presentation handleMain2={this.handleMain2} handleMain3={this.handleMain3} handleMain1={this.handleMain1}/>
        );
    }
}
export default Container;