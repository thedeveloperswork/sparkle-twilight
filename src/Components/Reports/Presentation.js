import React from 'react';
import {Route,Redirect,Switch} from 'react-router-dom'
import GoogleAd from '../GoogleAd'

import VIEW from './VIEW'

class Presentation extends React.Component {

    render(){
        return (
              <div>
                  <Switch>
                    <Route path="/reports/view" component={() => <VIEW middleware={this.props.middleware}/>}/>
                    <Redirect from="**" to="/reports/view"/>
                </Switch>
                <GoogleAd/>
              </div>
        )
    }
}

export default Presentation;