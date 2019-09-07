import React from 'react';
import {BrowserRouter,Route,Switch,Redirect} from 'react-router-dom';


import Firebase from './Middleware';
import Navbar from './Components/Navbar';

import Login from './Components/signin';
// import ForgotPassword from './Components/forgotPassword';
// import AddCustomer from './Components/customerRegistration';
// import AddDetails from './Components/customerDetail';
import Users from './Components/Users';
import Catalogue from './Components/Catalogue'


class App extends React.Component {
  state = {}

  constructor(props){
    super(props);
    
    this.firebase = new Firebase()
  }

  componentDidMount = () => {
    this.intialCallback = (action) => {
      console.log(action)
      this.setState({
        uid : action.uid
      })
    }
    this.firebase.getFirebaseConfig(this.intialCallback)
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
        <BrowserRouter className="App">
          <Navbar middleware={this.firebase}/>
          
          <Route path="/users/add" component={() => <Users middleware={this.firebase}/>} />
          <Switch className="container">
            <Route path="/users" component={() => <Users middleware={this.firebase}/>} />
            <Route path="/catalogue" component={() => <Catalogue middleware={this.firebase}/>} />
          </Switch>
          <Redirect from="/logout" to="/"/>
          {/* <Redirect from="/login" to="/"/> */}
        </BrowserRouter>
      )
    else if(this.firebase.state.auth)
        return (<BrowserRouter className="App">
        <Navbar middleware={this.firebase}/>
      </BrowserRouter>)
    else
        return(
          <div>
            <BrowserRouter className="App">
              <Navbar middleware={this.firebase}/>
              <Switch>
                <Route exact path="/" component={() => <Login middleware={this.firebase}/>} />
              </Switch>
              <Redirect from="/login" to="/"/>
            </BrowserRouter>
          </div>
        )
  }
}

export default App;
