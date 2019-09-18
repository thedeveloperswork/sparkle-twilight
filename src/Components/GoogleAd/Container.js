import React from 'react'
import Presentation from './Presentation'

class Container extends React.Component{
    constructor(props){
        super(props);
        (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
    render(){
        return(
            <Presentation />
        )
    }
}

export default Container;