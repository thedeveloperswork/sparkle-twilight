import React from 'react';
import {Route,Redirect,Switch} from 'react-router-dom'
// import GoogleAd from '../GoogleAd'

import VIEW from './VIEW'

class Presentation extends React.Component {

    render(){
        for(let i in this.props.middleware.state.auth.services)
            if(i === "REPORTS")
            return (
                <div>
                    <Switch>
                      <Route path="/reports/view" component={() => <VIEW middleware={this.props.middleware}/>}/>
                      <Redirect from="**" to="/reports/view"/>
                  </Switch>
                </div>
            )
            return (
                <h1>404</h1>
            )
        
    }
}

export default Presentation;