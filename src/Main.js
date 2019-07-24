import React from 'react';

import Firebase from './Middleware'

import Login from './Components/signin';
import AddCustomer from './Components/customerRegistration';
import AddDetails from './Components/customerDetail';

class App extends React.Component {
  state = {}
  intialCallback = (action) => {
    console.log(action)
    this.setState({
      action : action
    })
  }
  constructor(){
    super()
    this.firebase = new Firebase()
    this.firebase.getFirebaseConfig(this.intialCallback)
  }
  render(){
    if(!this.firebase.state.auth)
      return(
        <div>
          loading...
        </div>
      )
    else if(this.firebase.state.auth.currentUser)
      return (
        <div>
            <AddCustomer/>

            <AddDetails/>
          </div>
      )
    else
        return(
          <div>
            <Login/>
          </div>
        )
  }
}

export default App;
