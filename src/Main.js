import React from 'react';
import {BrowserRouter,Route,Switch,Redirect} from 'react-router-dom';


import Firebase from './Middleware';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import GoogleAd from './Components/GoogleAd'

import Login from './Components/Signin';
import ChangePassword from './Components/ChangePassword';
// import AddCustomer from './Components/customerRegistration';
// import AddDetails from './Components/customerDetail';
import Users from './Components/Users';
import Catalogue from './Components/Catalogue'
import Billing from './Components/Billing'
import Home from './Components/Home'
import Reports from './Components/Reports'


class App extends React.Component {
  state = {}

  constructor(props){
    super(props);
    
    this.firebase = new Firebase()
  }

  componentDidMount = () => {

    this.firebase.getFirebaseConfig((response) => {
      this.setState({
        response : response
      })
    })
  }
  componentDidUpdate = () => {
    console.log(this.state)
  }

  render(){
    if(!this.firebase.state.auth)
      return(
        <h1 align="center">
          loading...
          <Footer />
        </h1>
      )
    else if(this.firebase.state.auth.currentUser)
      return (
        <BrowserRouter className="App">
          <Navbar middleware={this.firebase}/>
          <Switch>
            <Route exact path="/" component={() => <Home/>} />
            <Route path="/users" component={() => <Users middleware={this.firebase}/>} />
            <Route path="/catalogue" component={() => <Catalogue middleware={this.firebase}/>} />
            <Route path="/billing" component={() => <Billing middleware={this.firebase}/>} />
            <Route path="/change-password" component={() => <ChangePassword middleware={this.firebase}/>} />
            <Route path="/reports" component={() => <Reports middleware={this.firebase}/>}/>
            <Redirect exact from="/login" to="/"/>
          </Switch>
          <GoogleAd />
          <Footer/>
        </BrowserRouter>
      )
    else
        return(
          <div>
            <BrowserRouter className="App">
              <Navbar/>
              <Switch>
                <Route exact path="/" component={() => <Home/>} />
                <Route path="/login" component={() => <Login middleware={this.firebase}/>} />
                <Redirect exact from="/logout" to="/"/>
              </Switch>
              <GoogleAd/>
              <Footer />
            </BrowserRouter>
          </div>
        )
  }
}

export default App;
