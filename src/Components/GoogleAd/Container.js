import React from 'react'
import Presentation from './Presentation'

class Container extends React.Component{
    componentDidMount(){
        (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
    render(){
        return(
            <Presentation />
        )
    }
}

export default Container;