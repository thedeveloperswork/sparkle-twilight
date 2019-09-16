import React, {Component } from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {
        cart : {},
        level : {}
    }
    componentDidMount(){
        this.props.middleware.getItems((response) => {
            console.log(response)
            if(!response.code){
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
                                    cartBlock : <div>NO ITEMS IN CART</div>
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
                <div key={cart.items[i].id}>
                    <div>Name : {cart.items[i].name}</div>
                    <div>Price : {cart.items[i].price}</div>
                    <button type="button" onClick={this.updateCart} id={cart.items[i].id}>REMOVE</button>
                </div>
            )
            cartBlock.push(jsx)
        }
        const jsx = (
            <div key="total">
                <div>Total : {cart.total}</div>
            </div>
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