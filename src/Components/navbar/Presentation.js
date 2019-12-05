import React from 'react';
import {Route} from 'react-router-dom';
import {Switch,Link} from 'react-router-dom';

import ChangePassword from '../ChangePassword';
import Users from '../Users';
import Catalogue from '../Catalogue'
import Billing from '../Billing'
import Reports from '../Reports'
import './index2.css';

class Presentation extends React.Component {
    
    render(){
		console.log(this.props)
      return (
        
		
<div className="bg">
	<div className="navbar2">
		<div class="containerinnavbarpage">
			<div class="brand">
				<div className="logobrand">
					<img alt="logo" style={{maxWidth:"100%",maxHeight:"20vh"}} src="https://bit.ly/2ms5Krk"/>
				</div>
			</div>
			<div class="hello">
				<div class=" dropdown">
					<a class="btn 	dropdown-toggle btn-dark " data-toggle="dropdown" href="0">HELLO
							</a>
					<ul class="dropdown-menu">
						<li>
							<Link to="/change-password">
													ChangePassword
												</Link>
							<span class="glyphicon glyphicon-user"></span>
						</li>
						<li>
							<a href="3">
								<span class="glyphicon glyphicon-log-in"></span> Change Password
									
									
							</a>
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
	<div class="containernavbarbutton">
		<div class="row">
			<div class="col-xs-8 col-md-0 col-lg-3 mt-1">
				<div className="btn-groups">
					<button onClick={this.props.handleMain1}id="main3" class="btn btn-dark btn-lg  ml-5" data-toggle="collapse" data-target="#bu1">
						<h1>Billing</h1>
					</button>
					<div id="bu1" class="collapse">
						<div class="body1" id="body1">
							<button class="btn  btn-warning btn-lg d-block ml-5 mt-2" data-target="#mah1" data-toggle="collapse">
								<Link to="/billing/add" style={{color:"white"}}>Add</Link>
							</button>
							<button class="btn btn-success btn-lg  d-block ml-5 mt-2" data-target="#mah2" data-toggle="collapse">
								<Link to="/billing/view"style={{color:"white"}}>
													View
												</Link>
							</button>
							<button class="btn btn-info btn-lg  d-block ml-5 mt-2" data-target="#mah3" data-toggle="collapse">
								<Link to="/billing/payment"style={{color:"white"}}>
													Payment
												</Link>
							</button>
						</div>
					</div>
				</div>
			</div>
			<div class="col-xs-12 col-md-6 col-lg-3 mt-1">
				<div className="btn-groups">
					<button onClick={this.props.handleMain2} id="main2" class="btn btn-dark btn-lg  ml-5" data-toggle="collapse" data-target="#bu2">
						<h1>Catalogue</h1>
					</button>
					<div id="bu2" class="body2 collapse">
						<div class="body2" id="body2">
							<button class="btn btn-warning btn-lg d-block ml-5 mt-2" data-target="#mah1" data-toggle="collapse">
								<Link to="/catalogue/add"style={{color:"white"}}>
													Add
												</Link>
							</button>
							<button class="btn btn-success btn-lg d-block ml-5 mt-2" data-target="#mah2" data-toggle="collapse">
								<Link to="/catalogue/view"style={{color:"white"}}>View</Link>
							</button>
							<button class="btn btn-info btn-lg d-block ml-5 mt-2" data-target="#mah3" data-toggle="collapse">
								<Link to="/catalogue/remove"style={{color:"white"}}>Remove</Link>
							</button>
						</div>
					</div>
				</div>
			</div>
			<div class="col-xs-12 col-md-6 col-lg-3 mt-1">
				<div className="btn-groups">
					<button onClick={this.props.handleMain3}id="main3" class="btn btn-dark btn-lg  ml-5" data-toggle="collapse" data-target="#bu3">
						<h1>Users</h1>
					</button>
					<div id="bu3" class="collapse ">
						<div class="body3" id="body3">
							<button class="btn btn-warning btn-lg  d-block ml-5 mt-2" data-target="#mah1" data-toggle="collapse">
								<Link to="/users/add"style={{color:"white"}}>Add</Link>
							</button>
							<button class="btn btn-success btn-lg   d-block ml-5 mt-2" data-target="#mah2" data-toggle="collapse">
								<Link to="/users/update"style={{color:"white"}}>Update</Link>
							</button>
							<button class="btn btn-info btn-lg  d-block ml-5 mt-2" data-target="#mah3" data-toggle="collapse">
								<Link to="/users/view"style={{color:"white"}}>View</Link>
							</button>
							<button class="btn btn-dark btn-lg  d-block ml-5 mt-2" data-target="#mah4" data-toggle="collapse">
								<Link to="/users/reset-password"style={{color:"white"}}>Reset Password</Link>
							</button>
						</div>
					</div>
				</div>
			</div>
			<div class="col-xs-12 col-md-6 col-lg-3 mt-1">
				<div className="btn-groups">
					<button onClick={this.props.handleMain3}id="main3" class="btn btn-dark btn-lg  ml-5" data-toggle="collapse" data-target="#bu4">
						<h1>Report</h1>
					</button>
					<div id="bu4" class="collapse">
						<div class="body4" id="body4">
							<button class="btn btn-warning btn-lg m-1 b-block ml-5 mt-2" data-target="#mah1" data-toggle="collapse">
								<Link to="/Reports/view"style={{color:"white"}}>View</Link>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div className="container">
		<Switch>
			<Route path="/users" component={() =>
				<Users middleware={this.props.middleware}/>} />
				<Route path="/catalogue" component={() =>
					<Catalogue middleware={this.props.middleware}/>} />
					<Route path="/billing" component={() =>
						<Billing middleware={this.props.middleware}/>} />
						<Route path="/change-password" component={() =>
							<ChangePassword middleware={this.props.middleware}/>} />
							<Route path="/reports" component={() =>
								<Reports middleware={this.props.middleware}/>}/>

					{/* 
								<Redirect exact from="/login" to="/"/> */}
				
							</Switch>
						</div>
					</div>

        )
    }
}

export default Presentation;