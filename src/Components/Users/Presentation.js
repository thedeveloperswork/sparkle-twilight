import React from 'react';
import {Route,Redirect,Switch} from 'react-router-dom'

import ADD from './ADD'
import VIEW from './VIEW'
import UPDATE from './UPDATE'
import DEACTIVATE from './DEACTIVATE'

class Presentation extends React.Component {

    render(){
        return (
              <div>
                  <Switch>
                    <Route path="/users/add" component={() => <ADD middleware={this.props.middleware}/>}/>
                    <Route path="/users/view" component={() => <VIEW middleware={this.props.middleware}/>}/>
                    <Route path="/users/update" component={() => <UPDATE middleware={this.props.middleware}/>}/>
                    <Route path="/users/deactivate" component={() => <DEACTIVATE middleware={this.props.middleware}/>}/>
                    <Redirect from="**" to="/users/add"/>
                </Switch>
              </div>
        )
    }
}

export default Presentation;