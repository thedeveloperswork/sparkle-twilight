import React, {Component } from 'react';
import Presentation from './Presentation';
class Container extends Component{
    state = {
        availableItems : [],
        rootItems : '',
    }
    componentDidMount = () => {
        this.getServices(() => {
            this.setState({
                rootItems : (
                    <div>
                        <select name="categories" onChange={this.loadCategories}>
                            {this.loadItems('roots')}
                        </select>
                        {this.state.roots}
                    </div>        
                )
            })
        })
    }
    submit = (e) => {
        e.preventDefault();
        console.log(this.state)
    }
    validate = (e) =>{
        if(e.name==='productName'){
            let reg=/^[A-z]{1}[A-z0-9]{5,}/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the name correctly'
                })
                
                return false
            }
        }
        else if(e.name==='category'){
            if(!e.value || e.value === '---'){
                this.setState({
                    error : 'select the cat correctly'
                })
                return false
            }
        }
        else if(e.name==='price'){
            let reg = /[0-9]+/
            if(!e.value.match(reg)){
                this.setState({
                    error : 'enter the price correctly'
                })
                return false
            }else if(parseInt(e.value) < 0){
                this.setState({
                    error : 'enter the price correctly'
                })
                return false
            }

        }
        return true
        
    }
    update = (e) => {
        this.setState({
            [e.target.name] : e.target.value ,
            error : ''
        })

        this.validate({
            name : e.target.name,
            value : e.target.value
        })
       
    }
    getServices = (callback = null) => {
        const user = this.props.middleware.state.auth.currentUser
        const data = { 
            uid : user.uid
        }
        let scope = this
        user.getIdToken(true).then(idToken => {
            data.token = idToken
            this.props.middleware.getItems(data,(response) => {
                if(!response.code && response.data){
                    response.data.push({
                        name : "---"
                    })
                    scope.setState({
                        availableItems : response.data
                    })
                }
                callback()
            })
        })
    }
    loadItems = (nextLoad,parent = null) => {
        let array = []
        // console.log(parent)
        const items = this.state.availableItems.map(item => {
            // console.log(item)
            if(parent === item.parent || (!parent && item.parent === '---')){
                return(
                        <option 
                            key={item.parent+"@"+item.name} 
                            value={nextLoad+"@"+item.name+"@"+item.parent} 
                            onClick={this.loadCategories}>
                                {item.name}
                        </option>
                )
            }
            if(item.name === '---')
                return(
                    <option 
                        value={nextLoad+"@"+item.name+"@"+item.parent} 
                        key={item.parent+"@"+item.name} 
                        onClick={this.loadCategories}>
                            {item.name}
                    </option>
                )
        })
        return items
    }
    loadCategories = (e) => {
        console.log(e.target.value)
        const nextLoad = e.target.value.split('@')[0]
        const name = e.target.value.split('@')[1]
        const parent = e.target.value.split('@')[2]
        if(!parent)
            this.setState({
                [nextLoad] : ''
            })
        else this.setState({
            [nextLoad] : (
                <div>
                    <select name={"categories@"+name} onChange={this.loadCategories}>
                        {this.loadItems(name,parent)}
                    </select>
                    {this.state[name]}
                </div>        
            )
        })
        console.log(this.state)
    }
    render() {
       

        return(
            
            <Presentation 
            {...this.state}
            submit = {this.submit}
            update = {this.update} 
            loadItems = {this.loadItems}
            loadCategories = {this.loadCategories}
            />
        );
    }
}
export default Container;