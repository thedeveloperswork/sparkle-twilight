import React from 'react';
import {BrowserRouter,Route,Switch} from 'react-router-dom'

import Firebase from './Middleware'

import Login from './Components/signin';
import Catalog from './Components/Catalog';
import ForgotPassword from './Components/forgotPassword';
import AddCustomer from './Components/customerRegistration';
import AddDetails from './Components/customerDetail';

class App extends React.Component {
  state = {}

  constructor(){
    super()
    this.intialCallback = (action) => {
      console.log(action)
      this.setState({
        action : action
      })
    }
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
            <BrowserRouter className="App">
              <Switch>
                <Route exact path="/" component={Login} />
                <Route path="/forgotPassword" component={ForgotPassword} />
                <Route path="/catalog" component={Catalog} />
              </Switch>
            </BrowserRouter>
          </div>
        )
  }
}

export default App;
