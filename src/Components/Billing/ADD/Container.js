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
                    data : response.data
                })
                const parents = response.data.filter(item => item.parent === "").map((item) => {
                    console.log(item)
                    // const e = <div></div>
                    return <button type="button" key={item.id} onClick={this.laodChild} id={item.id} name="0">{item.name}</button>
                }) 
                const list = [<div>{parents}</div>]
                this.setState({
                    list : list,
                    parents : list[0],
                    loadLevel : 0
                })
                // console.log(this.state)
            }
        })
    }
    laodChild = e => {
        
        // console.log(this.state)
        if(this.state.data.filter(item => item.parent === e.target.id).length === 0){
            const cart = this.state.cart
            cart[e.target.id] = cart[e.target.id] ? false : true
            return this.setState({
                cart : cart
            })
        }
        const level = this.state.level
        
        let loadLevel = this.state.loadLevel
        
        console.log(this.state)
        if(level[e.target.name])
            if(level[e.target.name][e.target.id] !== null){
                let old = [...this.state.list]
                old.pop()
                level[e.target.name] = null
                return this.setState({
                    list : old,
                    parents : old[old.length-1]
                })
            }
            else
                loadLevel -= 1
        level[e.target.name] = {[e.target.id]:loadLevel+1}
        this.setState({
            level : level
        })
        const childs = this.state.data.filter(item => item.parent === e.target.id).map(item => {
            return <button type="button" key={item.id} onClick={this.laodChild} name={parseInt(e.target.name)+1} id={item.id}>{item.name}</button>
        })
        let old = [...this.state.list]
        let list = []
        for(let i in old){
            if(i <= loadLevel)
                list.push(old[i])
        }
        list.push(<div>{list[list.length-1]}{childs}</div>)
        console.log(list)
        this.setState({
            list : list,
            parents : list[list.length-1],
            loadLevel : loadLevel+1
        })
        
    }
    render() {  
        return(
            <Presentation 
                {...this.state}
            />
        );
    }
}
export default Container;