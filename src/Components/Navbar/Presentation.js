import React from 'react';
import { Route } from 'react-router-dom';
import { Switch, Link, Redirect } from 'react-router-dom';

import ChangePassword from '../ChangePassword';
import Users from '../Users';
import Catalogue from '../Catalogue'
import Billing from '../Billing'
import Reports from '../Reports'
import './index2.css';

class Presentation extends React.Component {

	render() {
		console.log(this.props)
		return (

			<div className="bg">
				<div className="navbar2">
					<div class="containerinnavbarpage">
						<div class="brand">
							<div className="logobrand">
								<img alt="logo" style={{ maxWidth: "50%", maxHeight: "10vh" }} src="https://bit.ly/2ms5Krk" />
							</div>
						</div>
						<div className="hello1">
							<button class="btn btn-dark ml-5 dropdrown-toggle" data-toggle="collapse" data-target="#c0">
								<div className="inside">Hello,{this.props.middleware.state.user.displayName}</div>
							</button>
							<div id="c0" class="collapse">
								<div >
									<button class="btn btn-dark d-block ml-5 mt-2" data-target="#gk" data-toggle="collapse" >
										<Link to="/change-password" style={{ color: "white" }}>ChangePassword</Link>
									</button>
								</div>
								<div >
									<button class="btn btn-dark d-block ml-5 mt-2" data-target="#gk" data-toggle="collapse" >
										<Link to="/logout" onClick={this.props.middleware.signout} style={{ color: "white" }}>Logout</Link>
									</button>
								</div>
							</div>
						</div>
						<div className="side">
							<div className="row" style={{ marginLeft: "90px" }}>
								{this.props.nav}
							</div>
						</div>



						{/* 
			<div class="hello">
				<div class=" dropdown">
					<a class="btn-danger dropdown-toggle btn-dark " data-toggle="dropdown" href="0">HELLO
							</a>
					<ul class="dropdown-menu  btn-primary">
						<button>
							<Link to="/change-password">ChangePassword</Link>
							<span class="glyphicon glyphicon-user"></span>
						</button>
						<br></br>
						<button className="btn btn-warning">
							<a href="3">
								<span class="glyphicon glyphicon-log-in"></span> Change Password
									
									
							
							</a>
						</button>
					</ul>
				</div>
			</div> */}

					</div>
				</div>
				<div className="container">
					<Switch>
						<Route path="/users" component={() =>
							<Users middleware={this.props.middleware} />}
						/>
						<Route path="/catalogue" component={() =>
							<Catalogue middleware={this.props.middleware} />}
						/>
						<Route path="/billing" component={() =>
							<Billing middleware={this.props.middleware} />}
						/>
						<Route path="/change-password" component={() =>
							<ChangePassword middleware={this.props.middleware} />}
						/>
						<Route path="/reports" component={() =>
							<Reports middleware={this.props.middleware} />}
						/>
						<Redirect exact from="/logout" to="/login" />
					</Switch>
				</div>
			</div>

		)
	}
}

export default Presentation;