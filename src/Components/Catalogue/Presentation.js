import React from 'react';
import {Route,Redirect,Switch} from 'react-router-dom'

import ADD from './ADD'
import VIEW from './VIEW'
import REMOVE from './REMOVE'

class Presentation extends React.Component {

    render(){
        return (
              <div>
                  <h1>Catalogue</h1>
                  <Switch>
                    <Route path="/catalogue/add" component={() => <ADD middleware={this.props.middleware}/>}/>
                    <Route path="/catalogue/view" component={() => <VIEW middleware={this.props.middleware}/>}/>
                    <Route Path="/catalogue/remove" component={() => <REMOVE middleware={this.props.middleware}/>}/>
                    <Redirect from="**" to="/catalogue/add"/>
                </Switch>
              </div>
        )
    }
}

export default Presentation;