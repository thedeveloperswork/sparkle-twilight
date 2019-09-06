import React from 'react';
import {Route,Redirect,Switch} from 'react-router-dom'

import ADD from './ADD'

class Presentation extends React.Component {

    render(){
        return (
              <div>
                  <Switch>
                    <Route path="/users/add" component={() => <ADD middleware={this.props.middleware}/>}/>
                    <Redirect from="**" to="/users/add"/>
                </Switch>
              </div>
        )
    }
}

export default Presentation;