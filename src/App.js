import React from 'react';

import Firebase from './Middleware'

import Login from './Components/signin';
import AddCustomer from './Components/customerRegistration';

class App extends React.Component {
  state = {}
  intialCallback = (action) => {
    console.log(action)
  }
  constructor(){
    super()
    this.firebase = new Firebase()
    this.firebase.getFirebaseConfig(this.intialCallback)
  }
  render(){
    return (
      <div className="App">
        
          <Login/>

          <AddCustomer/>
        
      </div>
    );
    }
}

export default App;
