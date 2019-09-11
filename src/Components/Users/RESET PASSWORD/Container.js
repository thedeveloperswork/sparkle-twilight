import React, {Component} from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {
        name : '' ,
        MobileNo : '' ,
        EmailId : '' ,
        Description : '' ,
        Address : '',
        users : ''
    }
    componentDidMount(){
        this.props.middleware.getUsers((response) => {
            const data = response.data
            if(!data)
                return
            const users = data.map(user => {
                return(
                    <tr>
                        <td>{user.uid}</td>
                        <td>{user.displayName}</td>
                        <td>{user.email}</td>
                        <td>{user.phoneNumber}</td>
                        <td>{user.role}</td>
                    </tr>
                )
            })
            window.recaptchaVerifier = new this.props.middleware.state.firebase.auth.RecaptchaVerifier('sign-in-button', {
                'size': 'invisible',
                'callback': function(response) {
                  // reCAPTCHA solved, allow signInWithPhoneNumber.
                //   onSignInSubmit();
                }
            });
            // var phoneNumber = getPhoneNumberFromUserInput();
            // var appVerifier = window.recaptchaVerifier;
            // firebase.auth().signInWithPhoneNumber(phoneNumber, appVerifier)
            // .then(function (confirmationResult) {
            //     // SMS sent. Prompt user to type the code from the message, then sign the
            //     // user in with confirmationResult.confirm(code).
            //     console.log(confirmationResult)
            //     window.confirmationResult = confirmationResult;
            // }).catch(function (error) {
            //     // Error; SMS not sent
            //     // ...
            // });
            this.setState({
                users : users
            })
        })
    }
    callback = (action) => {
        console.log(action)
    }
    submit = (e) => {
        e.preventDefault();
        console.log(this.state);
        const data = {
            displayName : this.state.displayName,
            phoneNumber : "+91"+this.state.phoneNumber,
            email : this.state.email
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
            let reg=/^[0-9]{10}$/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the valid  MobileNo  '
                })
                return false
            }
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
            update = {this.updation}
            submit = {this.submit}
            />
        );
    }
}
export default Container;