import React from 'react';
import {Route,Redirect,Switch} from 'react-router-dom'

import ADD from './ADD'
import VIEW from './VIEW'
import EDIT from './EDIT'

class Presentation extends React.Component {

    render(){
        return (
              <div>
                  <h1>Billing</h1>
                  <Switch>
                    <Route path="/billing/add" component={() => <ADD middleware={this.props.middleware}/>}/>
                    <Route path="/billing/view" component={() => <VIEW middleware={this.props.middleware}/>}/>
                    <Route Path="/billing/edit" component={() => <EDIT middleware={this.props.middleware}/>}/>
                    <Redirect from="**" to="/billing/add"/>
                </Switch>
              </div>
        )
    }
}

export default Presentation;