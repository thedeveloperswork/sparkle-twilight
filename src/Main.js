import React from 'react';
import {BrowserRouter,Route,Switch} from 'react-router-dom'

import Firebase from './Middleware'

import Login from './Components/signin';
import Catalog from './Components/Catalog';
import ForgotPassword from './Components/forgotPassword';
import AddCustomer from './Components/customerRegistration';
import AddDetails from './Components/customerDetail';
import Services from './Components/services';
import User from './Components/User/Add';
import Catelog from './Components/catelog'


class App extends React.Component {
  state = {}

  componentWillMount(){
    this.intialCallback = (action) => {
      console.log(action)
      this.setState({
        action : action
      })
    }
    this.firebase = new Firebase()
    this.firebase.getFirebaseConfig(this.intialCallback)
    console.log(this.firebase)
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
           <BrowserRouter className="App">
            <AddCustomer/>

            <AddDetails/>

            <button onClick={this.firebase.signout}>Logout</button>
            <Services middleware={this.firebase}/>
            <User middleware={this.firebase}/>
            {/* <Route path="/users/add" component={User} /> */}
            <Route path="/catalogue/add" component={() => <Catelog middleware={this.firebase}/>} />
            </BrowserRouter>
          </div>
      )
    else
        return(
          <div>
            <BrowserRouter className="App">
              <Switch>
                <Route exact path="/" component={() => <Login middleware={this.firebase}/>} />
                <Route path="/forgotPassword" component={ForgotPassword} />
                <Route path="/catalog" component={Catalog} />
                <Route path="/User" component={User} />
                
              </Switch>
            </BrowserRouter>
          </div>
        )
  }
}

export default App;
