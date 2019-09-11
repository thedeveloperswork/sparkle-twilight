import React, {Component} from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {
        displayName : '' ,
        phoneNumber : '' ,
        email : '' ,
        error : '',
        address : ''
    }
    componentDidMount = () => {
        this.props.middleware.getUsers((response)=>{
            console.log(response)
        })
    }
    callback = (action) => {
        console.log(action)
        if(action.code){
            this.setState({
                error : action.message
            })
        }else{
            this.setState({
                error : "USER REGISTRATION COMPLETED"
            })
        }
    }
    submit = (e) => {
        e.preventDefault();
        if(this.state.error)
            return;
        console.log(this.state);
        const data = {
            displayName : this.state.displayName,
            phoneNumber : this.state.phoneNumber,
            email : this.state.email,
            address : this.state.address
        }
        this.props.middleware.addUser(data,this.callback)
    }
    validate = (e) => {
        if(e.name==='displayName'){
            let reg=/^[A-z\s]{3,}$/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the correct name '
                })
                return false
            }
        }
        else if(e.name==='phoneNumber'){
            let reg=/^\+[0-9]{1,}[0-9]{10}$/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the valid  MobileNo  '
                })
                return false
            }

            this.props.middleware.getUsers((response) => {
                const users = response.data
                for(let i in users){
                    if(users[i].uid === e.value || users[i].phoneNumber === e.value){
                        this.setState({
                            error : "Uid already exists"
                        })
                        return false
                    }
                }
            })
        }
        else if(e.name==='email'){
            let reg=/^\S+@\S+$/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the valid EmailId@  '
                })
                return false
            }
        }
        else if(e.name==='address'){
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