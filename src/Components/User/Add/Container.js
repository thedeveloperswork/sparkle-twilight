import React, {Component} from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {
        name : '' ,
        MobileNo : '' ,
        EmailId : '' ,
        Description : '' ,
        Address : '',
    }
    submit = (e) => {
        e.preventDefault();
        console.log(this.state)
    }
    validate = (e) => {
        if(e.name==='name'){
            let reg=/^[A-z\s]{3,}$/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the correct name '
                })
                return false
            }
        }
        else if(e.name==='MobileNo'){
            let reg=/^[0-9]{10}$/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the valid  MobileNo  '
                })
                return false
            }
        }
        else if(e.name==='EmailID'){
            let reg=/^\S+\@\S+$/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the valid EmailId@  '
                })
                return false
            }
        }
        else if(e.name==='Description'){
            if(!e.value){
                this.setState({
                    error : 'enter the ; description '
                })
                return false
            }
        }
        else if(e.name==='Address'){
            if(!e.value){
                this.setState({
                    error : 'enter the Address'
                })
                return false
            }
        }
        return true
    }

    updation = (e) => {
        this.setState({
            [e.target.name] : e.target.value ,
            error:''
        })
        this.validate({
            name : e.target.name,
            value : e.target.value
        })
    }

    render() {

        return(
            <Presentation
            {...this.state}
            User = {this.User}
            updation = {this.updation}
            submit = {this.submit}
            />
        );
    }
}
export default Container;