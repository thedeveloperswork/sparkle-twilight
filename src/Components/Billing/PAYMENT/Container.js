import React, {Component } from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {
        cart : {},
        level : {},
        cartBlock: <tr><td>NO ITEMS IN CART</td></tr>
    }
    componentDidMount(){
        this.props.middleware.getItems((response) => {
            console.log(response)
            if(!response.code){
                if(!this.props.middleware.state.database){
                    this.setState({
                        error : "CONNECTION ERROR, PLEASE REFRESH THE PAGE"
                    })
                }
                this.setState({
                    data : response.data,
                    db : this.props.middleware.state.database,
                })
            }
        })
    }
    validate = (e) => {
        console.log(e)
        if(e.target.name === "username"){
            if(!e.target.value.match(/^\+[0-9]{1,}[0-9]{10}$/)){
                return this.setState({
                    error : "Mobile number is incorrect, please include the country code too",
                    parents : '',
                    customerInfo : "",
                    cart : ""
                })
            }else{
                this.props.middleware.getUid(e.target.value,(response) => {
                    if(!response.code){
                        const data = response.data
                        console.log(this.state)
                        this.state.db.ref('/'+data.uid).once('value').then(res => {
                            const val = res.val()
                            if(val)
                                this.setState({
                                    cart : val,
                                    cartBlock : this.showCart(val)
                                })
                            else
                                this.setState({
                                    cart : {items : {},total : ''},
                                    cartBlock : <tr><td>NO ITEMS IN CART</td></tr>
                                })
                        })
                        this.setState({
                            customerInfo : (
                                <div>
                                    <div>Name : {data.displayName}</div>
                                    <div>Address : {data.address}</div>
                                    <div>Email : {data.email}</div>
                                </div>
                            ),
                            user : response.data,
                            error : ''
                        })
                    }
                })
            }
        }
    }

    update = (e) => {
        this.setState({
            [e.target.name] : e.target.value,
            error : ''
        })
        this.validate({target : { name : e.target.name,value : e.target.value}})
    }

    updateCart = (e) => {
        let cart = this.state.cart.items
        console.log(e.target)
        cart[e.target.id] = false
        let total = 0
        for(let i in cart){
            if(cart[i].price)
                total += parseInt(cart[i].price)
        }
        this.setState({
            totalCost : total
        })
        cart = {items : cart,total : total}
        this.state.db.ref('/'+this.state.user.uid).set(
            {...cart}
        )
        return this.setState({
            cart : cart,
            cartBlock : this.showCart(cart)
        })
    }

    showCart = (cart) => {
        // console.log(cart)
        const cartBlock = []
        for(let i in cart.items){
            if(!cart.items[i])
                continue
            const jsx = (
                <tr key={cart.items[i].id}>
                    <td className="text-dark">{cart.items[i].name}</td>
                    <td className="text-dark">{cart.items[i].price}</td>
                    <td>
                        <button type="button" className="btn btn-danger" onClick={this.updateCart} id={cart.items[i].id}>X</button>
                    </td>
                </tr>
            )
            cartBlock.push(jsx)
        }
        const jsx = (
            <tr key="total">
                <td><strong>Total</strong></td>
                <td className="text-dark"><strong>{cart.total}</strong></td>
            </tr>
        )
        cartBlock.push(jsx)
        return cartBlock
    }
    submit = (e) => {
        e.preventDefault();
        console.log(this.state)
        this.setState({
            error : ''
        })
        if(!this.state.cart.items || this.state.cart.total === 0 ||  !this.state.cart.total){
            return this.setState({
                error : 'CART IS EMPTY!'
            })
        }
        this.props.middleware.makePayment({username:this.state.username},(response) => {
            console.log(response)
            if(!response.code){
                var pri = document.getElementById("ifmcontentstoprint").contentWindow;
                pri.document.open();
                pri.document.write("<div style='border:1px solid black;padding:5%;'>")
                pri.document.write("<h3 align='center'>SPARKLE TWILIGHT</h3><hr/>")
                const date = new Date()
                pri.document.write("<h4 align='right'>Date : "+date.getDate()+"-"+(date.getMonth()+1)+"-"+date.getFullYear()+"</h4>")

                pri.document.write("<h3 align='center'>Customer name : "+this.state.user.displayName+"</h3><hr/>")

                var content = document.getElementById("cart");
                pri.document.write(content.outerHTML);
                pri.document.write("<style>tr{border:2px solid grey}</style><hr/>")
                pri.document.write("<h5 align='right'>SIGNATURE<br/>("+this.props.middleware.state.user.displayName+")</h5>")

                pri.document.write("</div>")
                pri.document.close();
                pri.focus();
                pri.print();
                pri.print();
                return this.setState({
                    error : "TRANSATION COMPLETED SUCCESFULLY",
                    username : '',
                    cart : {},
                    cartBlock : "",
                    customerInfo : ""
                })
            }
            this.setState({
                error : "TRANSATION FAILED",
                username : '',
                cart : {},
                cartBlock : "",
                customerInfo : ""
            })
        })
    }
    render() {  
        return(
            <Presentation 
                {...this.state}
                update = {this.update}
                submit = {this.submit}
            />
        );
    }
}
export default Container;