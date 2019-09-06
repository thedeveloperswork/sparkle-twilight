import React from 'react';
import {BrowserRouter,Route,Switch,Redirect} from 'react-router-dom'

import Firebase from './Middleware'

import Login from './Components/signin';
// import ForgotPassword from './Components/forgotPassword';
// import AddCustomer from './Components/customerRegistration';
// import AddDetails from './Components/customerDetail';
import Services from './Components/services';
import Users from './Components/Users';
import Catalogue from './Components/Catalogue'


class App extends React.Component {
  state = {}

  componentWillMount(){
    this.intialCallback = (action) => {
      console.log(action.uid)
      this.setState({
        uid : action.uid
      })
    }
    this.firebase = new Firebase()
    this.firebase.getFirebaseConfig(this.intialCallback)
    // console.log(this.firebase)
  }

  render(){
    if(!this.firebase.state.auth)
      return(
        <h1 align="center">
          loading...
        </h1>
      )
    else if(this.firebase.state.auth.currentUser)
      return (
        <div>
           <BrowserRouter className="App">
            <a href="/"><button onClick={this.firebase.signout}>Logout</button></a>
            <Services middleware={this.firebase}/>
            <Route path="/users" component={() => <Users middleware={this.firebase}/>} />
            <Route path="/catalogue" component={() => <Catalogue middleware={this.firebase}/>} />
            </BrowserRouter>
          </div>
      )
    else
        return(
          <div>
            <BrowserRouter className="App">
              <Switch>
                <Route exact path="/" component={() => <Login middleware={this.firebase}/>} />
                {/* <Redirect from="**" to="/"/> */}
              </Switch>
            </BrowserRouter>
          </div>
        )
  }
}

export default App;
